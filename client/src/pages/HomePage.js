import React from 'react';

const HomePage = () => {
  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white min-h-screen">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">Learning Management System</h1>
        <p className="text-xl mb-8">
          Empower your learning journey with our comprehensive LMS platform
        </p>
        <div className="space-x-4">
          <a
            href="/courses"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100"
          >
            Browse Courses
          </a>
          <a
            href="/register"
            className="inline-block bg-blue-400 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-500"
          >
            Get Started
          </a>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white text-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Platform Features</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'For Students',
                features: ['Browse & enroll in courses', 'Track progress', 'View grades'],
              },
              {
                title: 'For Instructors',
                features: ['Create courses', 'Upload materials', 'Grade assignments'],
              },
              {
                title: 'For Admins',
                features: ['Manage users', 'Approve courses', 'View analytics'],
              },
            ].map((section, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-lg shadow">
                <h3 className="text-xl font-bold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <span className="text-green-600 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Transform Your Learning?</h2>
          <p className="mb-6">
            Join thousands of students and instructors on our platform
          </p>
          <a
            href="/register"
            className="inline-block bg-white text-blue-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-100"
          >
            Sign Up Today
          </a>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
