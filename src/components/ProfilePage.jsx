import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { LoaderCircle } from 'lucide-react';

const BASE_URL = 'http://localhost:5000';

const ProfilePage = () => {
  const { user, token, login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    specialization: user?.specialization || '',
    licenseNumber: user?.licenseNumber || '',
  });

  const { fullName, email, specialization, licenseNumber } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      };
      
      const { data } = await axios.put(`${BASE_URL}/api/users/profile`, formData, config);

      login(data);

      toast.success('Profile Updated!');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update profile';
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex-1 p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
        <p className="text-gray-500">View and update your personal details.</p>
      </header>

      <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="fullName" className="font-semibold text-gray-700">Full Name</label>
            <input
              type="text"
              name="fullName"
              id="fullName"
              value={fullName}
              onChange={onChange}
              className="border border-gray-300 rounded-md p-2 mt-1 focus:outline-none focus:ring-1 focus:ring-cyan-400"
            />
          </div>
          
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-semibold text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={email}
              onChange={onChange}
              className="border border-gray-300 rounded-md p-2 mt-1 focus:outline-none focus:ring-1 focus:ring-cyan-400"
            />
          </div>

          {user?.role === 'doctor' && (
            <>
              <div className="flex flex-col gap-2">
                <label htmlFor="specialization" className="font-semibold text-gray-700">Specialization</label>
                <input
                  type="text"
                  name="specialization"
                  id="specialization"
                  value={specialization}
                  onChange={onChange}
                  className="border border-gray-300 rounded-md p-2 mt-1 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="licenseNumber" className="font-semibold text-gray-700">License Number</label>
                <input
                  type="text"
                  name="licenseNumber"
                  id="licenseNumber"
                  value={licenseNumber}
                  onChange={onChange}
                  className="border border-gray-300 rounded-md p-2 mt-1 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-cyan-500 text-white p-2 rounded-lg mt-4 flex items-center justify-center hover:bg-cyan-600 transition-all duration-300 disabled:bg-cyan-300"
          >
            {isLoading ? <LoaderCircle className="animate-spin" /> : 'Save Changes'}
          </button>
        </form>
      </div>
    </main>
  );
};

export default ProfilePage;