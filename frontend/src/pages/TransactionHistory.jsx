import { useState, useEffect, useCallback } from 'react';
import api from '../api/api';
import {
    Search,
    Filter,
    Download,
    TrendingUp,
    TrendingDown,
    ChevronLeft,
    ChevronRight,
    Inbox
} from 'lucide-react';

const TransactionHistory = () => {
    const [transactions, setTransactions] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        category: 'All',
        startDate: '',
        endDate: ''
    });

    const categories = ['All', 'Food', 'Travel', 'Books', 'Recharge', 'Entertainment', 'Pocket Money', 'Part-Time Job', 'Scholarship', 'Gift', 'Other'];

    const fetchTransactions = useCallback(async () => {
        setIsLoading(true);
        try {
            const { search, category, startDate, endDate } = filters;
            const res = await api.get('/transactions', { params: { search, category, startDate, endDate } });
            setTransactions(res.data);
        } catch (err) {
            console.error('Error fetching transactions:', err);
        } finally {
            setIsLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        fetchTransactions();
    }, [fetchTransactions]);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchTransactions();
    };

    const exportToCSV = () => {
        const headers = ['Date', 'Type', 'Category', 'Amount', 'Description'];
        const rows = transactions.map(tx => [
            new Date(tx.date).toLocaleDateString(),
            tx.type.toUpperCase(),
            tx.category,
            tx.amount,
            tx.description || '-'
        ]);

        let csvContent = "data:text/csv;charset=utf-8,"
            + headers.join(",") + "\n"
            + rows.map(e => e.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "transactions_report.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-800 dark:text-white">Transaction History</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium tracking-tight">Search and filter through all your records.</p>
                </div>
                <button
                    onClick={exportToCSV}
                    className="flex items-center gap-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-700"
                >
                    <Download size={18} />
                    <span>Export CSV</span>
                </button>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-700 shadow-xl shadow-slate-200/30 dark:shadow-none space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="col-span-1 md:col-span-2 relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <form onSubmit={handleSearch}>
                            <input
                                type="text"
                                placeholder="Search by category or description..."
                                className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white pl-12 pr-4 py-3.5 rounded-2xl outline-none focus:border-primary-500 font-medium transition-all"
                                value={filters.search}
                                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                            />
                        </form>
                    </div>

                    <div className="relative group">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <select
                            className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white pl-12 pr-4 py-3.5 rounded-2xl outline-none focus:border-primary-500 appearance-none font-medium transition-all"
                            value={filters.category}
                            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                        >
                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            type="date"
                            className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white px-4 py-3.5 rounded-2xl outline-none focus:border-primary-500 font-medium transition-all text-xs"
                            value={filters.startDate}
                            onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                        />
                        <span className="text-slate-400 font-bold">-</span>
                        <input
                            type="date"
                            className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white px-4 py-3.5 rounded-2xl outline-none focus:border-primary-500 font-medium transition-all text-xs"
                            value={filters.endDate}
                            onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                        />
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-slate-800 rounded-[2rem] border border-slate-100 dark:border-slate-700 shadow-xl shadow-slate-200/30 dark:shadow-none overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider">
                                <th className="px-8 py-5">Date</th>
                                <th className="px-8 py-5">Info</th>
                                <th className="px-8 py-5">Category</th>
                                <th className="px-8 py-5 text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
                            {isLoading ? (
                                <tr>
                                    <td colSpan="4" className="px-8 py-20 text-center">
                                        <div className="h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                                    </td>
                                </tr>
                            ) : transactions.length > 0 ? (
                                transactions.map((tx, i) => (
                                    <tr key={tx.id + i} className="group hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                                        <td className="px-8 py-6">
                                            <p className="font-bold text-slate-700 dark:text-slate-200">{new Date(tx.date).toLocaleDateString()}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className={`p-2 rounded-xl ${tx.type === 'income' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-rose-50 text-rose-600 dark:bg-rose-900/20'}`}>
                                                    {tx.type === 'income' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-800 dark:text-white capitalize">{tx.type}</p>
                                                    <p className="text-xs font-medium text-slate-400 dark:text-slate-500 truncate max-w-[150px]">{tx.description || '-'}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-xs font-bold capitalize">
                                                {tx.category}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <p className={`font-black tracking-tight ${tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                                                {tx.type === 'income' ? '+' : '-'}${parseFloat(tx.amount).toLocaleString()}
                                            </p>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="px-8 py-20 text-center">
                                        <div className="flex flex-col items-center opacity-50">
                                            <Inbox size={48} className="mb-4 text-slate-400" />
                                            <p className="text-slate-500 dark:text-slate-400 font-bold">No matching records found.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="p-6 border-t border-slate-50 dark:border-slate-700/50 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/80">
                    <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Showing {transactions.length} transactions</span>
                    <div className="flex gap-2">
                        <button className="p-2 bg-white dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700 text-slate-400 disabled:opacity-30" disabled><ChevronLeft size={20} /></button>
                        <button className="p-2 bg-white dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700 text-slate-400 disabled:opacity-30" disabled><ChevronRight size={20} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TransactionHistory;
