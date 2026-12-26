# Sahayak (simplechatbot)

A small customer-support demo built with React and Vite.
All content is fictional. FAQs come from a Supabase table. No AI or login.

## Settings
Create `.env.local` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
Never use a secret or service_role key. The table is defined in `supabase/migrations/`.

## Run it
    npm install
    npm run dev

Then open the address shown in the terminal. Press Ctrl+C to stop.

## Where to edit
- `src/App.jsx` - page text and chat keywords (FAQ text is edited in Supabase)
- `src/styles.css` - colours and layout
