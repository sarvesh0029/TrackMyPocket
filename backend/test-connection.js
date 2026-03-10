const supabase = require('./src/config/supabase');

async function testConnection() {
    console.log('Testing Supabase connection...');
    try {
        const { data, error } = await supabase.from('users').select('count', { count: 'exact', head: true });

        if (error) {
            console.error('❌ Connection failed:', error.message);
        } else {
            console.log('✅ Successfully connected to Supabase!');
            console.log('Note: Ensure you have run the supabase_schema.sql in your Supabase SQL Editor.');
        }
    } catch (err) {
        console.error('❌ Unexpected error:', err.message);
    }
}

testConnection();
