// Runs on Vercel's server, never in the visitor's browser,
// so the Qwen key stays private.
import { createClient } from '@supabase/supabase-js'

const MAX_QUESTION_LENGTH = 300

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Use POST.' })
  }

  const question = typeof req.body?.question === 'string' ? req.body.question.trim() : ''
  if (!question || question.length > MAX_QUESTION_LENGTH) {
    return res.status(400).json({ error: `Send a question of 1 to ${MAX_QUESTION_LENGTH} characters.` })
  }

  const { QWEN_API_KEY, QWEN_BASE_URL, QWEN_MODEL, VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY } =
    process.env
  if (!QWEN_API_KEY || !QWEN_BASE_URL || !QWEN_MODEL || !VITE_SUPABASE_URL || !VITE_SUPABASE_PUBLISHABLE_KEY) {
    console.error('A required environment variable is missing.')
    return res.status(500).json({ error: 'The assistant is not set up.' })
  }

  try {
    const supabase = createClient(VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY)
    const { data: faqs, error } = await supabase
      .from('faq_entries')
      .select('question, answer')
      .eq('is_published', true)
      .order('id')
    if (error) throw new Error(`Supabase: ${error.message}`)

    const instructions = [
      'You are Sahayak, a support assistant for a fictional online shop (a classroom demo).',
      'Answer only from the FAQs below, in at most three short sentences.',
      "If the FAQs don't cover the question, say you don't know.",
      'Never invent order details, prices or policies. You cannot perform actions such as cancelling orders.',
      'FAQs:',
      ...faqs.map((faq) => `Q: ${faq.question}\nA: ${faq.answer}`),
    ].join('\n')

    const response = await fetch(`${QWEN_BASE_URL.replace(/\/+$/, '')}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${QWEN_API_KEY}` },
      body: JSON.stringify({
        model: QWEN_MODEL,
        messages: [
          { role: 'system', content: instructions },
          { role: 'user', content: question },
        ],
        max_tokens: 300,
        temperature: 0.2,
      }),
      signal: AbortSignal.timeout(20000),
    })
    if (!response.ok) throw new Error(`Qwen returned ${response.status}: ${await response.text()}`)

    const reply = (await response.json()).choices?.[0]?.message?.content?.trim()
    if (!reply) throw new Error('Qwen returned an empty reply.')
    return res.status(200).json({ reply })
  } catch (error) {
    // Details go to the Vercel logs, not to visitors.
    console.error(error.message)
    return res.status(502).json({ error: 'The assistant is unavailable.' })
  }
}
