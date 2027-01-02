
const SUPABASE_URL =
  "https://qsaknhavljpszhdwvzxj.supabase.co";

const SUPABASE_KEY =
  "sb_publishable_23wVQscoWT2ozefo3_DAew_lghH4ZCp";

const { createClient } = supabase;

const supabaseClient = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

window.supabaseClient = supabaseClient;

console.log("FELM Supabase client initialized!");


