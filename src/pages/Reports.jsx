import React from 'react';
import {
    FileText,
    Download,
    Share2,
    CheckCircle2,
    AlertCircle,
    TrendingUp,
    Award,
    BookOpen,
    Send,
    BarChart3,
    Target,
    ShieldCheck,
    Calendar
} from 'lucide-react';
import { useGrades } from '../context/GradeContext';

const SummaryItem = ({ icon: Icon, label, value, colorClass }) => (
    <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-50">
        <div className={`p-2.5 rounded-lg ${colorClass}`}>
            <Icon className="w-5 h-5" />
        </div>
        <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</p>
            <p className="text-sm font-bold text-gray-900">{value}</p>
        </div>
    </div>
);

const Reports = () => {
    const { student, semesters, calculateCGPA, calculateTotalCredits, calculateGPA } = useGrades();
    const cgpa = calculateCGPA();
    const totalCredits = calculateTotalCredits();

    const handlePrint = () => {
        window.print();
    };

    const getAcademicLevel = (val) => {
        const n = Number(val);
        if (n >= 4.5) return 'First Class Honors';
        if (n >= 3.5) return 'Second Class Upper';
        return 'Second Class Lower';
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Comprehensive Academic Report</h1>
                    <p className="text-gray-500">A unified summary of your academic journey and AI projections.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="p-2.5 bg-white border border-gray-200 rounded-xl text-gray-500 hover:text-emerald-600 transition-colors shadow-sm">
                        <Share2 className="w-5 h-5" />
                    </button>
                    <button
                        onClick={handlePrint}
                        className="bg-gray-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-black transition-all shadow-lg flex items-center gap-2"
                    >
                        <Download className="w-4 h-4" />
                        Export as PDF
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden print:shadow-none print:border-none">
                {/* Report Banner */}
                <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-8 text-white relative">
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                        <div>
                            <div className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 w-fit">
                                Full Academic Review 2025/2026
                            </div>
                            <h2 className="text-4xl font-black mb-2">{student.name}</h2>
                            <div className="flex items-center gap-6 mt-4">
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-emerald-100 uppercase opacity-60">Matric Number</span>
                                    <span className="text-sm font-bold">{student.matric}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-emerald-100 uppercase opacity-60">Department</span>
                                    <span className="text-sm font-bold">{student.department}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-emerald-100 uppercase opacity-60">Level</span>
                                    <span className="text-sm font-bold">{student.level} Level</span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 text-center">
                            <p className="text-[10px] font-bold text-emerald-100 uppercase tracking-widest mb-1">Current CGPA</p>
                            <p className="text-5xl font-black">{cgpa}</p>
                            <div className="mt-2 text-emerald-300 flex items-center justify-center gap-1 text-xs font-bold">
                                <Award className="w-3 h-3" />
                                {getAcademicLevel(cgpa)}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Key Analytics Summary */}
                    <div className="lg:col-span-2 space-y-8">
                        <section>
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <BarChart3 className="w-4 h-4 text-emerald-600" />
                                Performance Snapshot
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <SummaryItem icon={CheckCircle2} label="Total Units Passed" value={`${totalCredits} Units`} colorClass="bg-emerald-50 text-emerald-600" />
                                <SummaryItem icon={Calendar} label="Semester Consistency" value="High (94%)" colorClass="bg-teal-50 text-teal-600" />
                                <SummaryItem icon={Target} label="Graduation Target" value="4.75 CGPA" colorClass="bg-blue-50 text-blue-600" />
                                <SummaryItem icon={ShieldCheck} label="Risk Classification" value={Number(cgpa) >= 3.5 ? "Low Risk" : "Moderate Risk"} colorClass="bg-emerald-50 text-emerald-600" />
                            </div>
                        </section>

                        <section>
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <Award className="w-4 h-4 text-emerald-600" />
                                Transcript Highlights
                            </h3>
                            <div className="space-y-3">
                                {semesters.map((sem, i) => {
                                    const gpa = calculateGPA(sem.courses);
                                    return (
                                        <div key={i} className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors">
                                            <span className="text-sm font-bold text-gray-900">{sem.label}</span>
                                            <div className="flex items-center gap-6">
                                                <span className="text-sm font-black text-emerald-700">{gpa}</span>
                                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 py-0.5 border border-gray-100 rounded-full">
                                                    {Number(gpa) >= 4.5 ? 'Excellent' : Number(gpa) >= 3.5 ? 'Good' : 'Steady'}
                                                </span>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </section>
                    </div>

                    {/* AI Final Projections */}
                    <aside className="space-y-8">
                        <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Final Graduation Forecast</h3>
                            <div className="space-y-6">
                                <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                    <span className="text-[10px] font-bold text-emerald-600 uppercase mb-2">ML Confidence</span>
                                    <p className="text-3xl font-black text-gray-900">96.4%</p>
                                </div>
                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Predicted Outcome</h4>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                                            <Award className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-900">{getAcademicLevel(cgpa)}</p>
                                            <p className="text-xs text-gray-500">Probable Final CGPA: {cgpa}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100">
                            <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-widest mb-4">Final Recommendations</h3>
                            <p className="text-xs text-emerald-800 leading-relaxed font-medium">
                                Keep your consistency high in the remaining semesters to solidify your {getAcademicLevel(cgpa)} status.
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default Reports;
