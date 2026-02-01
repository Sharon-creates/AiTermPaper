import React, { useState } from 'react';
import {
    Target,
    Calculator,
    TrendingUp,
    AlertCircle,
    Plus,
    Trash2,
    Brain,
    Zap,
    ArrowRight
} from 'lucide-react';
import { useGrades } from '../context/GradeContext';

const Prediction = () => {
    const { calculateCGPA, calculateTotalCredits, gradeValues } = useGrades();
    const currentCGPA = Number(calculateCGPA());
    const currentCredits = Number(calculateTotalCredits());

    const [simCourses, setSimCourses] = useState([
        { id: 1, title: 'Upcoming Project', units: 6, grade: 'A' },
        { id: 2, title: 'Professional Elective', units: 3, grade: 'A' },
    ]);

    const addSimCourse = () => {
        const newId = simCourses.length > 0 ? Math.max(...simCourses.map(c => c.id)) + 1 : 1;
        setSimCourses([...simCourses, { id: newId, title: 'New Course', units: 3, grade: 'A' }]);
    };

    const removeSimCourse = (id) => {
        setSimCourses(simCourses.filter(c => c.id !== id));
    };

    const updateSimCourse = (id, field, value) => {
        setSimCourses(prev => prev.map(c =>
            c.id === id ? { ...c, [field]: value } : c
        ));
    };

    const calculatePredictedCGPA = () => {
        const simUnits = simCourses.reduce((sum, c) => sum + (Number(c.units) || 0), 0);
        const simPoints = simCourses.reduce((sum, c) => sum + ((Number(c.units) || 0) * gradeValues[c.grade]), 0);

        const totalPoints = (currentCGPA * currentCredits) + simPoints;
        const totalCredits = currentCredits + simUnits;

        return totalCredits === 0 ? currentCGPA : (totalPoints / totalCredits).toFixed(2);
    };

    const predictedCGPA = calculatePredictedCGPA();
    const cgpaDiff = (predictedCGPA - currentCGPA).toFixed(2);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Grade Predictor</h1>
                    <p className="text-gray-500">Simulate your upcoming results to see their impact on your CGPA.</p>
                </div>
                <div className="bg-emerald-50 px-4 py-2 rounded-xl flex items-center gap-3">
                    <Brain className="w-5 h-5 text-emerald-600" />
                    <span className="text-sm font-bold text-emerald-700">AI Powered Simulator</span>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Current CGPA</p>
                    <p className="text-3xl font-black text-gray-900">{currentCGPA}</p>
                </div>
                <div className="bg-emerald-600 rounded-xl p-6 shadow-lg shadow-emerald-200">
                    <p className="text-emerald-100 text-xs font-bold uppercase tracking-wider mb-2">Predicted CGPA</p>
                    <p className="text-3xl font-black text-white">{predictedCGPA}</p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Potential Impact</p>
                    <div className="flex items-center gap-2">
                        <TrendingUp className={`w-6 h-6 ${Number(cgpaDiff) >= 0 ? 'text-emerald-500' : 'text-red-500'}`} />
                        <p className={`text-3xl font-black ${Number(cgpaDiff) >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                            {Number(cgpaDiff) > 0 ? `+${cgpaDiff}` : cgpaDiff}
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Course Input Section */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                            <div>
                                <h2 className="font-bold text-gray-900">Simulation Table</h2>
                                <p className="text-xs text-gray-500">Add future courses to see their impact on your final grade.</p>
                            </div>
                            <button
                                onClick={addSimCourse}
                                className="bg-emerald-50 text-emerald-600 hover:bg-emerald-100 px-4 py-2 rounded-xl text-sm font-bold transition-colors flex items-center gap-2"
                            >
                                <Plus className="w-4 h-4" />
                                Add Course
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50/50 text-[10px] uppercase font-bold text-gray-400">
                                    <tr>
                                        <th className="px-6 py-4 text-left">Course Name</th>
                                        <th className="px-6 py-4 text-center">Units</th>
                                        <th className="px-6 py-4 text-center">Predicted Grade</th>
                                        <th className="px-6 py-4 text-right"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {simCourses.map((course) => (
                                        <tr key={course.id} className="hover:bg-gray-50/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <input
                                                    type="text"
                                                    value={course.title}
                                                    onChange={(e) => updateSimCourse(course.id, 'title', e.target.value)}
                                                    className="w-full bg-transparent border-none p-1 text-sm font-bold text-gray-900 focus:ring-1 focus:ring-emerald-500 rounded outline-none"
                                                />
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-center">
                                                    <input
                                                        type="number"
                                                        min="1" max="6"
                                                        value={course.units}
                                                        onChange={(e) => updateSimCourse(course.id, 'units', parseInt(e.target.value))}
                                                        className="w-12 text-center bg-gray-50 border border-gray-100 rounded-lg py-1 text-sm font-bold outline-none focus:border-emerald-500"
                                                    />
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-center">
                                                    <select
                                                        value={course.grade}
                                                        onChange={(e) => updateSimCourse(course.id, 'grade', e.target.value)}
                                                        className="bg-gray-50 border border-gray-100 rounded-lg py-1 px-3 text-sm font-bold outline-none focus:border-emerald-500 appearance-none cursor-pointer"
                                                    >
                                                        {['A', 'B', 'C', 'D', 'E', 'F'].map(g => (
                                                            <option key={g} value={g}>{g}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() => removeSimCourse(course.id)}
                                                    className="text-gray-300 hover:text-red-500 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Scenarios */}
                    <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-4">What-If Scenarios</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <button
                                onClick={() => setSimCourses(simCourses.map(c => ({ ...c, grade: 'A' })))}
                                className="p-4 rounded-xl border border-gray-100 hover:border-emerald-500 hover:bg-emerald-50 transition-all text-left group"
                            >
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Optimistic</p>
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-bold text-gray-700">All 'A's remaining</p>
                                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-emerald-500" />
                                </div>
                            </button>
                            <button
                                onClick={() => setSimCourses(simCourses.map(c => ({ ...c, grade: 'B' })))}
                                className="p-4 rounded-xl border border-gray-100 hover:border-emerald-500 hover:bg-emerald-50 transition-all text-left group"
                            >
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Conservative</p>
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-bold text-gray-700">Maintain 'B' Average</p>
                                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-emerald-500" />
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Prediction Results Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-amber-500" />
                            Risk Analysis
                        </h3>
                        <div className="space-y-4">
                            <div className="flex gap-4">
                                <div className={`w-2 h-12 rounded-full shrink-0 ${Number(predictedCGPA) >= 4.5 ? 'bg-emerald-500' : 'bg-amber-400'}`} />
                                <div>
                                    <p className="text-sm font-bold text-gray-900">Class Standing</p>
                                    <p className="text-xs text-gray-500">
                                        {Number(predictedCGPA) >= 4.5 ? 'You are within First Class range.' : 'You are within Second Class Upper range.'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <button className="w-full mt-8 bg-gray-900 text-white py-3 rounded-xl text-sm font-bold hover:bg-black transition-colors">
                            Save Simulation
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Prediction;
