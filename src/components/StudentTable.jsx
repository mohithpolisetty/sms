import React from 'react';
import { MoreHorizontal, Edit2, Trash2, Mail, Phone, Plus } from 'lucide-react';

const StudentTable = ({ students, onAddClick, onDelete }) => {

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
            case 'Inactive': return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
            case 'Warning': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
            default: return 'bg-gray-500/10 text-gray-400';
        }
    };

    return (
        <div className="glass-card overflow-hidden">
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">Enrolled Students</h3>
                <button
                    onClick={onAddClick}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl transition-all text-sm font-medium shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transform hover:-translate-y-0.5"
                >
                    <Plus size={18} />
                    Add Student
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-white/5 bg-white/5">
                            <th className="p-5 text-sm font-medium text-gray-400 uppercase tracking-wider">Student</th>
                            <th className="p-5 text-sm font-medium text-gray-400 uppercase tracking-wider">Contact</th>
                            <th className="p-5 text-sm font-medium text-gray-400 uppercase tracking-wider">Course</th>
                            <th className="p-5 text-sm font-medium text-gray-400 uppercase tracking-wider">Status</th>
                            <th className="p-5 text-sm font-medium text-gray-400 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {students.map((student) => (
                            <tr key={student.id} className="hover:bg-white/5 transition-colors group">
                                <td className="p-5">
                                    <div className="flex items-center gap-3">
                                        <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full border-2 border-white/10" />
                                        <div>
                                            <h4 className="font-semibold text-white">{student.name}</h4>
                                            <span className="text-xs text-gray-500">ID: #{2023000 + student.id}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-5">
                                    <div className="flex flex-col gap-1">
                                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                                            <Mail size={14} /> {student.email}
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                                            <Phone size={14} /> {student.phone}
                                        </div>
                                    </div>
                                </td>
                                <td className="p-5">
                                    <span className="text-white text-sm bg-white/5 px-3 py-1 rounded-lg border border-white/5">
                                        {student.course}
                                    </span>
                                </td>
                                <td className="p-5">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(student.status)}`}>
                                        {student.status}
                                    </span>
                                </td>
                                <td className="p-5 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => onDelete(student.id)}
                                            className="p-2 hover:bg-white/10 rounded-lg text-red-400 hover:text-red-300 transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                        <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                                            <MoreHorizontal size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentTable;
