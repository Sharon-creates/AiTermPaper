import React from 'react';
import {
    Brain,
    ArrowRight,
    Lock,
    User,
    CheckCircle,
    GraduationCap
} from 'lucide-react';

const Login = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
            <div className="max-w-md w-full animate-in fade-in zoom-in duration-500">
                {/* Brand */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-3 bg-white p-3 rounded-2xl shadow-xl mb-4 border border-gray-100/50">
                        <div className="bg-emerald-600 p-2.5 rounded-xl shadow-inner">
                            <Brain className="text-white w-8 h-8" />
                        </div>
                        <span className="text-3xl font-black tracking-tighter bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                            GradPredict
                        </span>
                    </div>
                    <p className="text-gray-500 font-medium">Student Grade Analytics UI</p>
                </div>

                {/* Login Card */}
                <div className="bg-white rounded-[2rem] p-8 lg:p-10 shadow-2xl shadow-emerald-900/10 border border-gray-100 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-[100px] opacity-20 -z-10 group-hover:w-40 group-hover:h-40 transition-all"></div>

                    <h2 className="text-2xl font-black text-gray-900 mb-2">Welcome Back</h2>
                    <p className="text-sm text-gray-400 mb-8 font-medium">Please enter your matriculation details.</p>

                    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); window.location.href = '/'; }}>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-1">Matric Number</label>
                            <div className="relative group/field">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/field:text-emerald-500 transition-colors">
                                    <User className="w-5 h-5" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="ENG/XX/XXXX"
                                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 transition-all font-bold text-gray-700"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-1">Password</label>
                            <div className="relative group/field">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/field:text-emerald-500 transition-colors">
                                    <Lock className="w-5 h-5" />
                                </div>
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 transition-all font-bold text-gray-700"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-xs font-bold px-1">
                            <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 rounded-lg border-gray-200 text-emerald-600 focus:ring-emerald-500" />
                                Remember Me
                            </label>
                            <a href="#" className="text-emerald-600 hover:text-emerald-700">Forgot Password?</a>
                        </div>

                        <button className="w-full bg-emerald-600 text-white rounded-2xl py-4 font-black shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group">
                            Login to Dashboard
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <p className="text-center text-xs font-bold text-gray-400 mt-8">
                        Don't have an account? <a href="#" className="text-emerald-600">Apply for access</a>
                    </p>
                </div>

                {/* Footer info */}
                <div className="mt-8 flex items-center justify-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em]">
                    <span className="flex items-center gap-1.5 border-r border-gray-200 pr-4">
                        <CheckCircle className="w-3 h-3 text-emerald-500" />
                        Secure Session
                    </span>
                    <span className="flex items-center gap-1.5">
                        <GraduationCap className="w-3 h-3 text-emerald-500" />
                        Student Academic Version
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Login;
