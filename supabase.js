
const SUPABASE_URL =
  "https://qsaknhavljpszhdwvzxj.supabase.co";

const SUPABASE_KEY =
  "YOUR_SUPABASE_PUBLISHABLE_KEY";

const { createClient } = supabase;

const supabaseClient = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

console.log("Supabase connection initialized!");

window.supabaseClient = supabaseClient;
