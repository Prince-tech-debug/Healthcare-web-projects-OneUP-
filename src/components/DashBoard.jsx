import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext'; 
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { 
  Calendar, 
  Bell, 
  Search,
  Users,
  Stethoscope,
  LoaderCircle
} from 'lucide-react';

const BASE_URL = 'http://localhost:5000';

const StatCard = ({ icon, title, value, detail }) => (
  <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
    <div className="bg-cyan-100 p-4 rounded-full">
      {icon}
    </div>
    <div className="ml-4">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
      <p className="text-xs text-gray-400">{detail}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const { user, token } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const userName = user?.fullName || 'User'; 
  
  const getGreeting = () => {
    const currentHour = new Date().getHours();
    if (currentHour < 12) return "Good Morning";
    if (currentHour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  useEffect(() => {
    const fetchAppointments = async () => {
      setLoading(true);
      try {
        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        };
        const { data } = await axios.get(`${BASE_URL}/api/appointments/my-appointments`, config);
        setAppointments(data);
      } catch (error) {
        console.error("Failed to fetch appointments", error);
        toast.error("Could not load your appointments.");
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchAppointments();
    }
  }, [token]);

  return (
    <div className="flex-1 flex flex-col">
      
      <header className="bg-white border-b border-gray-200 p-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            {getGreeting()}, {userName}!
          </h1>
          <p className="text-sm text-gray-500">
            Here's what's happening with your health today.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search..."
              className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
          <button className="p-2 rounded-full hover:bg-gray-100">
            <Bell size={20} className="text-gray-600" />
          </button>
          <img 
            src={`https://ui-avatars.com/api/?name=${userName}&background=0891b2&color=fff`} 
            alt="User Avatar"
            className="w-10 h-10 rounded-full"
          />
        </div>
      </header>

      
      <main className="p-8 flex-1">
   
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <StatCard 
            icon={<Calendar size={28} className="text-cyan-600" />} 
            title="Upcoming Appointments"
            value={appointments.length}
            detail="Book or manage appointments"
          />
          <StatCard 
            icon={<Users size={28} className="text-cyan-600" />} 
            title="Consulted Doctors"
            value="0"
            detail="Feature coming soon"
          />
          <StatCard 
            icon={<Stethoscope size={28} className="text-cyan-600" />} 
            title="Health Vitals"
            value="Normal"
            detail="Last checked: Today"
          />
        </div>

        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">My Appointments</h2>
          {loading ? (
            <div className="flex justify-center items-center h-32">
              <LoaderCircle size={32} className="animate-spin text-cyan-500" />
            </div>
          ) : appointments.length === 0 ? (
            <p>You have no upcoming appointments.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Doctor</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mode</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {appointments.map((apt) => (
                    <tr key={apt._id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {apt.doctor ? `Dr. ${apt.doctor.fullName}` : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {new Date(apt.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{apt.time}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          apt.mode === 'Online' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-green-100 text-green-800'
                        }`}>
                          {apt.mode}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowTwrap">{apt.status}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {apt.mode === 'Online' && (
                          <Link 
                            to={`/call/${apt._id}`}
                            className="text-cyan-600 hover:text-cyan-900 font-semibold"
                          >
                            Join Call
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;