import React from 'react';
import { Link } from 'react-router-dom';

const AdminPage = () => {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-4">Admin Home</h1>
      <p className="mb-6 text-gray-700">Administrative area. Manage users, review courses, and view system analytics.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/admin/dashboard" className="p-4 bg-white rounded shadow hover:shadow-lg">
          <h2 className="font-semibold">Dashboard</h2>
          <p className="text-sm text-gray-500">System statistics and quick actions.</p>
        </Link>

        <Link to="/admin/users" className="p-4 bg-white rounded shadow hover:shadow-lg">
          <h2 className="font-semibold">Manage Users</h2>
          <p className="text-sm text-gray-500">View and update user roles.</p>
        </Link>

        <Link to="/admin/courses" className="p-4 bg-white rounded shadow hover:shadow-lg">
          <h2 className="font-semibold">Manage Courses</h2>
          <p className="text-sm text-gray-500">Approve or reject course submissions.</p>
        </Link>
      </div>
    </div>
  );
};

export default AdminPage;
