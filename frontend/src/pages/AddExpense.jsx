import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import {
    ArrowDownLeft,
    DollarSign,
    Calendar,
    Tag,
    Save,
    ArrowLeft,
    CheckCircle2,
    AlertCircle,
    FileEdit
} from 'lucide-react';

const AddExpense = () => {
    const [formData, setFormData] = useState({
        category: 'Food',
        amount: '',
        description: '',
        date: new Date().toISOString().split('T')[0]
    });
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const categories = ['Food', 'Travel', 'Books', 'Recharge', 'Entertainment', 'Other'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        try {
            await api.post('/expenses', formData);
            setSuccess(true);
            setTimeout(() => navigate('/'), 1500);
        } catch (_err) {
            setError('Something went wrong. Please check your inputs.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto py-8 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-4 mb-10">
                <button
                    onClick={() => navigate(-1)}
                    className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-lg shadow-slate-200/40 dark:shadow-none hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                    <ArrowLeft size={20} className="text-slate-600 dark:text-slate-400" />
                </button>
                <div>
                    <h1 className="text-3xl font-black text-slate-800 dark:text-white mb-1">Add Expense</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">Log your daily spending to track where your money goes.</p>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 sm:p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700 relative overflow-hidden">
                {success && (
                    <div className="absolute inset-0 bg-rose-500/10 backdrop-blur-md z-10 flex flex-col items-center justify-center animate-in zoom-in duration-300">
                        <div className="bg-white dark:bg-slate-800 p-8 rounded-[2rem] shadow-2xl flex flex-col items-center">
                            <div className="h-16 w-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle2 size={40} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Expense Recorded!</h3>
                            <p className="text-slate-500 dark:text-slate-400 font-medium">Redirecting you back...</p>
                        </div>
                    </div>
                )}

                {error && (
                    <div className="flex items-center gap-3 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 p-4 rounded-2xl mb-8 border border-rose-100 dark:border-rose-900/30 text-sm">
                        <AlertCircle size={18} />
                        <p className="font-semibold">{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Category</label>
                            <div className="relative group">
                                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-rose-500 transition-colors" size={20} />
                                <select
                                    required
                                    className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white pl-12 pr-4 py-4 rounded-2xl outline-none focus:border-rose-500 appearance-none font-medium"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                >
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Amount ($)</label>
                            <div className="relative group">
                                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-rose-500 transition-colors" size={20} />
                                <input
                                    type="number"
                                    required
                                    min="0.01"
                                    step="0.01"
                                    placeholder="0.00"
                                    className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white pl-12 pr-4 py-4 rounded-2xl outline-none focus:border-rose-500 font-bold placeholder:text-slate-400"
                                    value={formData.amount}
                                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Description</label>
                        <div className="relative group">
                            <FileEdit className="absolute left-4 top-5 text-slate-400 group-focus-within:text-rose-500 transition-colors" size={20} />
                            <textarea
                                rows="3"
                                placeholder="What did you spend on?"
                                className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white pl-12 pr-4 py-4 rounded-2xl outline-none focus:border-rose-500 font-medium placeholder:text-slate-400 resize-none transition-all"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Date</label>
                        <div className="relative group">
                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-rose-500 transition-colors" size={20} />
                            <input
                                type="date"
                                required
                                className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white pl-12 pr-4 py-4 rounded-2xl outline-none focus:border-rose-500 font-medium"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-rose-500 hover:bg-rose-600 active:scale-95 text-white font-bold py-5 rounded-2xl shadow-xl shadow-rose-500/30 transition-all flex items-center justify-center gap-3 mt-6 group disabled:opacity-70 disabled:active:scale-100"
                    >
                        {isLoading ? (
                            <div className="h-6 w-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                            <>
                                <Save size={20} className="group-hover:scale-110 transition-transform" />
                                <span>Save Expense</span>
                            </>
                        )}
                    </button>
                </form>
            </div>

            <div className="mt-8 p-6 bg-slate-100 dark:bg-slate-800/50 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 flex items-start gap-3">
                <div className="text-rose-500 mt-0.5"><div className="p-1 bg-rose-100 dark:bg-rose-900/40 rounded-lg text-xs font-black uppercase">Tip</div></div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium italic">
                    Try to mention specific details in descriptions like restaurant names or book titles for better tracking.
                </p>
            </div>
        </div>
    );
};

export default AddExpense;
