import React from 'react';
import { Home, Upload, BarChart3, Target, AlertCircle, FileText, LogOut, Brain } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const navItems = [
    { icon: Home, label: 'Dashboard', path: '/' },
    { icon: Upload, label: 'Upload Results', path: '/upload' },
    { icon: BarChart3, label: 'ML Analysis', path: '/analysis' },
    { icon: Target, label: 'Prediction', path: '/prediction' },
    { icon: AlertCircle, label: 'Risk Detection', path: '/risk' },
    { icon: FileText, label: 'Reports', path: '/reports' },
];

export default function Sidebar() {
    const location = useLocation();

    return (
        <div className="w-64 bg-white border-r border-gray-100 flex flex-col h-screen fixed left-0 top-0 z-50">
            <div className="p-6 flex items-center gap-3">
                <div className="bg-emerald-600 p-2 rounded-lg">
                    <Brain className="text-white w-6 h-6" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    GradPredict
                </span>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                                isActive
                                    ? "bg-emerald-50 text-emerald-600 font-medium"
                                    : "text-gray-500 hover:bg-gray-50 hover:text-emerald-600"
                            )}
                        >
                            <item.icon className={cn(
                                "w-5 h-5 transition-colors",
                                isActive ? "text-emerald-600" : "text-gray-400 group-hover:text-emerald-600"
                            )} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-gray-100 mt-auto">
                <div className="flex items-center gap-3 px-4 py-4 mb-2 bg-gray-50 rounded-2xl border border-gray-100/50">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold text-xs ring-4 ring-emerald-500/10">
                        JD
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-900 truncate">John Doe</p>
                        <p className="text-[10px] font-medium text-gray-500 truncate">ENG/20/0123</p>
                    </div>
                </div>
                <button
                    onClick={() => window.location.href = '/login'}
                    className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200 font-bold text-sm group"
                >
                    <LogOut className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Logout
                </button>
            </div>
        </div>
    );
}
