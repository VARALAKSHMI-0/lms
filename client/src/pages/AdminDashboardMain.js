import React, { useEffect, useState } from 'react';
import { admin as adminAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';

const Sidebar = () => (
  <aside className="w-64 bg-white shadow p-4">
    <h3 className="font-bold mb-4">Admin</h3>
    <nav className="space-y-2">
      <a href="#dashboard" className="block text-blue-600">Dashboard</a>
      <a href="#users" className="block text-blue-600">Users</a>
      <a href="#courses" className="block text-blue-600">Courses</a>
      <a href="#settings" className="block text-blue-600">Settings</a>
    </nav>
  </aside>
);

const AdminDashboardMain = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await adminAPI.getDashboardStats();
        setStats(res.data || null);
      } catch (err) {
        setStats({ totalUsers: 42, totalCourses: 8, activeUsers: 12 });
      }

      try {
        const res2 = await adminAPI.getUsers();
        setUsers(res2.data || []);
      } catch (err) {
        setUsers([
          { _id: 'u1', name: 'Admin User', email: 'admin@lms.com', role: 'Admin' },
          { _id: 'u2', name: 'John Instructor', email: 'instructor@lms.com', role: 'Instructor' },
        ]);
      }
    };

    load();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-4">Admin Dashboard — {user?.name || 'Admin'}</h1>

        <section id="dashboard" className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Platform Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded shadow">Total Users: <strong>{stats?.totalUsers ?? '—'}</strong></div>
            <div className="bg-white p-4 rounded shadow">Active Users: <strong>{stats?.activeUsers ?? '—'}</strong></div>
            <div className="bg-white p-4 rounded shadow">Total Courses: <strong>{stats?.totalCourses ?? '—'}</strong></div>
          </div>
        </section>

        <section id="users" className="mb-8">
          <h2 className="text-xl font-semibold mb-3">User Management</h2>
          <div className="bg-white p-4 rounded shadow">
            <table className="w-full text-left">
              <thead>
                <tr>
                  <th className="pb-2">Name</th>
                  <th className="pb-2">Email</th>
                  <th className="pb-2">Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="border-t">
                    <td className="py-2">{u.name}</td>
                    <td className="py-2">{u.email}</td>
                    <td className="py-2">{u.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboardMain;
