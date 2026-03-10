import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn("Supabase configuration is missing or invalid. Check your .env file!");
}

// Create a single supabase client for interacting with your database
const supabase = createClient(
    supabaseUrl || "https://dummy-project.supabase.co",
    supabaseAnonKey || "dummy-anon-key"
);

export default supabase;
