import React, { useState, useEffect } from 'react';
import {
    Upload as UploadIcon,
    Plus,
    Trash2,
    Save,
    ChevronDown,
    Info,
    CheckCircle,
    FileText
} from 'lucide-react';
import { useGrades } from '../context/GradeContext';

const Upload = () => {
    const { semesters, updateSemester, addSemester, calculateGPA } = useGrades();
    const [level, setLevel] = useState('200');
    const [semester, setSemester] = useState('1');

    const currentSemesterId = `${level}_${semester}`;
    const currentSemester = semesters.find(s => s.id === currentSemesterId) || { id: currentSemesterId, courses: [] };

    const [localCourses, setLocalCourses] = useState(currentSemester.courses);

    useEffect(() => {
        setLocalCourses(currentSemester.courses);
    }, [currentSemesterId, semesters]);

    const addCourse = () => {
        const newId = localCourses.length > 0 ? Math.max(...localCourses.map(c => c.id)) + 1 : 1;
        setLocalCourses([...localCourses, { id: newId, code: '', title: '', units: 1, grade: 'A' }]);
    };

    const removeCourse = (id) => {
        setLocalCourses(localCourses.filter(c => c.id !== id));
    };

    const saveResults = () => {
        if (!semesters.find(s => s.id === currentSemesterId)) {
            addSemester(currentSemesterId, `${level}L Semester ${semester}`);
        }
        updateSemester(currentSemesterId, localCourses);
        alert('Results saved successfully!');
    };

    const updateCourse = (id, field, value) => {
        setLocalCourses(prev => prev.map(c =>
            c.id === id ? { ...c, [field]: value } : c
        ));
    };

    const levels = ['200', '300', '400', '500'];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Upload Academic Results</h1>
                    <p className="text-gray-500">Enter your official grades to power the ML prediction model.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <select
                            value={level}
                            onChange={(e) => setLevel(e.target.value)}
                            className="appearance-none bg-white border border-gray-200 pl-4 pr-10 py-2 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                        >
                            {levels.map(l => <option key={l} value={l}>{l} Level</option>)}
                        </select>
                        <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    <button
                        onClick={saveResults}
                        className="bg-emerald-600 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-emerald-700 transition-all shadow-lg flex items-center gap-2"
                    >
                        <Save className="w-4 h-4" />
                        Save Results
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Main Table */}
                <div className="lg:col-span-3">
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-white">
                            <div className="flex gap-2">
                                {['1', '2'].map(s => (
                                    <button
                                        key={s}
                                        onClick={() => setSemester(s)}
                                        className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${semester === s ? 'bg-emerald-600 text-white shadow-md' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                                            }`}
                                    >
                                        Semester {s}
                                    </button>
                                ))}
                            </div>
                            <button
                                onClick={addCourse}
                                className="text-emerald-600 hover:bg-emerald-50 px-3 py-1.5 rounded-lg flex items-center gap-2 text-sm font-bold transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                                Add Course
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50/50 text-gray-400 text-[10px] uppercase tracking-widest font-bold">
                                    <tr>
                                        <th className="px-6 py-4">Course Code</th>
                                        <th className="px-6 py-4">Course Title</th>
                                        <th className="px-6 py-4 text-center w-24">Units</th>
                                        <th className="px-6 py-4 text-center w-24">Grade</th>
                                        <th className="px-6 py-4 text-right w-16"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {localCourses.map((course) => (
                                        <tr key={course.id} className="hover:bg-gray-50/30 transition-colors">
                                            <td className="px-6 py-3">
                                                <input
                                                    type="text"
                                                    placeholder="e.g. MTH201"
                                                    value={course.code}
                                                    onChange={(e) => updateCourse(course.id, 'code', e.target.value)}
                                                    className="w-full bg-transparent border-none p-1 text-sm font-bold text-gray-900 focus:ring-1 focus:ring-emerald-500 rounded outline-none"
                                                />
                                            </td>
                                            <td className="px-6 py-3">
                                                <input
                                                    type="text"
                                                    placeholder="Course Title"
                                                    value={course.title}
                                                    onChange={(e) => updateCourse(course.id, 'title', e.target.value)}
                                                    className="w-full bg-transparent border-none p-1 text-sm text-gray-600 focus:ring-1 focus:ring-emerald-500 rounded outline-none"
                                                />
                                            </td>
                                            <td className="px-6 py-3">
                                                <div className="flex justify-center">
                                                    <input
                                                        type="number"
                                                        min="1" max="6"
                                                        value={course.units}
                                                        onChange={(e) => updateCourse(course.id, 'units', parseInt(e.target.value))}
                                                        className="w-12 text-center bg-gray-50 border border-gray-100 rounded-lg py-1 text-sm font-bold outline-none focus:border-emerald-500"
                                                    />
                                                </div>
                                            </td>
                                            <td className="px-6 py-3">
                                                <div className="flex justify-center">
                                                    <select
                                                        value={course.grade}
                                                        onChange={(e) => updateCourse(course.id, 'grade', e.target.value)}
                                                        className="bg-gray-50 border border-gray-100 rounded-lg py-1 px-2 text-sm font-bold outline-none focus:border-emerald-500 appearance-none cursor-pointer"
                                                    >
                                                        {['A', 'B', 'C', 'D', 'E', 'F'].map(g => (
                                                            <option key={g} value={g}>{g}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </td>
                                            <td className="px-6 py-3 text-right">
                                                <button
                                                    onClick={() => removeCourse(course.id)}
                                                    className="text-gray-300 hover:text-red-500 transition-colors p-1"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {localCourses.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-12 text-center">
                                                <div className="flex flex-col items-center gap-2 text-gray-400">
                                                    <FileText className="w-10 h-10 opacity-20" />
                                                    <p className="text-sm font-medium italic">No courses added yet for this semester.</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Info Sidebar */}
                <div className="space-y-6">
                    <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
                        <h3 className="font-bold text-emerald-900 mb-4 flex items-center gap-2 text-sm">
                            <Info className="w-4 h-4" />
                            Upload Guidelines
                        </h3>
                        <ul className="space-y-3 text-xs text-emerald-800 font-medium">
                            <li className="flex gap-2">
                                <CheckCircle className="w-3 h-3 shrink-0" />
                                Double check course units before saving.
                            </li>
                            <li className="flex gap-2">
                                <CheckCircle className="w-3 h-3 shrink-0" />
                                Ensure grades match your official portal.
                            </li>
                            <li className="flex gap-2">
                                <CheckCircle className="w-3 h-3 shrink-0" />
                                Units and titles can be edited anytime.
                            </li>
                        </ul>
                    </div>

                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Calculated GPA</span>
                            <div className="bg-emerald-500 p-1.5 rounded-lg">
                                <UploadIcon className="w-4 h-4 text-white" />
                            </div>
                        </div>
                        <p className="text-3xl font-extrabold text-gray-900 mb-1">{calculateGPA(localCourses)}</p>
                        <p className="text-xs text-gray-500 mb-6">Based on currently entered courses.</p>
                        <button className="w-full bg-gray-900 text-white py-3 rounded-xl text-sm font-bold hover:bg-black transition-all">
                            Update Portal Sync
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Upload;
