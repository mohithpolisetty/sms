import React from 'react';
import { Home, Users, BookOpen, Settings, LogOut, GraduationCap } from 'lucide-react';

const Sidebar = ({ activeTab, onTabChange }) => {
    const menuItems = [
        { id: 'dashboard', icon: Home, label: 'Dashboard' },
        { id: 'students', icon: Users, label: 'Students' },
        { id: 'courses', icon: BookOpen, label: 'Courses' },
        { id: 'exams', icon: GraduationCap, label: 'Exams' },
        { id: 'settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <div className="h-screen w-64 glass border-r border-white/10 flex flex-col p-4 text-white">
            <div className="flex items-center gap-3 px-2 mb-10">
                <div className="p-2 bg-gradient-to-tr from-pink-500 to-violet-500 rounded-lg">
                    <GraduationCap size={24} />
                </div>
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                    EduAdmin
                </h1>
            </div>

            <nav className="flex-1 space-y-2">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onTabChange(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${activeTab === item.id
                            ? 'bg-gradient-to-r from-violet-600 to-indigo-600 shadow-lg shadow-indigo-500/30'
                            : 'hover:bg-white/10'
                            }`}
                    >
                        <item.icon
                            size={20}
                            className={`${activeTab === item.id ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}
                        />
                        <span className={`${activeTab === item.id ? 'font-medium' : 'text-gray-400 group-hover:text-white'}`}>
                            {item.label}
                        </span>
                    </button>
                ))}
            </nav>

            <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 text-red-400 hover:text-red-300 transition-colors mt-auto">
                <LogOut size={20} />
                <span>Logout</span>
            </button>
        </div>
    );
};

export default Sidebar;
