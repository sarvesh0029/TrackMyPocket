const supabase = require('../config/supabase');

exports.addExpense = async (req, res) => {
    const { category, amount, description, date } = req.body;
    try {
        const { data, error } = await supabase
            .from('transactions')
            .insert({
                user_id: req.user.id,
                type: 'expense',
                category,
                amount: parseFloat(amount),
                description: description || '',
                date
            })
            .select()
            .single();

        if (error) throw error;
        res.status(201).json(data);
    } catch (err) {
        console.error('Add expense error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getExpenses = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('transactions')
            .select('*')
            .eq('user_id', req.user.id)
            .eq('type', 'expense')
            .order('date', { ascending: false });

        if (error) throw error;
        res.json(data || []);
    } catch (err) {
        console.error('Get expenses error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateExpense = async (req, res) => {
    const { category, amount, description, date } = req.body;
    try {
        const { data, error } = await supabase
            .from('transactions')
            .update({
                category,
                amount: parseFloat(amount),
                description: description || '',
                date
            })
            .eq('id', req.params.id)
            .eq('user_id', req.user.id)
            .select()
            .single();

        if (error) throw error;
        if (!data) {
            return res.status(404).json({ message: 'Expense record not found' });
        }
        res.json(data);
    } catch (err) {
        console.error('Update expense error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.deleteExpense = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('transactions')
            .delete()
            .eq('id', req.params.id)
            .eq('user_id', req.user.id)
            .select()
            .single();

        if (error) throw error;
        if (!data) {
            return res.status(404).json({ message: 'Expense record not found' });
        }
        res.json({ message: 'Expense record deleted' });
    } catch (err) {
        console.error('Delete expense error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};
