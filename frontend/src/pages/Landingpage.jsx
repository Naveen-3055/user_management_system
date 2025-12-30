import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-purple-600">
            Purple Merit
          </h1>

          <div className="space-x-4">
            <Link
              to="/login"
              className="text-gray-700 hover:text-purple-600"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
            >
              Sign Up
            </Link>
            <Link
              to="/Admin"
              className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
            >
              Admin
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center">
        <div className="text-center px-6 max-w-2xl">
          <h2 className="text-4xl font-bold mb-4">
            Simple & Secure User Management
          </h2>

          <p className="text-gray-600 mb-8">
            A clean role-based authentication system to manage users,
            profiles, and admin access efficiently.
          </p>

          <div className="flex justify-center gap-4">
            <Link
              to="/signup"
              className="bg-purple-600 text-white px-6 py-3 rounded-md font-medium hover:bg-purple-700"
            >
              Get Started
            </Link>

            <Link
              to="/login"
              className="border border-purple-600 text-purple-600 px-6 py-3 rounded-md hover:bg-purple-50"
            >
              Sign In
            </Link>
          </div>
        </div>
      </main>

    </div>
  );
};

export default LandingPage;
