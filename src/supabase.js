import { createClient } from '@supabase/supabase-js'

// Values come from .env.local. Only ever use the publishable key here,
// never a secret or service_role key: website code is visible to everyone.
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const supabase = url && key ? createClient(url, key) : null
