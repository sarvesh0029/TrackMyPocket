const supabase = require('../config/supabase');

exports.getTransactions = async (req, res) => {
    try {
        const { search, category, startDate, endDate } = req.query;

        let query = supabase
            .from('transactions')
            .select('*')
            .eq('user_id', req.user.id)
            .order('date', { ascending: false });

        // Apply filters
        if (category && category !== 'All') {
            query = query.eq('category', category);
        }

        if (startDate) {
            query = query.gte('date', startDate);
        }

        if (endDate) {
            query = query.lte('date', endDate);
        }

        const { data, error } = await query;
        if (error) throw error;

        // Apply text search filter (client-side since Supabase doesn't support ILIKE on multiple columns easily)
        let filteredData = data || [];
        if (search) {
            const s = search.toLowerCase();
            filteredData = filteredData.filter(t =>
                (t.description || '').toLowerCase().includes(s) ||
                (t.category || '').toLowerCase().includes(s)
            );
        }

        res.json(filteredData);
    } catch (err) {
        console.error('Get transactions error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};
