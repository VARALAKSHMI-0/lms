import React, { useEffect, useState } from 'react';
import { admin as adminAPI } from '../services/api';
import { toast } from 'react-toastify';
import { FiUsers, FiTrendingUp, FiBook } from 'react-icons/fi';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await adminAPI.getDashboardStats();
      setStats(response.data);
    } catch (error) {
      toast.error('Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading dashboard...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Users Card */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Users</p>
              <p className="text-3xl font-bold">{stats?.totalUsers || 0}</p>
            </div>
            <FiUsers size={40} className="text-blue-600" />
          </div>
        </div>

        {/* Active Users Card */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Active Users</p>
              <p className="text-3xl font-bold">{stats?.activeUsers || 0}</p>
            </div>
            <FiTrendingUp size={40} className="text-green-600" />
          </div>
        </div>

        {/* Users by Role */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <p className="text-gray-600 text-sm mb-4">Users by Role</p>
          <div className="space-y-2">
            {stats?.usersByRole && Object.entries(stats.usersByRole).map(([role, count]) => (
              <p key={role} className="text-sm">
                {role}: <span className="font-bold">{count}</span>
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Manage Users
          </button>
          <button className="bg-green-600 text-white py-2 rounded hover:bg-green-700">
            Review Courses
          </button>
          <button className="bg-purple-600 text-white py-2 rounded hover:bg-purple-700">
            View Reports
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
