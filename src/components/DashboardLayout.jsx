import React from 'react';
import { Link, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Calendar, User, Settings, LogOut, Stethoscope } from 'lucide-react';


const SidebarLink = ({ icon, text, to, active, onClick }) => {
  const className = `
    flex items-center p-3 my-1 rounded-lg text-gray-200 hover:bg-cyan-600 transition-colors w-full
    ${active ? 'bg-cyan-500 font-bold' : ''}
  `;

  if (onClick) {
    return (
      <button onClick={onClick} className={className}>
        {icon}
        <span className="ml-4">{text}</span>
      </button>
    );
  }

  return (
    <Link to={to} className={className}>
      {icon}
      <span className="ml-4">{text}</span>
    </Link>
  );
};


const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      
      
      <aside className="w-64 bg-gray-800 text-white flex-shrink-0 flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-gray-700">
          One<span className="text-cyan-400">UP</span> Health
        </div>
        <nav className="p-4 flex-1">
          
          
          {user?.role === 'doctor' ? (
            <>
              
              <SidebarLink icon={<LayoutDashboard size={20} />} text="My Dashboard" to="/doctor/dashboard" />
              <SidebarLink icon={<Stethoscope size={20} />} text="My Patients" to="/doctor/patients" /> 
            </>
          ) : (
            <>
              
              <SidebarLink icon={<LayoutDashboard size={20} />} text="Dashboard" to="/dashboard" />
              <SidebarLink icon={<Calendar size={20} />} text="Book Appointment" to="/book-appointment" />
            </>
          )}

         
          <SidebarLink icon={<User size={20} />} text="Profile" to="/profile" />
          <SidebarLink icon={<Settings size={20} />} text="Settings" to="/settings" />

        </nav>
        <div className="p-4 border-t border-gray-700">
          <SidebarLink icon={<LogOut size={20} />} text="Logout" onClick={handleLogout} />
        </div>
      </aside>

      
      <div className="flex-1 flex flex-col">
        
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;