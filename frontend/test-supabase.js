import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nnmyxqirllldxdkklxclyr.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ubXl4cWlybGxkeGRrbHhjbHlyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI5NTEwNjQsImV4cCI6MjA4ODUyNzA2NH0.jjV9sXmveq9KCfDJdSZ9mrXZ-urw9rcFYQyTbJ1gRtw';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
    try {
        const { data, error } = await supabase.from('users').select('*').limit(1);
        if (error) {
            console.error("DB Error:", error);
        } else {
            console.log("DB Success:", data);
        }

        const response = await fetch(supabaseUrl + "/auth/v1/health");
        console.log("Health Check:", await response.text());
    } catch (e) {
        console.error("Catch Exception:", e);
    }
}
test();
