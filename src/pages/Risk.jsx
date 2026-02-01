import React from 'react';
import {
    AlertCircle,
    ShieldCheck,
    ShieldAlert,
    Info,
    ChevronRight,
    TrendingUp,
    Brain,
    MessageSquare
} from 'lucide-react';
import { useGrades } from '../context/GradeContext';

const RiskDetail = ({ title, status, description, colorClass }) => (
    <div className="flex gap-4 p-5 rounded-2xl border border-gray-50 hover:border-gray-100 transition-all bg-white group cursor-default">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${colorClass}`}>
            <Info className="w-6 h-6" />
        </div>
        <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
                <h4 className="font-bold text-gray-900 text-sm">{title}</h4>
                <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full ${colorClass.replace('bg-', 'text-').replace('-50', '-600')}`}>
                    {status}
                </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed font-medium">{description}</p>
        </div>
        <div className="flex items-center">
            <ChevronRight className="w-4 h-4 text-gray-200 group-hover:text-gray-400" />
        </div>
    </div>
);

const Risk = () => {
    const { calculateCGPA } = useGrades();
    const cgpa = Number(calculateCGPA());

    // Simple mock logic for risk score
    const riskScore = cgpa >= 4.5 ? 12 : cgpa >= 3.5 ? 28 : 45;
    const riskClass = riskScore < 20 ? 'Low Risk' : riskScore < 40 ? 'Moderate Risk' : 'High Risk';

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Academic Risk Assessment</h1>
                <p className="text-gray-500">Non-judgmental insights into potential hurdles and path stabilization.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Risk Gauge Section */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute top-8 left-8">
                        <h3 className="font-bold text-gray-900 flex items-center gap-2">
                            <Brain className="w-5 h-5 text-emerald-600" />
                            Composite Risk Score
                        </h3>
                    </div>

                    <div className="relative w-64 h-64 flex items-center justify-center mt-12 mb-8">
                        {/* Simple SVG Gauge */}
                        <svg className="w-full h-full -rotate-90">
                            <circle
                                cx="128"
                                cy="128"
                                r="110"
                                stroke="currentColor"
                                strokeWidth="16"
                                fill="transparent"
                                className="text-gray-50"
                            />
                            <circle
                                cx="128"
                                cy="128"
                                r="110"
                                stroke="currentColor"
                                strokeWidth="16"
                                fill="transparent"
                                strokeDasharray={2 * Math.PI * 110}
                                strokeDashoffset={2 * Math.PI * 110 * (1 - riskScore / 100)}
                                strokeLinecap="round"
                                className={`${riskScore < 20 ? 'text-emerald-500' : 'text-amber-500'} transition-all duration-1000 ease-out`}
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center rotate-0">
                            <span className="text-5xl font-extrabold text-gray-900">{riskScore}</span>
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Out of 100</span>
                        </div>
                    </div>

                    <div className="text-center max-w-sm">
                        <div className={`inline-flex items-center gap-2 ${riskScore < 20 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'} px-4 py-1.5 rounded-full text-sm font-bold mb-4`}>
                            {riskScore < 20 ? <ShieldCheck className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
                            {riskClass} Classification
                        </div>
                        <p className="text-sm text-gray-500 font-medium leading-relaxed">
                            {riskScore < 20
                                ? "Your academic trajectory is highly stable. The ML model detects strong resilience across all core courses."
                                : "Your performance is steady, but careful attention to upcoming core courses is recommended to maintain your standing."}
                        </p>
                    </div>
                </div>

                {/* Actionable Support */}
                <div className="space-y-6">
                    <div className="bg-emerald-600 rounded-2xl p-6 text-white shadow-xl">
                        <div className="bg-white/20 p-2.5 rounded-xl w-fit mb-6">
                            <MessageSquare className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold mb-2">Mentor Quick-Consult</h3>
                        <p className="text-sm text-emerald-100 font-medium leading-relaxed mb-6">
                            Based on your risk profile, we recommend a 5-minute review of your elective choices for next semester.
                        </p>
                        <button className="w-full bg-white text-emerald-700 py-3 rounded-xl text-sm font-bold hover:bg-emerald-50 transition-colors">
                            Request AI Guidance
                        </button>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <ShieldAlert className="w-5 h-5 text-amber-500" />
                            Watchlist Indicators
                        </h3>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                                <span className="text-xs font-bold text-gray-600">Credit Load Pressure</span>
                                <span className="text-xs font-bold text-emerald-600">Low</span>
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                                <span className="text-xs font-bold text-gray-600">GPA Variance</span>
                                <span className="text-xs font-bold text-emerald-600">Minor</span>
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                                <span className="text-xs font-bold text-gray-600">Prerequisite Gaps</span>
                                <span className="text-xs font-bold text-amber-500">None</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Breakdown Section */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                <h3 className="font-bold text-gray-900 mb-8 border-b border-gray-50 pb-4">Detailed Risk Breakdown</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <RiskDetail
                        title="Consistency Risk"
                        status={riskScore < 20 ? "Stable" : "Moderate"}
                        description="Variations in semester GPA are being monitored by the system."
                        colorClass={riskScore < 20 ? "bg-emerald-50" : "bg-amber-50"}
                    />
                    <RiskDetail
                        title="Core Mastery"
                        status={cgpa >= 4.5 ? "High" : "Good"}
                        description="Analysis of performance in fundamental discipline-specific courses."
                        colorClass="bg-emerald-50"
                    />
                    <RiskDetail
                        title="Prerequisite Health"
                        status="Clear"
                        description="All critical path courses have been successfully completed."
                        colorClass="bg-blue-50"
                    />
                    <RiskDetail
                        title="Graduation Projection"
                        status={cgpa >= 4.5 ? "First Class" : "2.1 Standing"}
                        description="AI probability estimation for final degree classification."
                        colorClass="bg-emerald-50"
                    />
                </div>
            </div>
        </div>
    );
};

export default Risk;
