import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Mail, Lock, Eye, EyeOff, User, Stethoscope, ShieldCheck } from 'lucide-react';
import axios from 'axios'; 
import { useAuth } from '../context/AuthContext';

const BASE_URL = 'http://localhost:5000'; 

const SignupPage = () => {

  const [userType, setUserType] = useState('user');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [specialization, setSpecialization] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');

  const navigate = useNavigate();
  
  const { login } = useAuth();

  const handleSubmit = async (e) => { 
    e.preventDefault();
    if (isLoading) return;

    const requiredFields = [fullName, email, password, confirmPassword];
    if (userType === 'doctor') {
      requiredFields.push(specialization, licenseNumber);
    }
    if (requiredFields.some(field => !field.trim())) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    setIsLoading(true);

    let userData = {
      role: userType,
      fullName,
      email,
      password,
    };

    if (userType === 'doctor') {
      userData = {
        ...userData,
        specialization,
        licenseNumber,
      };
    }
    
    try {
      const endpoint = '/api/users/signup'; 
      const response = await axios.post(`${BASE_URL}${endpoint}`, userData);

      
      login(response.data);
      
      
      const { role } = response.data;
      
      toast.success("Account created successfully! You are now logged in.");

     
      if (role === 'doctor') {
          navigate('/doctor/dashboard');
      } else {
          navigate('/dashboard');
      }

    } catch (err) {
      const errorMessage = err.response 
        ? err.response.data.message || 'Signup failed. Please try a different email.'
        : 'Could not connect to the server.';
        
      toast.error(errorMessage);
      console.error('Signup Error:', err);

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="relative flex flex-col m-6 space-y-8 bg-white shadow-2xl rounded-2xl md:flex-row md:space-y-0">
          
          <div className="flex flex-col justify-center p-8 md:p-14">
            <span className="mb-3 text-4xl font-bold">Create Account</span>
            <span className="font-light text-gray-400 mb-6">
              Get started with our healthcare platform today!
            </span>
            
            <div className="flex space-x-2 border-2 border-gray-200 rounded-lg p-1 mb-6">
              <button
                type="button"
                onClick={() => setUserType('user')}
                className={`flex-1 flex justify-center items-center gap-2 p-2 rounded-md transition-all duration-300 ${userType === 'user' ? 'bg-cyan-500 text-white shadow' : 'bg-transparent text-gray-500 hover:bg-gray-100'}`}
              >
                <User size={20} /> User
              </button>
              <button
                type="button"
                onClick={() => setUserType('doctor')}
                className={`flex-1 flex justify-center items-center gap-2 p-2 rounded-md transition-all duration-300 ${userType === 'doctor' ? 'bg-cyan-500 text-white shadow' : 'bg-transparent text-gray-500 hover:bg-gray-100'}`}
              >
                <Stethoscope size={20} /> Doctor
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <InputField icon={<User size={20} />} id="fullName" value={fullName} onChange={setFullName} placeholder="Full Name" />
              <InputField icon={<Mail size={20} />} id="email" type="email" value={email} onChange={setEmail} placeholder="Email Address" />
              <PasswordField icon={<Lock size={20} />} id="password" value={password} onChange={setPassword} show={showPassword} onToggle={setShowPassword} placeholder="Password" />
              <PasswordField icon={<Lock size={20} />} id="confirmPassword" value={confirmPassword} onChange={setConfirmPassword} show={showConfirmPassword} onToggle={setShowConfirmPassword} placeholder="Confirm Password" />

              {userType === 'doctor' && (
                <>
                  <InputField icon={<Stethoscope size={20} />} id="specialization" value={specialization} onChange={setSpecialization} placeholder="e.g., Cardiology" label="Specialization"/>
                  <InputField icon={<ShieldCheck size={20} />} id="licenseNumber" value={licenseNumber} onChange={setLicenseNumber} placeholder="Medical License Number" label="License Number"/>
                </>
              )}
              
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-cyan-500 text-white p-2 rounded-lg mt-4 flex items-center justify-center hover:bg-cyan-600 transition-all duration-300 disabled:bg-cyan-300 disabled:cursor-not-allowed"
              >
                {isLoading ? ( <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div> ) : ( `Create ${userType === 'user' ? 'User' : 'Doctor'} Account` )}
              </button>
            </form>

            <div className="text-center text-gray-400 mt-6">
              Already have an account?
              <Link to="/login" className="font-bold text-cyan-600 hover:underline ml-1">
                Sign In
              </Link>
            </div>
          </div>
          
          <div className="relative">
            <img src='https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' alt="Signup illustration" className="w-[400px] h-full hidden rounded-r-2xl md:block object-cover" />
            <div className="absolute hidden top-0 left-0 h-full w-full bg-cyan-600/20 rounded-r-2xl md:block"></div>
          </div>
        </div>
      </div>
      <ToastContainer position="bottom-right" autoClose={5000} hideProgressBar={false} />
    </>
  );
};



const InputField = ({ icon, id, type = 'text', value, onChange, placeholder, label }) => (
  <div className="relative">
    {label && <label htmlFor={id} className="text-sm font-semibold text-gray-600">{label}</label>}
    <div className="relative mt-1">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>
      <input
        type={type}
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-2 pl-10 border border-gray-300 rounded-md placeholder:font-light placeholder:text-gray-500"
        placeholder={placeholder}
      />
    </div>
  </div>
);

const PasswordField = ({ icon, id, value, onChange, show, onToggle, placeholder }) => (
  <div className="relative">
    <div className="relative mt-1">
      <span className="absolute left-3 top-1/S-translate-y-1/2 text-gray-400">{icon}</span>
      <input
        type={show ? "text" : "password"}
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-2 pl-10 border border-gray-300 rounded-md placeholder:font-light placeholder:text-gray-500"
        placeholder={placeholder}
      />
      <button
        type="button"
        onClick={() => onToggle(!show)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-cyan-600"
      >
        {show ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </div>
  </div>
);


export default SignupPage;