import React from 'react';
import { Link } from 'react-router-dom';

const StudentPage = () => {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-4">Student Home</h1>
      <p className="mb-6 text-gray-700">Welcome to your student area. From here you can access your enrolled courses, track progress, and view grades.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/student/courses" className="p-4 bg-white rounded shadow hover:shadow-lg">
          <h2 className="font-semibold">My Courses</h2>
          <p className="text-sm text-gray-500">Continue learning where you left off.</p>
        </Link>

        <Link to="/courses" className="p-4 bg-white rounded shadow hover:shadow-lg">
          <h2 className="font-semibold">Browse Courses</h2>
          <p className="text-sm text-gray-500">Find new courses to enroll in.</p>
        </Link>

        <Link to="/" className="p-4 bg-white rounded shadow hover:shadow-lg">
          <h2 className="font-semibold">Account</h2>
          <p className="text-sm text-gray-500">Manage your profile and settings.</p>
        </Link>
      </div>
    </div>
  );
};

export default StudentPage;
