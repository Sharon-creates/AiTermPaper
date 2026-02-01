import React from 'react';
import {
    BarChart3,
    TrendingUp,
    Award,
    BookOpen,
    Zap,
    Target,
    ArrowUpRight,
    ChevronRight
} from 'lucide-react';
import { useGrades } from '../context/GradeContext';

const MetricCard = ({ label, value, subtext, icon: Icon, colorClass }) => (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all group">
        <div className="flex items-start justify-between mb-4">
            <div className={`p-2.5 rounded-xl ${colorClass}`}>
                <Icon className="w-5 h-5 text-current" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-emerald-500 transition-colors" />
        </div>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
        <p className="text-2xl font-extrabold text-gray-900 mb-1">{value}</p>
        <p className="text-[10px] text-gray-500 font-medium">{subtext}</p>
    </div>
);

const Analysis = () => {
    const { semesters, calculateGPA, calculateCGPA } = useGrades();
    const cgpa = calculateCGPA();

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">ML Performance Analysis</h1>
                <p className="text-gray-500">Deep dive into your academic trends and performance metrics.</p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard
                    label="Current Standing"
                    value={cgpa}
                    subtext="Overall CGPA Performance"
                    icon={Award}
                    colorClass="bg-emerald-50 text-emerald-600"
                />
                <MetricCard
                    label="Consistent Modules"
                    value="Engineering"
                    subtext="Strongest performance area"
                    icon={Target}
                    colorClass="bg-teal-50 text-teal-600"
                />
                <MetricCard
                    label="Improvement Area"
                    value="Mathematics"
                    subtext="Area with highest variance"
                    icon={Zap}
                    colorClass="bg-orange-50 text-orange-600"
                />
                <MetricCard
                    label="Academic Load"
                    value="Optimal"
                    subtext="Unit distribution is healthy"
                    icon={BookOpen}
                    colorClass="bg-blue-50 text-blue-600"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Trend Visualization Section */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="font-extrabold text-gray-900 flex items-center gap-2">
                            <BarChart3 className="w-5 h-5 text-emerald-600" />
                            CGPA Trajectory
                        </h3>
                        <div className="flex gap-2">
                            <span className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
                                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                Actual GPA
                            </span>
                        </div>
                    </div>

                    <div className="h-64 flex items-end justify-center gap-4 px-2 relative">
                        <div className="absolute inset-x-0 top-0 h-px bg-gray-50"></div>
                        <div className="absolute inset-x-0 top-1/2 h-px bg-gray-50"></div>

                        {semesters.map((sem, i) => {
                            const val = calculateGPA(sem.courses);
                            return (
                                <div key={i} className="flex-1 max-w-[80px] flex flex-col items-center gap-3 group relative z-10">
                                    <div className="w-full flex items-end justify-center h-full gap-1">
                                        <div
                                            className="w-full bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-lg group-hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all"
                                            style={{ height: `${(val / 5) * 100}%` }}
                                        ></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter truncate w-full text-center">{sem.id}</span>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Strengths & Weaknesses */}
                <div className="space-y-6">
                    <div className="bg-gray-900 rounded-2xl p-6 text-white overflow-hidden relative">
                        <div className="relative z-10">
                            <h3 className="text-sm font-bold opacity-60 uppercase tracking-widest mb-4">ML Insights</h3>
                            <p className="text-xl font-bold leading-tight mb-6">
                                {Number(cgpa) >= 4.5 ? "You exhibit high academic resilience across all major course categories." : "Maintaining a steady GPA in core courses will boost your final classification."}
                            </p>
                            <button className="flex items-center gap-2 text-emerald-400 font-bold text-sm hover:translate-x-1 transition-transform">
                                Read Detailed Analysis
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                        <TrendingUp className="w-32 h-32 text-white/5 absolute -bottom-4 -right-4" />
                    </div>

                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-6 font-bold">Subject Area Balance</h3>
                        <div className="space-y-4">
                            {[
                                { name: 'Pure Sciences', score: 92, color: 'bg-emerald-500' },
                                { name: 'Logic & Computing', score: 88, color: 'bg-teal-500' },
                                { name: 'Liberal Arts', score: 65, color: 'bg-orange-400' },
                                { name: 'Electives', score: 78, color: 'bg-blue-500' },
                            ].map(area => (
                                <div key={area.name}>
                                    <div className="flex justify-between text-xs font-bold mb-1.5">
                                        <span className="text-gray-500 uppercase tracking-wide">{area.name}</span>
                                        <span className="text-gray-900">{area.score}%</span>
                                    </div>
                                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                        <div className={`h-full ${area.color} rounded-full transition-all duration-1000`} style={{ width: `${area.score}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analysis;
