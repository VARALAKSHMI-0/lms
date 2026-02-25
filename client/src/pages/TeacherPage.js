import React from 'react';
import { Link } from 'react-router-dom';

const TeacherPage = () => {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-4">Teacher Home</h1>
      <p className="mb-6 text-gray-700">Welcome to the instructor area. Create and manage courses, review student submissions, and monitor progress.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/instructor/dashboard" className="p-4 bg-white rounded shadow hover:shadow-lg">
          <h2 className="font-semibold">Instructor Dashboard</h2>
          <p className="text-sm text-gray-500">Create and manage your courses.</p>
        </Link>

        <Link to="/assignments" className="p-4 bg-white rounded shadow hover:shadow-lg">
          <h2 className="font-semibold">Assignments</h2>
          <p className="text-sm text-gray-500">Create and grade assignments.</p>
        </Link>

        <Link to="/" className="p-4 bg-white rounded shadow hover:shadow-lg">
          <h2 className="font-semibold">Profile</h2>
          <p className="text-sm text-gray-500">Manage your instructor profile.</p>
        </Link>
      </div>
    </div>
  );
};

export default TeacherPage;
