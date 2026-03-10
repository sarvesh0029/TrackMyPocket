import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, UserPlus, AlertCircle } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSupabaseError = (err) => {
        const msg = err.message || '';
        if (msg === 'Failed to fetch') return 'Failed to connect to Supabase. Check your .env configuration and URLs.';
        if (msg.includes('already registered')) return 'This email address is already in use by another account.';
        if (msg.includes('Invalid login credentials')) return 'Invalid credentials. Please check your email and password.';
        if (msg.includes('Password should be at least')) return 'The password is too weak. Please choose a stronger password.';
        return 'Registration failed: ' + (msg || 'Please check your information.');
    };

    const validate = () => {
        const { name, email, password } = formData;
        if (!name || !email || !password) {
            setError('Please fill in all fields.');
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError('Please enter a valid email format.');
            return false;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setError('');
        setIsLoading(true);
        try {
            await register(formData);
            navigate('/'); // Redirect to dashboard after success
        } catch (err) {
            setError(handleSupabaseError(err));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center h-16 w-16 bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-primary-500/10 mb-6 border border-slate-100 dark:border-slate-700">
                        <div className="bg-primary-500 p-3 rounded-2xl text-white">
                            <UserPlus size={28} />
                        </div>
                    </div>
                    <h2 className="text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight mb-2">Join Us!</h2>
                    <p className="text-slate-500 dark:text-slate-400 font-medium tracking-tight">Create your account to start tracking.</p>
                </div>

                <div className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700">
                    {error && (
                        <div className="flex items-center gap-3 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 p-4 rounded-2xl mb-6 border border-rose-100 dark:border-rose-900/30 text-sm animate-pulse">
                            <AlertCircle size={18} />
                            <p className="font-semibold">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" size={20} />
                                <input
                                    type="text"
                                    required
                                    placeholder="John Doe"
                                    className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white pl-12 pr-4 py-4 rounded-2xl outline-none focus:border-primary-500 hover:border-slate-200 dark:hover:border-slate-700 transition-all font-medium placeholder:text-slate-400"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" size={20} />
                                <input
                                    type="email"
                                    required
                                    placeholder="hello@student.com"
                                    className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white pl-12 pr-4 py-4 rounded-2xl outline-none focus:border-primary-500 hover:border-slate-200 dark:hover:border-slate-700 transition-all font-medium placeholder:text-slate-400"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" size={20} />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-white pl-12 pr-4 py-4 rounded-2xl outline-none focus:border-primary-500 hover:border-slate-200 dark:hover:border-slate-700 transition-all font-medium placeholder:text-slate-400"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-primary-500 hover:bg-primary-600 active:scale-95 text-white font-bold py-4 rounded-2xl shadow-xl shadow-primary-500/30 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:active:scale-100"
                        >
                            {isLoading ? (
                                <div className="h-6 w-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>Create Account</>
                            )}
                        </button>
                    </form>

                    <p className="text-center mt-8 text-slate-500 dark:text-slate-400 font-medium">
                        Already have an account?{' '}
                        <Link to="/login" className="text-primary-500 hover:text-primary-600 font-bold decoration-2 underline-offset-4 hover:underline transition-all">
                            Sign in instead
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
