import React from 'react';
import { Bell, Search, User } from 'lucide-react';

const Header = ({ searchQuery, onSearch }) => {
    return (
        <header className="flex items-center justify-between p-6 mb-8">
            <div className="flex flex-col">
                <h2 className="text-2xl font-bold text-white">Dashboard Overview</h2>
                <p className="text-gray-400 text-sm">Welcome back, Administrator</p>
            </div>

            <div className="flex items-center gap-6">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={18} className="text-gray-400 group-focus-within:text-violet-400 transition-colors" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search students..."
                        value={searchQuery}
                        onChange={(e) => onSearch(e.target.value)}
                        className="pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white w-64 placeholder-gray-500 transition-all"
                    />
                </div>

                <button className="relative p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
                    <Bell size={20} className="text-gray-300" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                </button>

                <div className="flex items-center gap-3 pl-6 border-l border-white/10">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-medium text-white">Alex Morgan</p>
                        <p className="text-xs text-gray-400">Admin</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-[2px]">
                        <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
                            <User size={20} className="text-white" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
