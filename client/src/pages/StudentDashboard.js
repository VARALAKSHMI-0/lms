import React, { useEffect, useState } from 'react';
import { student as studentAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';

const Sidebar = () => (
  <aside className="w-64 bg-white shadow p-4">
    <h3 className="font-bold mb-4">Student</h3>
    <nav className="space-y-2">
      <a href="#courses" className="block text-blue-600">Enrolled Courses</a>
      <a href="#assignments" className="block text-blue-600">Assignments</a>
      <a href="#progress" className="block text-blue-600">Progress</a>
      <a href="#grades" className="block text-blue-600">Grades</a>
    </nav>
  </aside>
);

const StudentDashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await studentAPI.getEnrolledCourses();
        setCourses(res.data || []);
      } catch (err) {
        // fallback: show example data
        setCourses([
          { _id: '1', title: 'Introduction to Web Development', progress: 45 },
          { _id: '2', title: 'React Fundamentals', progress: 20 },
        ]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-4">Welcome, {user?.name || 'Student'}</h1>

        <section id="courses" className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Enrolled Courses</h2>
          {loading ? (
            <p>Loading courses...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courses.map((c) => (
                <div key={c._id} className="bg-white p-4 rounded shadow">
                  <h3 className="font-semibold">{c.title}</h3>
                  <div className="mt-2">
                    <div className="h-2 bg-gray-200 rounded">
                      <div className="h-2 bg-green-500 rounded" style={{ width: `${c.progress || 0}%` }} />
                    </div>
                    <p className="text-sm mt-1">Progress: {c.progress || 0}%</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section id="assignments" className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Assignments</h2>
          <p className="text-sm text-gray-600">View and submit assignments from your courses.</p>
          {/* Placeholder list - can be replaced by API call */}
          <ul className="mt-4 space-y-2">
            <li className="bg-white p-3 rounded shadow">HTML Assignment — Due in 3 days — <span className="text-green-600">Not Submitted</span></li>
            <li className="bg-white p-3 rounded shadow">CSS Project — Due in 8 days — <span className="text-yellow-600">In Progress</span></li>
          </ul>
        </section>

        <section id="grades" className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Grades</h2>
          <p className="text-sm text-gray-600">Recent graded work.</p>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded shadow">HTML Assignment — <strong>92/100</strong></div>
            <div className="bg-white p-4 rounded shadow">Quiz 1 — <strong>88/100</strong></div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default StudentDashboard;
