import {
    LayoutDashboard,
    ArrowUpRight,
    ArrowDownLeft,
    History,
    BarChart3,
    LogOut,
    Menu,
    X,
    CreditCard
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, setOpen }) => {
    const { logout } = useAuth();

    const navItems = [
        { title: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
        { title: 'Add Income', icon: <ArrowUpRight size={20} />, path: '/income' },
        { title: 'Add Expense', icon: <ArrowDownLeft size={20} />, path: '/expense' },
        { title: 'History', icon: <History size={20} />, path: '/history' },
        { title: 'Reports', icon: <BarChart3 size={20} />, path: '/reports' },
    ];

    return (
        <>
            {/* Mobile Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
                    onClick={() => setOpen(false)}
                />
            )}

            {/* Sidebar Content */}
            <aside className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 z-50 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
                <div className="p-6 flex items-center gap-3">
                    <div className="bg-primary-500 p-2 rounded-xl text-white shadow-lg shadow-primary-500/30">
                        <CreditCard size={24} />
                    </div>
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400">
                        PocketTrack
                    </h1>
                    <button onClick={() => setOpen(false)} className="ml-auto md:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
                        <X size={20} />
                    </button>
                </div>

                <nav className="px-4 mt-4 space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.title}
                            to={item.path}
                            onClick={() => setOpen(false)}
                            className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'}`}
                        >
                            {item.icon}
                            <span className="font-medium">{item.title}</span>
                        </NavLink>
                    ))}

                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-4 py-3 mt-8 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all font-medium"
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
