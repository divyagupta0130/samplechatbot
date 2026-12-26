import { useEffect, useState } from 'react'
import { supabase } from './supabase.js'

// Made-up FAQs, shown only if Supabase can't be reached.
const sampleFaqs = [
  { id: 1, question: 'Where is my order?', answer: 'Demo order #DEMO-1001 is on its way and should arrive in 2 days.' },
  { id: 2, question: 'How do I return an item?', answer: 'You can return unused items within 7 days of delivery.' },
  { id: 3, question: 'When is support open?', answer: 'Our pretend support desk is open Monday to Friday, 9 am to 6 pm.' },
]

// Words that point to a topic.
const topics = [
  ['order', 'track', 'deliver'],
  ['return', 'refund', 'exchange'],
  ['hour', 'open', 'time', 'contact'],
]

const fallback = "Sorry, I don't have an answer for that in this demo."

// Picks a stored answer by looking for keywords. No AI involved.
function findReply(text, faqs) {
  const lower = text.toLowerCase()
  const exact = faqs.find((faq) => faq.question.toLowerCase() === lower)
  if (exact) return exact.answer

  const words = topics.find((group) => group.some((word) => lower.includes(word)))
  const match =
    words && faqs.find((faq) => words.some((word) => faq.question.toLowerCase().includes(word)))
  return match ? match.answer : fallback
}

export default function App() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Namaste! I am Sahayak. How can I help you today?' },
  ])
  const [draft, setDraft] = useState('')
  const [faqs, setFaqs] = useState([])
  const [status, setStatus] = useState('Loading questions...')

  const [source, setSource] = useState('')

  useEffect(() => {
    function useSamples() {
      setFaqs(sampleFaqs)
      setSource('sample data')
      setStatus('')
    }

    async function loadFaqs() {
      if (!supabase) return useSamples()

      const { data, error } = await supabase
        .from('faq_entries')
        .select('id, question, answer')
        .eq('is_published', true)
        .order('id')
      if (error) return useSamples()

      setFaqs(data)
      setSource('Supabase')
      setStatus(data.length ? '' : 'No questions are published yet.')
    }
    loadFaqs()
  }, [])

  function send(text) {
    const clean = text.trim()
    if (!clean) return
    setMessages((old) => [
      ...old,
      { from: 'user', text: clean },
      { from: 'bot', text: findReply(clean, faqs) },
    ])
    setDraft('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    send(draft)
  }

  return (
    <main>
      <header>
        <span className="badge">Demo data</span>
        <h1>Sahayak</h1>
        <p>Friendly help for customers of a fictional shop.</p>
      </header>

      <section>
        <h2>Common questions</h2>
        {status && <p role="status">{status}</p>}
        <div className="cards">
          {faqs.map((faq) => (
            <article className="card" key={faq.id}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
              <button type="button" onClick={() => send(faq.question)}>
                Ask in chat
              </button>
            </article>
          ))}
        </div>
        {source && <p className="source">Source: {source}</p>}
      </section>

      <section className="chat">
        <h2>Chat with Sahayak</h2>
        <div className="messages" aria-live="polite">
          {messages.map((message, index) => (
            <p className={`message ${message.from}`} key={index}>
              {message.text}
            </p>
          ))}
        </div>
        <form onSubmit={handleSubmit}>
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Type your message"
            aria-label="Your message"
          />
          <button type="submit">Send</button>
        </form>
      </section>
    </main>
  )
}
