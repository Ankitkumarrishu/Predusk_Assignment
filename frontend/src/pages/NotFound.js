import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search, User, Code, Award } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* 404 Icon */}
        <div className="mb-8">
          <div className="text-9xl font-bold text-gray-300 mb-4">404</div>
          <div className="text-2xl font-semibold text-gray-700 mb-2">Page Not Found</div>
          <div className="text-gray-500">The page you're looking for doesn't exist.</div>
        </div>

        {/* Quick Navigation */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-700 mb-4">Quick Navigation</h3>
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/"
              className="flex items-center justify-center p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200 hover:border-blue-300"
            >
              <Home className="w-5 h-5 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Home</span>
            </Link>
            <Link
              to="/profile"
              className="flex items-center justify-center p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200 hover:border-blue-300"
            >
              <User className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Profile</span>
            </Link>
            <Link
              to="/projects"
              className="flex items-center justify-center p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200 hover:border-blue-300"
            >
              <Code className="w-5 h-5 text-purple-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Projects</span>
            </Link>
            <Link
              to="/skills"
              className="flex items-center justify-center p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200 hover:border-blue-300"
            >
              <Award className="w-5 h-5 text-orange-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Skills</span>
            </Link>
          </div>
        </div>

        {/* Back to Home Button */}
        <Link
          to="/"
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md"
        >
          <Home className="w-5 h-5 mr-2" />
          Back to Home
        </Link>

        {/* Help Text */}
        <div className="mt-8 text-sm text-gray-500">
          <p>If you believe this is an error, please check the URL or</p>
          <p>use the navigation menu above to find what you're looking for.</p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
