import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Mail, Lock, Eye, EyeOff, LoaderCircle, User, Stethoscope } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const BASE_URL = 'http://localhost:5000';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userType, setUserType] = useState('user');
  const navigate = useNavigate();
  const { login } = useAuth();

  const getGreeting = () => {
    const currentHour = new Date().getHours();
    if (currentHour < 12) return "Good Morning";
    if (currentHour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    if (!email || !password) {
      toast.error("Please fill in both fields.");
      return;
    }

    setIsLoading(true);

    try {
      const endpoint = '/api/users/login';
      const response = await axios.post(`${BASE_URL}${endpoint}`, {
        email,
        password,
      });

      login(response.data);
      const { role, fullName } = response.data;
      toast.success(`Welcome back, ${fullName}!`);

      if (role === 'doctor') {
        navigate('/doctor/dashboard');
      } else {
        navigate('/dashboard');
      }

    } catch (err) {
      const errorMessage = err.response
        ? err.response.data.message || 'Login failed.'
        : 'Could not connect to the server.';
      toast.error(errorMessage);
      console.error('Login Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="relative flex flex-col m-6 space-y-8 bg-white shadow-2xl rounded-2xl md:flex-row md:space-y-0">
          <div className="flex flex-col justify-center p-8 md:p-14">
            <span className="font-bold mb-3 text-4xl ">{getGreeting()}</span>
            <span className="font-light text-gray-400 mb-6">
              Please select your role and enter your details to continue.
            </span>

            <div className="flex justify-around space-x-2 border-2 border-gray-200 rounded-lg p-1 mb-6">
              <button
                type="button"
                onClick={() => setUserType('user')}
                className={`w-[50%] flex justify-center items-center gap-2 p-2 rounded-md transition-all duration-300 ${
                  userType === 'user'
                    ? 'bg-cyan-500 text-white shadow'
                    : 'bg-transparent text-gray-500 hover:bg-gray-100'
                }`}
              >
                <User size={20} />
                User
              </button>
              <button
                type="button"
                onClick={() => setUserType('doctor')}
                className={`w-[50%] flex justify-center items-center gap-2 p-2 rounded-md transition-all duration-300 ${
                  userType === 'doctor'
                    ? 'bg-cyan-500 text-white shadow'
                    : 'bg-transparent text-gray-500 hover:bg-gray-100'
                }`}
              >
                <Stethoscope size={20} />
                Doctor
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="py-4 relative">
                <label htmlFor="email" className="mb-2 text-md font-semibold">
                  {userType === 'user' ? 'User Email' : 'Doctor ID / Email'}
                </label>
                <Mail className="absolute left-3 top-12 text-gray-400" size={20} />
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2 pl-10 border border-gray-300 rounded-md placeholder:font-light placeholder:text-gray-500"
                  placeholder={userType === 'user' ? 'Enter your email' : 'Enter your professional ID'}
                  required
                />
              </div>

              <div className="py-4 relative">
                <label htmlFor="password" className="mb-2 text-md font-semibold">Password</label>
                <Lock className="absolute left-3 top-12 text-gray-400" size={20} />
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-2 pl-10 border border-gray-300 rounded-md placeholder:font-light placeholder:text-gray-500"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-11 text-gray-500 hover:text-cyan-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <div className="flex justify-between w-full py-4">
                <div className="mr-24">
                  <input type="checkbox" name="ch" id="ch" className="mr-2" />
                  <span className="text-md">Remember me</span>
                </div>
                <Link to="/forgot-password" className="font-bold text-md text-cyan-600 hover:underline">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-cyan-500 text-white p-2 rounded-lg mb-6 flex items-center justify-center
                          hover:bg-cyan-600 transition-all duration-300
                          disabled:bg-cyan-300 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <LoaderCircle size={24} className="animate-spin" />
                ) : (
                  `Sign In as ${userType === 'user' ? 'User' : 'Doctor'}`
                )}
              </button>
            </form>

            <div className="text-center text-gray-400">
              Don't have an account?
              <Link to="/signup" className="font-bold text-cyan-600 hover:underline ml-1">
                Sign up for free
              </Link>
            </div>
          </div>

          <div className="relative">
            <img
              src='httpsimg.freepik.com/free-vector/user-verification-unauthorized-access-prevention-log-privacy-protection-cyber-security-account-verification-antivirus-software-development-metaphor-vector-isolated-concept-metaphor-illustration_335657-2804.jpg?w=740'
              alt="Login illustration"
              className="w-[400px] h-full hidden rounded-r-2xl md:block object-cover"
            />
            <div
              className="absolute hidden top-0 left-0 h-full w-full bg-cyan-600/20 rounded-r-2xl md:block"
            ></div>
          </div>
        </div>
      </div>
      <ToastContainer position="bottom-right" autoClose={5000} hideProgressBar={false} />
    </>
  );
};

export default LoginPage;