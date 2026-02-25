import React, { useEffect, useState } from 'react';
import { courses as courseAPI, assignments as assignmentsAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';

const Sidebar = () => (
  <aside className="w-64 bg-white shadow p-4">
    <h3 className="font-bold mb-4">Instructor</h3>
    <nav className="space-y-2">
      <a href="#my-courses" className="block text-blue-600">My Courses</a>
      <a href="#students" className="block text-blue-600">Students</a>
      <a href="#assignments" className="block text-blue-600">Assignments</a>
      <a href="#grading" className="block text-blue-600">Grading</a>
    </nav>
  </aside>
);

const TeacherDashboard = () => {
  const { user } = useAuth();
  const [myCourses, setMyCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await courseAPI.getInstructorCourses();
        setMyCourses(res.data || []);
      } catch (err) {
        setMyCourses([
          { _id: 'c1', title: 'Introduction to Web Development', students: 12 },
          { _id: 'c2', title: 'Advanced CSS', students: 8 },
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
        <h1 className="text-2xl font-bold mb-4">Instructor Dashboard — {user?.name || 'Instructor'}</h1>

        <section id="my-courses" className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-xl font-semibold">My Courses</h2>
            <button className="bg-blue-600 text-white px-3 py-1 rounded">Create Course</button>
          </div>

          {loading ? (
            <p>Loading courses...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myCourses.map((c) => (
                <div key={c._id} className="bg-white p-4 rounded shadow">
                  <div className="flex justify-between">
                    <h3 className="font-semibold">{c.title}</h3>
                    <span className="text-sm text-gray-500">{c.students || 0} students</span>
                  </div>
                  <div className="mt-3 space-x-2">
                    <button className="px-3 py-1 bg-green-500 text-white rounded">Manage</button>
                    <button className="px-3 py-1 bg-yellow-400 text-white rounded">Assignments</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section id="assignments" className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Create Assignment</h2>
          <p className="text-sm text-gray-600">Quick create an assignment for your course.</p>
          <div className="mt-4 bg-white p-4 rounded shadow">
            <form onSubmit={(e) => { e.preventDefault(); alert('Assignment created (mock)'); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input placeholder="Title" className="border p-2 rounded" />
                <input placeholder="Due date" className="border p-2 rounded" />
              </div>
              <textarea placeholder="Instructions" className="border p-2 rounded w-full mt-3" rows="4" />
              <div className="mt-3">
                <button className="bg-blue-600 text-white px-4 py-2 rounded">Create</button>
              </div>
            </form>
          </div>
        </section>

        <section id="grading" className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Recent Submissions</h2>
          <div className="space-y-3">
            <div className="bg-white p-3 rounded shadow flex justify-between items-center">
              <div>
                <div className="font-semibold">HTML Assignment</div>
                <div className="text-sm text-gray-500">Alice Student — Submitted 1 day ago</div>
              </div>
              <div>
                <button className="bg-green-600 text-white px-3 py-1 rounded">Grade</button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default TeacherDashboard;
