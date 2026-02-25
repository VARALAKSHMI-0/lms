import React, { useEffect, useState } from 'react';
import { student as studentAPI } from '../services/api';
import { toast } from 'react-toastify';
import { FiBook, FiCheckCircle, FiClock } from 'react-icons/fi';

const StudentCoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEnrolledCourses();
  }, []);

  const fetchEnrolledCourses = async () => {
    try {
      const response = await studentAPI.getEnrolledCourses();
      setCourses(response.data);
    } catch (error) {
      toast.error('Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading your courses...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Courses</h1>

      {courses.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <FiBook size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 mb-4">No courses enrolled yet</p>
          <a href="/courses" className="text-blue-600 hover:underline">
            Browse courses
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <img
                src={course.thumbnail || 'https://via.placeholder.com/300x200'}
                alt={course.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold mb-2">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Instructor: {course.instructor?.name}
                </p>
                <div className="mb-4 space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <FiClock size={16} className="mr-2" />
                    {course.duration}
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: '45%' }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-600">45% Complete</span>
                </div>
                <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                  Continue Learning
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentCoursesPage;
