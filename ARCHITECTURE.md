# Sahayak architecture

A customer-support demo. All FAQ data is fictional.

## How it works

```mermaid
flowchart TD
    visitor([Visitor's browser])

    subgraph vercel [Vercel]
        site["Website<br/>React + Vite"]
        api["Server function<br/>api/chat.js"]
    end

    db[("Supabase<br/>faq_entries table")]
    qwen["Qwen AI"]

    site -- "1. Page loads in browser" --> visitor
    visitor -- "2. Reads published FAQs<br/>(publishable key)" --> db
    visitor -- "3. Sends a question" --> api
    api -- "4. Reads published FAQs" --> db
    api -- "5. Question + FAQs<br/>(secret Qwen key)" --> qwen
    qwen -- "6. Answer" --> api
    api -- "7. Reply" --> visitor
```

## How changes reach the website

```mermaid
flowchart LR
    laptop["Your computer"] -- "git push" --> github["GitHub<br/>samplechatbot"]
    github -- "automatic deploy" --> vercel["Vercel"]
    editor["Supabase SQL Editor<br/>or Table Editor"] -- "data changes" --> db[("Supabase")]
```

Code changes need a push. Data changes only need a page refresh.

## Parts

| Part | Job | File |
|---|---|---|
| Website | Page, FAQ cards, chat box | `src/App.jsx`, `src/styles.css` |
| Supabase connection | Lets the browser read FAQs | `src/supabase.js` |
| Server function | Asks Qwen to answer from the FAQs | `api/chat.js` |
| Database setup | Table, access rule and sample rows | `supabase/migrations/` |

## Keys and safety

| Setting | Visible to visitors? |
|---|---|
| `VITE_SUPABASE_URL` | Yes |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Yes, by design |
| `QWEN_API_KEY` | No, server only |
| `QWEN_BASE_URL`, `QWEN_MODEL` | No, server only |

- Row Level Security lets visitors read published FAQs only. They can't add, change or delete rows.
- Questions are limited to 300 characters.

## When something fails

- **Supabase can't be reached by the browser:** sample FAQs are shown, labelled "Source: sample data".
- **The AI can't be reached:** the chat gives a basic keyword reply and says so.

## Known limits

- The 4-message limit is checked only in the browser. A new tab resets it, and calling `/api/chat` directly skips it.
- AI replies can be wrong.
- `npm run dev` does not run the server function, so local chat gives basic replies.
