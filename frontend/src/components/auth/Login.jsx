// frontend/src/components/auth/Login.jsx
import React, { useState } from 'react';
import { Eye, EyeOff, LogIn, GraduationCap, Briefcase, Gem, Shield, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate here
import toast, { Toaster } from 'react-hot-toast';
import { loginUser } from '../../services/auth'; // Corrected import to use loginUser

const Login = () => {
  const navigate = useNavigate(); // Correct: Call useNavigate inside the component

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'student',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRoleSelect = (role) => {
    setFormData({
      ...formData,
      role,
    });
    setShowLoginForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await loginUser(formData);
      toast.success(response.message);
      
      navigate('/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
      toast.error(error.message || 'Login failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const roleIcons = {
    student: <GraduationCap className="h-5 w-5" />,
    staff: <Briefcase className="h-5 w-5" />,
    hod: <Gem className="h-5 w-5" />,
    admin: <Shield className="h-5 w-5" />,
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-200 to-pink-200 text-gray-800 p-4">
      {/* Geometric Animated Background */}
      <div className="absolute inset-0 overflow-hidden z-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full filter blur-md animate-float-square`}
            style={{
              width: `${Math.random() * 8 + 2}rem`,
              height: `${Math.random() * 8 + 2}rem`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 20 + 10}s`,
              animationDelay: `${Math.random() * 5}s`,
              backgroundColor: ['#1e40af', '#4f46e5', '#3b82f6'][Math.floor(Math.random() * 3)],
              opacity: `${Math.random() * 0.2 + 0.1}`,
            }}
          ></div>
        ))}
      </div>

      {/* Main Card Container */}
      <div className="relative z-10 w-full max-w-md mx-auto p-8 rounded-3xl shadow-2xl backdrop-filter backdrop-blur-lg bg-white bg-opacity-80 border border-gray-200 transform animate-fade-in">

        {/* Header Section */}
        <div className="text-center mb-6">
          <div className="mx-auto h-16 w-16 text-blue-600 rounded-full flex items-center justify-center mb-4 transform animate-scale-in">
            <LogIn className="h-10 w-10 text-blue-600" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900">
            Welcome Back!
          </h2>
          <p className="text-sm text-center mt-1 font-light text-gray-600">
            Streamline your presence. Secure your future.
          </p>
        </div>

        {/* Conditional Rendering based on showLoginForm state */}
        {!showLoginForm ? (
          // Role Selection View
          <>
            <p className="text-sm font-semibold text-gray-800 mb-4 md:text-left">Select your role:</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {['student', 'staff', 'hod', 'admin'].map((role, index) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleRoleSelect(role)}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-300 ease-in-out transform hover:scale-105 animate-fade-in-up
                  ${formData.role === role ? 
                      'bg-blue-600 text-white border-blue-600 shadow-lg' :
                      'bg-white text-gray-800 border-gray-300 hover:bg-gray-100'
                  }`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="mb-1">{roleIcons[role]}</div>
                  <span className="text-xs font-medium">{role.charAt(0).toUpperCase() + role.slice(1)}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          // Login Form View
          <form className="space-y-6" onSubmit={handleSubmit}>
            <button
              type="button"
              onClick={() => setShowLoginForm(false)}
              className="flex items-center text-blue-600 hover:text-blue-500 mb-4 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to roles
            </button>
            
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="block w-full px-4 py-3 border border-gray-300 rounded-lg placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="relative">
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                className="block w-full px-4 py-3 border border-gray-300 rounded-lg placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            
            <div className="flex justify-end text-sm">
                <Link to="/forgot-password" className="text-blue-600 hover:text-blue-500 transition-colors">
                  Forgot Password?
                </Link>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : null}
                {isLoading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
          </form>
        )}
      </div>
      <Toaster position="top-center" />
    </div>
  );
};

export default Login;