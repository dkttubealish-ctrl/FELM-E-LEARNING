
const SUPABASE_URL =
  "https://qsaknhavljpszhdwvzxj.supabase.co";

// Replace this placeholder with your actual Supabase PUBLISHABLE key.
const SUPABASE_KEY =
  "PASTE_YOUR_SUPABASE_PUBLISHABLE_KEY_HERE";

const { createClient } = supabase;

const supabaseClient = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

window.supabaseClient = supabaseClient;

console.log("FELM-E-LEARNING Supabase client initialized!");

