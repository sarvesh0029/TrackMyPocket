import supabase from '../supabase';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Get the current Supabase access token for API requests
 */
const getAuthHeaders = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) {
        throw new Error('Not authenticated');
    }
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session.access_token}`,
    };
};

const api = {
    get: async (url, options = {}) => {
        const { data: userData } = await supabase.auth.getUser();
        if (!userData?.user) throw new Error("Not authenticated");
        const userId = userData.user.id;

        if (url === '/transactions') {
            const params = options.params || {};
            let query = supabase.from('transactions').select('*').eq('user_id', userId).order('date', { ascending: false });

            if (params.category && params.category !== 'All') {
                query = query.eq('category', params.category);
            }
            if (params.startDate) {
                query = query.gte('date', params.startDate);
            }
            if (params.endDate) {
                query = query.lte('date', params.endDate);
            }

            const { data, error } = await query;
            if (error) throw error;

            let filteredData = data;
            if (params.search) {
                const s = params.search.toLowerCase();
                filteredData = data.filter(t =>
                    (t.description || '').toLowerCase().includes(s) ||
                    (t.category || '').toLowerCase().includes(s)
                );
            }
            return { data: filteredData || [] };
        }

        if (url === '/stats/summary') {
            const { data, error } = await supabase.from('transactions').select('*').eq('user_id', userId).order('date', { ascending: false });
            if (error) throw error;

            let totalIncome = 0;
            let totalExpense = 0;
            const txs = data || [];
            txs.forEach(t => {
                if (t.type === 'income') totalIncome += parseFloat(t.amount);
                if (t.type === 'expense') totalExpense += parseFloat(t.amount);
            });

            return {
                data: {
                    totalIncome,
                    totalExpense,
                    balance: totalIncome - totalExpense,
                    recentTransactions: txs.slice(0, 5)
                }
            };
        }

        if (url === '/stats/reports') {
            const { data, error } = await supabase.from('transactions').select('*').eq('user_id', userId).order('date', { ascending: true });
            if (error) throw error;

            const categoryWise = {};
            const monthlyTrends = {};
            const txs = data || [];

            txs.forEach(t => {
                if (t.type === 'expense') {
                    categoryWise[t.category] = (categoryWise[t.category] || 0) + parseFloat(t.amount);
                }

                const date = new Date(t.date);
                const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
                if (!monthlyTrends[month]) monthlyTrends[month] = { income: 0, expense: 0, month };

                if (t.type === 'income') monthlyTrends[month].income += parseFloat(t.amount);
                if (t.type === 'expense') monthlyTrends[month].expense += parseFloat(t.amount);
            });

            const catArray = Object.keys(categoryWise).map(k => ({ category: k, amount: categoryWise[k] }));
            const monthArray = Object.values(monthlyTrends).sort((a, b) => a.month.localeCompare(b.month));

            return {
                data: {
                    categoryWise: catArray,
                    monthlyTrends: monthArray
                }
            };
        }

        throw new Error(`Unhandled GET endpoint: ${url}`);
    },

    post: async (url, data) => {
        const { data: userData } = await supabase.auth.getUser();
        if (!userData?.user) throw new Error("Not authenticated");
        const userId = userData.user.id;

        if (url === '/income') {
            const { error } = await supabase.from('transactions').insert({
                user_id: userId,
                type: 'income',
                category: data.source,
                amount: parseFloat(data.amount),
                date: data.date
            });
            if (error) throw error;
            return { data: { success: true } };
        }

        if (url === '/expenses') {
            const { error } = await supabase.from('transactions').insert({
                user_id: userId,
                type: 'expense',
                category: data.category,
                amount: parseFloat(data.amount),
                description: data.description || '',
                date: data.date
            });
            if (error) throw error;
            return { data: { success: true } };
        }

        throw new Error(`Unhandled POST endpoint: ${url}`);
    },

    put: async (url, data) => {
        const { data: userData } = await supabase.auth.getUser();
        if (!userData?.user) throw new Error("Not authenticated");
        const userId = userData.user.id;

        if (url.startsWith('/transactions/')) {
            const id = url.split('/').pop();
            const { error } = await supabase.from('transactions')
                .update({ ...data })
                .eq('id', id)
                .eq('user_id', userId);
            if (error) throw error;
            return { data: { success: true } };
        }

        throw new Error(`Unhandled PUT endpoint: ${url}`);
    },

    delete: async (url) => {
        const { data: userData } = await supabase.auth.getUser();
        if (!userData?.user) throw new Error("Not authenticated");
        const userId = userData.user.id;

        if (url.startsWith('/transactions/')) {
            const id = url.split('/').pop();
            const { error } = await supabase.from('transactions')
                .delete()
                .eq('id', id)
                .eq('user_id', userId);
            if (error) throw error;
            return { data: { success: true } };
        }

        throw new Error(`Unhandled DELETE endpoint: ${url}`);
    },

    /**
     * Make authenticated requests to the backend API (Express server)
     * Use this for operations that need server-side processing
     */
    backend: {
        get: async (url) => {
            const headers = await getAuthHeaders();
            const res = await fetch(`${API_BASE}${url}`, { headers });
            if (!res.ok) throw new Error(await res.text());
            return { data: await res.json() };
        },
        post: async (url, body) => {
            const headers = await getAuthHeaders();
            const res = await fetch(`${API_BASE}${url}`, {
                method: 'POST',
                headers,
                body: JSON.stringify(body),
            });
            if (!res.ok) throw new Error(await res.text());
            return { data: await res.json() };
        },
        put: async (url, body) => {
            const headers = await getAuthHeaders();
            const res = await fetch(`${API_BASE}${url}`, {
                method: 'PUT',
                headers,
                body: JSON.stringify(body),
            });
            if (!res.ok) throw new Error(await res.text());
            return { data: await res.json() };
        },
        delete: async (url) => {
            const headers = await getAuthHeaders();
            const res = await fetch(`${API_BASE}${url}`, {
                method: 'DELETE',
                headers,
            });
            if (!res.ok) throw new Error(await res.text());
            return { data: await res.json() };
        },
    }
};

export default api;
