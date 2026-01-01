import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatCard from './components/StatCard';
import StudentTable from './components/StudentTable';
import AddStudentModal from './components/AddStudentModal';
import { Users, GraduationCap, BookOpen, UserCheck } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [students, setStudents] = useState([
    { id: 1, name: 'Emma Wilson', role: 'Student', email: 'emma.w@edu.com', phone: '+1 234 567 890', course: 'Computer Science', status: 'Active', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
    { id: 2, name: 'James Rodriguez', role: 'Student', email: 'james.r@edu.com', phone: '+1 234 567 891', course: 'Physics', status: 'Inactive', avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
    { id: 3, name: 'Sophia Chen', role: 'Student', email: 'sophia.c@edu.com', phone: '+1 234 567 892', course: 'Mathematics', status: 'Active', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
    { id: 4, name: 'Michael Brown', role: 'Student', email: 'michael.b@edu.com', phone: '+1 234 567 893', course: 'Engineering', status: 'Warning', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  ]);

  const handleAddStudent = (newStudent) => {
    const student = {
      ...newStudent,
      id: students.length + 1,
      role: 'Student',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(newStudent.name)}&background=random`,
      phone: '+1 234 567 899' // Placeholder phone
    };
    setStudents([...students, student]);
    setIsModalOpen(false);
  };

  const handleDeleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen font-sans selection:bg-violet-500/30">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 overflow-x-hidden overflow-y-auto">
        <Header searchQuery={searchQuery} onSearch={setSearchQuery} />

        <div className="p-6 pt-0 space-y-8">
          {activeTab === 'dashboard' && (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  title="Total Students"
                  value="2,543"
                  change="12.5"
                  icon={Users}
                  color="purple"
                />
                <StatCard
                  title="Total Teachers"
                  value="142"
                  change="4.2"
                  icon={GraduationCap}
                  color="blue"
                />
                <StatCard
                  title="Courses"
                  value="38"
                  change="8.1"
                  icon={BookOpen}
                  color="pink"
                />
                <StatCard
                  title="Attendance"
                  value="95%"
                  change="-2.4"
                  icon={UserCheck}
                  color="orange"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-3">
                  <StudentTable
                    students={filteredStudents}
                    onAddClick={() => setIsModalOpen(true)}
                    onDelete={handleDeleteStudent}
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === 'students' && (
            <div className="grid grid-cols-1 gap-6">
              <StudentTable
                students={filteredStudents}
                onAddClick={() => setIsModalOpen(true)}
                onDelete={handleDeleteStudent}
              />
            </div>
          )}

          {['courses', 'exams', 'settings'].includes(activeTab) && (
            <div className="glass-card p-12 flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]">
              <div className="p-4 rounded-full bg-white/5">
                <BookOpen size={48} className="text-violet-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Coming Soon</h3>
              <p className="text-gray-400 max-w-md">
                This module is currently under development. Check back later for updates!
              </p>
            </div>
          )}
        </div>
      </main>

      <AddStudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddStudent}
      />
    </div>
  );
}

export default App;
