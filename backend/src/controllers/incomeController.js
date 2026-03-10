const supabase = require('../config/supabase');

exports.addIncome = async (req, res) => {
    const { source, amount, date } = req.body;
    try {
        const { data, error } = await supabase
            .from('transactions')
            .insert({
                user_id: req.user.id,
                type: 'income',
                category: source,
                amount: parseFloat(amount),
                date
            })
            .select()
            .single();

        if (error) throw error;
        res.status(201).json(data);
    } catch (err) {
        console.error('Add income error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getIncome = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('transactions')
            .select('*')
            .eq('user_id', req.user.id)
            .eq('type', 'income')
            .order('date', { ascending: false });

        if (error) throw error;
        res.json(data || []);
    } catch (err) {
        console.error('Get income error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateIncome = async (req, res) => {
    const { source, amount, date } = req.body;
    try {
        const { data, error } = await supabase
            .from('transactions')
            .update({
                category: source,
                amount: parseFloat(amount),
                date
            })
            .eq('id', req.params.id)
            .eq('user_id', req.user.id)
            .select()
            .single();

        if (error) throw error;
        if (!data) {
            return res.status(404).json({ message: 'Income record not found' });
        }
        res.json(data);
    } catch (err) {
        console.error('Update income error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.deleteIncome = async (req, res) => {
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
            return res.status(404).json({ message: 'Income record not found' });
        }
        res.json({ message: 'Income record deleted' });
    } catch (err) {
        console.error('Delete income error:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};
