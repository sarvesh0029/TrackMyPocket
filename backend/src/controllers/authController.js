const supabase = require('../config/supabase');

/**
 * Sync user — ensures a profile row exists in the public.users table
 * Called after signup/login from the frontend
 */
exports.syncUser = async (req, res) => {
    const { id, name, email } = req.body;
    try {
        // Upsert user profile into the users table
        const { data, error } = await supabase
            .from('users')
            .upsert(
                { id, email, name },
                { onConflict: 'id' }
            )
            .select()
            .single();

        if (error) throw error;

        res.status(200).json({ message: 'User synced successfully', user: data });
    } catch (err) {
        console.error('Sync user error:', err.message);
        res.status(500).json({ message: 'Server sync error' });
    }
};

/**
 * Get user profile details
 * Uses the authenticated user's ID from the middleware
 */
exports.getUserDetails = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('users')
            .select('id, name, email, created_at')
            .eq('id', req.user.id)
            .single();

        if (error || !data) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(data);
    } catch (err) {
        console.error('Get user details error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};
