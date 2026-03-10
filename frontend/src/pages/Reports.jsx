import { useState, useEffect } from 'react';
import api from '../api/api';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Filler
} from 'chart.js';
import { Pie, Line, Bar } from 'react-chartjs-2';
import { Calendar, BarChart3, PieChart, TrendingUp, TrendingDown, Target } from 'lucide-react';

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Filler
);

const Reports = () => {
    const [reportData, setReportData] = useState({
        categoryWise: [],
        monthlyTrends: []
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const res = await api.get('/stats/reports');
                setReportData(res.data);
            } catch (err) {
                console.error('Error fetching reports:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchReports();
    }, []);

    const pieData = {
        labels: reportData.categoryWise.map(c => c.category),
        datasets: [{
            data: reportData.categoryWise.map(c => c.amount),
            backgroundColor: ['#3b82f6', '#f43f5e', '#10b981', '#f59e0b', '#8b5cf6', '#64748b'],
            borderWidth: 0,
            hoverOffset: 20
        }]
    };

    const lineData = {
        labels: reportData.monthlyTrends.map(m => m.month),
        datasets: [
            {
                label: 'Income',
                data: reportData.monthlyTrends.map(m => m.income),
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                fill: true,
                tension: 0.4,
                pointStyle: 'circle'
            },
            {
                label: 'Expense',
                data: reportData.monthlyTrends.map(m => m.expense),
                borderColor: '#f43f5e',
                backgroundColor: 'rgba(244, 63, 94, 0.1)',
                fill: true,
                tension: 0.4,
                pointStyle: 'circle'
            }
        ]
    };

    if (isLoading) {
        return (
            <div className="flex h-full items-center justify-center min-h-[400px]">
                <div className="h-10 w-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-800 dark:text-white">Reports & Insights</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium tracking-tight">Visualize your spending patterns over time.</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-2 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-xl shadow-slate-200/40 dark:shadow-none flex gap-2">
                    <button className="px-4 py-2 bg-primary-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-primary-500/20 transition-all">Monthly</button>
                    <button className="px-4 py-2 text-slate-500 dark:text-slate-400 font-bold hover:bg-slate-50 dark:hover:bg-slate-700 rounded-xl text-sm transition-all grayscale">Yearly</button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Expense Category Distribution */}
                <div className="bg-white dark:bg-slate-800 p-8 sm:p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 shadow-xl shadow-slate-200/30 dark:shadow-none">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2.5 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-xl">
                            <PieChart size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Spending by Category</h2>
                    </div>
                    <div className="h-[350px] flex items-center justify-center relative">
                        {reportData.categoryWise.length > 0 ? (
                            <Pie
                                data={pieData}
                                options={{
                                    maintainAspectRatio: false,
                                    plugins: {
                                        legend: {
                                            position: 'bottom',
                                            labels: {
                                                usePointStyle: true,
                                                padding: 20,
                                                font: { family: 'Inter', weight: 'bold' }
                                            }
                                        },
                                    },
                                    cutout: '70%'
                                }}
                            />
                        ) : (
                            <div className="flex flex-col items-center gap-4 opacity-50">
                                <Target size={48} className="text-slate-400" />
                                <p className="font-bold text-slate-500 dark:text-slate-400">Add expenses to see chart</p>
                            </div>
                        )}
                        {/* Center Summary */}
                        {reportData.categoryWise.length > 0 && (
                            <div className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Total Spent</p>
                                <p className="text-2xl font-black text-slate-800 dark:text-white">${reportData.categoryWise.reduce((a, b) => a + parseFloat(b.amount), 0).toLocaleString()}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Monthly spending trend */}
                <div className="bg-white dark:bg-slate-800 p-8 sm:p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 shadow-xl shadow-slate-200/30 dark:shadow-none">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl">
                            <BarChart3 size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Cash Flow Trend</h2>
                    </div>
                    <div className="h-[350px]">
                        {reportData.monthlyTrends.length > 0 ? (
                            <Line
                                data={lineData}
                                options={{
                                    maintainAspectRatio: false,
                                    scales: {
                                        x: {
                                            grid: { display: false },
                                            ticks: { font: { family: 'Inter', weight: 'bold' } }
                                        },
                                        y: {
                                            grid: { color: 'rgba(148, 163, 184, 0.1)' },
                                            ticks: { font: { family: 'Inter', weight: 'bold' } }
                                        }
                                    },
                                    plugins: {
                                        legend: {
                                            display: true,
                                            position: 'bottom',
                                            labels: {
                                                usePointStyle: true,
                                                font: { family: 'Inter', weight: 'bold' }
                                            }
                                        }
                                    }
                                }}
                            />
                        ) : (
                            <div className="flex h-full flex-col items-center justify-center gap-4 opacity-50">
                                <Calendar size={48} className="text-slate-400" />
                                <p className="font-bold text-slate-500 dark:text-slate-400">Not enough data to show trend</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-8 rounded-[2rem] text-white shadow-xl shadow-emerald-500/20 group hover:shadow-2xl transition-all">
                    <div className="flex items-center gap-3 mb-6">
                        <TrendingUp size={28} className="p-1.5 bg-white/20 rounded-lg" />
                        <h3 className="text-xl font-bold">Income Growth</h3>
                    </div>
                    <p className="text-emerald-50 font-medium mb-4 leading-relaxed">Your income has increased by <span className="text-white font-black">15%</span> this month. Keep up the good work!</p>
                    <div className="w-full h-2 bg-black/10 rounded-full overflow-hidden">
                        <div className="w-[75%] h-full bg-white/40 rounded-full"></div>
                    </div>
                </div>
                <div className="bg-gradient-to-br from-rose-500 to-pink-600 p-8 rounded-[2rem] text-white shadow-xl shadow-rose-500/20 group hover:shadow-2xl transition-all">
                    <div className="flex items-center gap-3 mb-6">
                        <TrendingDown size={28} className="p-1.5 bg-white/20 rounded-lg" />
                        <h3 className="text-xl font-bold">Spending Alert</h3>
                    </div>
                    <p className="text-rose-50 font-medium mb-4 leading-relaxed">Food expenses are <span className="text-white font-black">10% higher</span> than your average spending.</p>
                    <div className="w-full h-2 bg-black/10 rounded-full overflow-hidden">
                        <div className="w-[85%] h-full bg-white/40 rounded-full animate-pulse"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
