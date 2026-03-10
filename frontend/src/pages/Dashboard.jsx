import { useState, useEffect } from 'react';
import api from '../api/api';
import {
    TrendingUp,
    TrendingDown,
    Wallet,
    ArrowRight,
    Plus,
    Clock
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [summary, setSummary] = useState({
        totalIncome: 0,
        totalExpense: 0,
        balance: 0,
        recentTransactions: []
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchSummary = async () => {
            try {
                const res = await api.get('/stats/summary');
                setSummary(res.data);
            } catch (err) {
                console.error('Error fetching summary:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchSummary();
    }, []);

    const Card = ({ title, amount, icon, color, trend }) => (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-xl shadow-slate-200/40 dark:shadow-none hover:translate-y-[-4px] transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl ${color} bg-opacity-10 dark:bg-opacity-20`}>
                    {icon}
                </div>
                {trend && (
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${trend > 0 ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-rose-50 text-rose-600 dark:bg-rose-900/20'}`}>
                        {trend > 0 ? '+' : ''}{trend}%
                    </span>
                )}
            </div>
            <div>
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-1">{title}</p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white">${amount.toLocaleString()}</h3>
            </div>
        </div>
    );

    if (isLoading) {
        return (
            <div className="flex h-full items-center justify-center min-h-[400px]">
                <div className="h-10 w-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-800 dark:text-white">Dashboard</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">Welcome back! Here's your financial overview.</p>
                </div>
                <div className="flex gap-2">
                    <Link to="/income" className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white px-5 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-emerald-500/20">
                        <Plus size={18} />
                        <span>Add Income</span>
                    </Link>
                    <Link to="/expense" className="flex items-center gap-2 bg-primary-500 hover:bg-primary-600 active:scale-95 text-white px-5 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-primary-500/20">
                        <Plus size={18} />
                        <span>Add Expense</span>
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card
                    title="Total Income"
                    amount={summary.totalIncome}
                    icon={<TrendingUp className="text-emerald-500" size={24} />}
                    color="bg-emerald-500"
                    trend={12}
                />
                <Card
                    title="Total Expense"
                    amount={summary.totalExpense}
                    icon={<TrendingDown className="text-rose-500" size={24} />}
                    color="bg-rose-500"
                    trend={-5}
                />
                <Card
                    title="Balance"
                    amount={summary.balance}
                    icon={<Wallet className="text-primary-500" size={24} />}
                    color="bg-primary-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Transactions */}
                <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 shadow-xl shadow-slate-200/30 dark:shadow-none overflow-hidden">
                    <div className="p-6 sm:p-8 flex justify-between items-center border-b border-slate-50 dark:border-slate-700/50">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-slate-100 dark:bg-slate-700 rounded-xl text-slate-600 dark:text-slate-400">
                                <Clock size={20} />
                            </div>
                            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Recent Transactions</h2>
                        </div>
                        <Link to="/history" className="text-sm font-bold text-primary-500 hover:text-primary-600 flex items-center gap-1 group">
                            View All <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                    <div className="divide-y divide-slate-50 dark:divide-slate-700/50">
                        {summary.recentTransactions.length > 0 ? (
                            summary.recentTransactions.map((tx, i) => (
                                <div key={tx.id + i} className="p-6 flex items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                                    <div className={`p-3 rounded-2xl ${tx.type === 'income' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-rose-50 text-rose-600 dark:bg-rose-900/20'}`}>
                                        {tx.type === 'income' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-bold text-slate-800 dark:text-white truncate capitalize">{tx.category}</p>
                                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                            {new Date(tx.date).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className={`font-black ${tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                                            {tx.type === 'income' ? '+' : '-'}${parseFloat(tx.amount).toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-12 text-center">
                                <p className="text-slate-500 dark:text-slate-400 font-medium">No transactions yet.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Tips */}
                <div className="bg-gradient-to-br from-primary-600 to-indigo-700 rounded-[2.5rem] p-8 sm:p-10 text-white relative overflow-hidden shadow-2xl shadow-primary-500/30">
                    <div className="relative z-10 flex flex-col h-full">
                        <h2 className="text-3xl font-black mb-4">Smart Saving Tips</h2>
                        <p className="text-primary-100 font-medium text-lg mb-8 leading-relaxed">
                            Hey student! tracking your expenses is the first step towards financial freedom. Ready to save more?
                        </p>
                        <div className="mt-auto space-y-4">
                            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-start gap-3">
                                <div className="bg-white/20 p-2 rounded-lg">🚀</div>
                                <div>
                                    <h4 className="font-bold mb-1">Set a weekly budget</h4>
                                    <p className="text-sm text-primary-50/80">Try to cap your food spending to $50 this week.</p>
                                </div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-start gap-3">
                                <div className="bg-white/20 p-2 rounded-lg">💡</div>
                                <div>
                                    <h4 className="font-bold mb-1">Track small gifts</h4>
                                    <p className="text-sm text-primary-50/80">Don't forget to log those small $5 cash gifts!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Decorative shapes */}
                    <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-48 h-48 bg-indigo-500/30 rounded-full blur-2xl"></div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
