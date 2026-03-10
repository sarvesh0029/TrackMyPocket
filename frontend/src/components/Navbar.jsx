import {
    Sun,
    Moon,
    Bell,
    Search,
    User,
    Menu
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ toggleSidebar }) => {
    const { darkMode, toggleDarkMode } = useTheme();
    const { user } = useAuth();

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 dark:bg-slate-900/80 px-4 backdrop-blur-md dark:border-slate-800">
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleSidebar}
                    className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
                >
                    <Menu size={20} />
                </button>

                <div className="hidden sm:flex items-center bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
                    <Search size={18} className="text-slate-400 mr-2" />
                    <input
                        type="text"
                        placeholder="Search anything..."
                        className="bg-transparent border-none outline-none text-sm text-slate-700 dark:text-slate-200 w-48 md:w-64"
                    />
                </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                <button
                    onClick={toggleDarkMode}
                    className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    aria-label="Toggle dark mode"
                >
                    {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <button className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative">
                    <Bell size={20} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                </button>

                <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>

                <div className="flex items-center gap-3 pl-1">
                    <div className="hidden sm:block text-right">
                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{user?.name || 'User'}</p>
                        <p className="text-[10px] uppercase tracking-wider font-bold text-primary-500">Student</p>
                    </div>
                    <div className="h-9 w-9 bg-primary-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md shadow-primary-500/20">
                        {user?.name?.charAt(0) || <User size={18} />}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
