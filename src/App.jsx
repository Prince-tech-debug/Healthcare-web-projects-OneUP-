import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Manager from './components/Manager';
import BookAppointment from './components/BookAppointment';
import BmiCalculator from './components/Bmicalculator';
import LoginPage from './components/Login';
import SignupPage from './components/SignUP';

import DashboardLayout from './components/DashboardLayout';
import Dashboard from './components/DashBoard'; 
import ProfilePage from './components/ProfilePage';
import SettingsPage from './components/SettingsPage';
import DoctorDashboard from './components/DoctorDashboard';
import VideoCallRoom from './components/VideocallRoom';
import FamousArticlesList from './components/healtharticales';
import Fitness from './components/Fitness';
import DietNutritionHub from './components/Diet';
import ProtectedRoute from './components/ProtectedRoute';
import DoctorRoute from './components/DoctorRoute';
import Patients from './components/Patients';
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Manager />} />
        <Route path="/bmi-calculator" element={<BmiCalculator />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route element={<ProtectedRoute />}>
        
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route element={<DoctorRoute />}>
              <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
            </Route>
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
          
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/call/:appointmentId" element={<VideoCallRoom />} />
         
          <Route path="/doctor/dashboard/patients" element={<Patients />} />
        </Route>
         <Route path="/health-articles" element={<FamousArticlesList />} />
         <Route path="/fitness" element={<Fitness />} />
    <Route path="/diet-nutrition" element={<DietNutritionHub />} />
        <Route path="*" element={<div><h1>404 - Page Not Found</h1></div>} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;