import React from 'react';

const StatCard = ({ title, value, change, icon: Icon, color }) => {
    const colorVariants = {
        purple: 'from-purple-500 to-indigo-500',
        blue: 'from-blue-500 to-cyan-500',
        pink: 'from-pink-500 to-rose-500',
        orange: 'from-orange-500 to-amber-500',
    };

    return (
        <div className="glass-card p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${colorVariants[color]} opacity-10 rounded-full blur-2xl -mr-10 -mt-10 transition-opacity group-hover:opacity-20`}></div>

            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
                    <h3 className="text-3xl font-bold text-white tracking-tight">{value}</h3>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-br ${colorVariants[color]} shadow-lg shadow-${color}-500/20`}>
                    <Icon size={22} className="text-white" />
                </div>
            </div>

            <div className="flex items-center gap-2">
                <span className="text-emerald-400 text-sm font-medium flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    +{change}%
                </span>
                <span className="text-gray-500 text-xs">from last month</span>
            </div>
        </div>
    );
};

export default StatCard;
