const supabase = require('../config/supabase');

exports.getDashboardSummary = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('transactions')
            .select('*')
            .eq('user_id', req.user.id)
            .order('date', { ascending: false });

        if (error) throw error;

        const txs = data || [];
        let totalIncome = 0;
        let totalExpense = 0;

        txs.forEach(t => {
            if (t.type === 'income') totalIncome += parseFloat(t.amount);
            if (t.type === 'expense') totalExpense += parseFloat(t.amount);
        });

        res.json({
            totalIncome,
            totalExpense,
            balance: totalIncome - totalExpense,
            recentTransactions: txs.slice(0, 5)
        });
    } catch (err) {
        console.error('Dashboard summary error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getReports = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('transactions')
            .select('*')
            .eq('user_id', req.user.id)
            .order('date', { ascending: true });

        if (error) throw error;

        const categoryWise = {};
        const monthlyTrends = {};
        const txs = data || [];

        txs.forEach(t => {
            // Category-wise expense breakdown
            if (t.type === 'expense') {
                categoryWise[t.category] = (categoryWise[t.category] || 0) + parseFloat(t.amount);
            }

            // Monthly trends
            const date = new Date(t.date);
            const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            if (!monthlyTrends[month]) {
                monthlyTrends[month] = { income: 0, expense: 0, month };
            }

            if (t.type === 'income') monthlyTrends[month].income += parseFloat(t.amount);
            if (t.type === 'expense') monthlyTrends[month].expense += parseFloat(t.amount);
        });

        const catArray = Object.keys(categoryWise).map(k => ({
            category: k,
            amount: categoryWise[k]
        }));
        const monthArray = Object.values(monthlyTrends).sort((a, b) =>
            a.month.localeCompare(b.month)
        );

        res.json({
            categoryWise: catArray,
            monthlyTrends: monthArray
        });
    } catch (err) {
        console.error('Reports error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};
