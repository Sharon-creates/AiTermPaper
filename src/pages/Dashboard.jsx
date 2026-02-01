import React from 'react';
import {
    TrendingUp,
    TrendingDown,
    AlertCircle,
    Award,
    BookOpen,
    Brain,
    Zap,
    Target,
    BarChart3
} from 'lucide-react';
import { useGrades } from '../context/GradeContext';

const StatCard = ({ icon: Icon, label, value, trend, trendValue, colorClass }) => (
    <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
            <div className={`p-3 rounded-lg ${colorClass}`}>
                <Icon className="w-6 h-6" />
            </div>
            {trend && (
                <span className={`flex items-center gap-1 text-xs font-medium ${trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>
                    {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {trendValue}
                </span>
            )}
        </div>
        <div className="mt-4">
            <h3 className="text-gray-500 text-sm font-medium">{label}</h3>
            <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
    </div>
);

const Dashboard = () => {
    const { student, semesters, calculateCGPA, calculateTotalCredits, calculateGPA } = useGrades();
    const cgpa = calculateCGPA();
    const totalCredits = calculateTotalCredits();

    // Get latest semester GPA for "Sem. Average"
    const latestSemester = semesters[semesters.length - 1];
    const latestGPA = latestSemester ? calculateGPA(latestSemester.courses) : 0;

    const graduationTarget = 4.75;
    const neededForTarget = graduationTarget - cgpa;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Academic Overview</h1>
                    <p className="text-gray-500">Welcome back, {student.name}! Here's what's happening with your performance.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="bg-white text-gray-700 border border-gray-200 px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
                        Download Report
                    </button>
                    <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm">
                        Update Grades
                    </button>
                </div>
            </div>

            {/* Hero Section */}
            <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-green-600 rounded-2xl p-6 lg:p-8 shadow-lg text-white">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="max-w-md">
                        <h2 className="text-3xl font-bold mb-4">
                            {cgpa >= 4.5 ? "You're on track for First Class Honors!" : cgpa >= 3.5 ? "Maintain your 2:1 Standing!" : "Keep Pushing for Success!"}
                        </h2>
                        <p className="text-emerald-50 mb-6">
                            Your current CGPA is {cgpa}. {cgpa < 4.70 ? `Reach your graduation target of 4.70 by maintaining consistency.` : `You've exceeded your target of 4.70!`}
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-emerald-500 bg-emerald-100 flex items-center justify-center text-[10px] text-emerald-700 font-bold overflow-hidden">
                                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="AI Mentor" />
                                    </div>
                                ))}
                            </div>
                            <span className="text-sm font-medium text-emerald-50">Join 124 students in your cohort using AI insights.</span>
                        </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="bg-emerald-500 p-2 rounded-lg">
                                <Brain className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-xs text-emerald-100 uppercase tracking-wider font-bold">AI Consistency Score</p>
                                <p className="text-2xl font-bold">94% Excellent</p>
                            </div>
                        </div>
                        <div className="w-64 h-2 bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full bg-white rounded-full w-[94%]" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    icon={Award}
                    label="Current CGPA"
                    value={cgpa}
                    trend={cgpa >= 4.5 ? "up" : "down"}
                    trendValue={cgpa >= 4.5 ? "Elite" : "Steady"}
                    colorClass="bg-emerald-50 text-emerald-600"
                />
                <StatCard
                    icon={Zap}
                    label="Latest Sem. GPA"
                    value={latestGPA}
                    trend="up"
                    trendValue="Live"
                    colorClass="bg-teal-50 text-teal-600"
                />
                <StatCard
                    icon={BookOpen}
                    label="Total Credits"
                    value={totalCredits}
                    colorClass="bg-blue-50 text-blue-600"
                />
                <StatCard
                    icon={AlertCircle}
                    label="Risk Level"
                    value={cgpa >= 4.0 ? "Low" : cgpa >= 3.0 ? "Moderate" : "High"}
                    colorClass={cgpa >= 4.0 ? "bg-emerald-50 text-emerald-600" : "bg-orange-50 text-orange-600"}
                />
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Performance Chart Placeholder */}
                <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="font-bold text-gray-900 flex items-center gap-2">
                            <BarChart3 className="w-5 h-5 text-emerald-600" />
                            Progress Analytics
                        </h3>
                        <select className="border-none bg-gray-50 text-sm font-medium text-gray-600 rounded-lg px-3 py-1 outline-none">
                            <option>All Semesters</option>
                        </select>
                    </div>

                    <div className="h-64 flex items-end justify-center gap-4 px-4">
                        {semesters.map((sem, i) => {
                            const semGpa = calculateGPA(sem.courses);
                            const height = (semGpa / 5) * 100;
                            return (
                                <div key={sem.id} className="flex-1 max-w-[60px] flex flex-col items-center gap-2">
                                    <div
                                        className="w-full bg-emerald-100 hover:bg-emerald-500 transition-colors rounded-t-lg relative group cursor-pointer"
                                        style={{ height: `${height}%` }}
                                    >
                                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                            {semGpa}
                                        </div>
                                    </div>
                                    <span className="text-[10px] text-gray-400 font-medium truncate w-full text-center">{sem.id}</span>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Sidebar Feature: Predictions */}
                <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <Target className="w-5 h-5 text-emerald-600" />
                        Targets & Insights
                    </h3>

                    <div className="space-y-6">
                        <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                            <p className="text-sm font-semibold text-emerald-700 mb-1">Graduation Goal</p>
                            <div className="flex items-end justify-between">
                                <p className="text-2xl font-bold text-emerald-900">4.75</p>
                                <p className="text-xs text-emerald-600 font-medium">
                                    {neededForTarget > 0 ? `+${neededForTarget.toFixed(2)} needed` : 'Goal achieved!'}
                                </p>
                            </div>
                            <div className="mt-3 h-1.5 bg-emerald-200 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500" style={{ width: `${(cgpa / 4.75) * 100}%` }} />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Recommended Actions</h4>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center shrink-0">
                                <BookOpen className="w-5 h-5 text-teal-600" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-900 text-balance">Improve Math 101</p>
                                <p className="text-xs text-gray-500">Raising grade to 'A' adds 0.04 to CGPA</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                                <Zap className="w-5 h-5 text-emerald-600" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-900 text-balance">Course Consistency</p>
                                <p className="text-xs text-gray-500">Keep average above 4.5 in Year 3</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
