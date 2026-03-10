const supabase = require('../config/supabase');

/**
 * Supabase Auth Middleware
 * 
 * Verifies the Supabase access token from the Authorization header,
 * then attaches the authenticated user info to req.user.
 */
module.exports = async function (req, res, next) {
    const authHeader = req.header('Authorization');
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    try {
        // Verify the Supabase JWT and get the user
        const { data: { user }, error } = await supabase.auth.getUser(token);

        if (error || !user) {
            return res.status(401).json({
                message: 'Invalid or expired token. Please sign in again.'
            });
        }

        // Attach user info to the request
        req.user = {
            id: user.id,       // Supabase UUID
            email: user.email,
            name: user.user_metadata?.name || 'User'
        };

        next();
    } catch (err) {
        console.error('Auth Middleware Error:', err);
        res.status(401).json({ message: 'Authentication failed. Please sign in again.' });
    }
};
