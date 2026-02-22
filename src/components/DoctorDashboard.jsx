import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { User, Calendar, Stethoscope, LoaderCircle } from 'lucide-react';

const BASE_URL = 'http://localhost:5000';

const DoctorDashboard = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      setLoading(true);
      try {
        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        };
        const { data } = await axios.get(`${BASE_URL}/api/appointments/doctor`, config);
        setAppointments(data);
      } catch (error) {
        console.error("Failed to fetch appointments", error);
        toast.error("Could not load appointments. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    
    if (token) {
      fetchAppointments();
    }
  }, [token]);

  const fullName = user?.fullName || 'Doctor';
  const specialization = user?.specialization || 'N/A';
  const licenseNumber = user?.licenseNumber || 'N/A';
  const email = user?.email || 'Loading...';

  return (
    <main className="flex-1 p-8">
    
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome, Dr. {fullName}
          </h1>
          <p className="text-gray-500">
            Here is your patient and appointment overview.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <Calendar size={28} className="text-cyan-500" />
            <h2 className="text-xl font-semibold text-gray-700">Upcoming Appointments</h2>
          </div>
          <p className="text-gray-600">You have {appointments.length} upcoming appointments.</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <User size={28} className="text-cyan-500" />
            <h2 className="text-xl font-semibold text-gray-700">My Patients</h2>
          </div>
          <p className="text-gray-600">(Feature coming soon)</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <Stethoscope size={28} className="text-cyan-500" />
            <h2 className="text-xl font-semibold text-gray-700">My Profile</h2>
          </div>
          <p className="text-gray-600"><strong>Email:</strong> {email}</p>
          <p className="text-gray-600"><strong>Specialization:</strong> {specialization}</p>
          <p className="text-gray-600"><strong>License No:</strong> {licenseNumber}</p>
        </div>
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
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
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
                      {apt.patient ? apt.patient.fullName : 'Patient Deleted'}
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
                    <td className="px-6 py-4 whitespace-nowrap">{apt.status}</td>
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
  );
};

export default DoctorDashboard;