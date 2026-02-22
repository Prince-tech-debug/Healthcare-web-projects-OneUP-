import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import logo from '../assets/logo.png';
import hemburger from '../assets/hamburger.svg';
import { useAuth } from '../context/AuthContext';
import { User, LogOut } from 'lucide-react';//icons Baby

const Navbar = () => {
  const [shown, setShown] = useState(false);
  const hamburgerref = useRef(null);
  

  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

 
  const handleLogout = () => {
    openMenu();
    logout();
    navigate('/login');
  };

 
  const dashboardPath = user?.role === 'doctor' ? '/doctor/dashboard' : '/dashboard';

  const openMenu = () => {
    setShown(prev => !prev);
  };

  useEffect(() => {
    function handleClickOutside(event) {
      const isHamburgerClick = event.target.closest('#hamburger');

      if (
        shown &&
        !isHamburgerClick &&
        hamburgerref.current &&
        !hamburgerref.current.contains(event.target)
      ) {
        setShown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [shown]);


  return (
    <nav className="relative shadow-md z-10 bg-white">
      
      <div className='flex items-center gap-4 px-4 bg-white justify-between relative h-16'>
        
        <div className="flex gap-4 items-center">
          <img src={logo} alt="logo" className="w-10 h-10" />
          <span>
            <span className="cursor-pointer text-3xl font-bold text-cyan-400">One</span>
            <span className="cursor-pointer text-3xl font-bold text-cyan-600">UP</span>
          </span>
        </div>
        
        <button 
          id='hamburger'
          onClick={openMenu}
          className='lg:hidden z-20'
        >
          <img className='h-8 p-1 border border-black rounded-md' src={hemburger} alt="hamburger" />
        </button>
        
        
        <div className="hidden gap-4 items-center lg:flex">
          <Link to="/" className="text-xl font-bold text-cyan-400 cursor-pointer hover:text-cyan-600 duration-300">
            Home
          </Link>

          {isAuthenticated ? (
           
            <>
              <Link to="/book-appointment" className="text-xl font-bold text-cyan-400 cursor-pointer hover:text-cyan-600 duration-300">
                Book-Appointment
              </Link>
              <Link to={dashboardPath} className="text-xl font-bold text-cyan-400 cursor-pointer hover:text-cyan-600 duration-300">
                Dashboard
              </Link>
              <span className="text-2xl cursor-default text-cyan-700">|</span>
              <span className="text-lg font-bold text-gray-700 flex items-center gap-2">
                <User size={20} /> Welcome, {user?.fullName}
              </span>
              <button
                onClick={handleLogout}
                className="bg-cyan-400 border font-bold border-cyan-400 rounded-full p-2 px-4 hover:bg-cyan-800 cursor-pointer text-md text-white duration-500 flex items-center gap-2"
              >
                <LogOut size={18} /> LOG OUT
              </button>
            </>
          ) : (
            
            <>
              <span className="text-2xl cursor-default text-cyan-700">|</span>
              <Link to="/login" className="bg-cyan-400 border font-bold border-cyan-400 rounded-full p-2 px-4 hover:bg-cyan-800 cursor-pointer text-md text-white duration-500">
                LOG IN
              </Link>
              <Link
                to="/signup"
                className="bg-slate-200 border invert font-bold border-white rounded-full p-2 px-4 hover:bg-black cursor-pointer hover:text-white text-md text-black duration-500"
              >
                SIGNUP
              </Link>
            </>
          )}
        </div>
      </div>
      
    
      <div 
        ref={hamburgerref} 
        className={`
          lg:hidden 
          fixed top-16 right-0 h-auto w-full
          flex flex-col gap-2 p-4 
          bg-white shadow-xl border-t border-gray-200
          transition-transform duration-300 ease-in-out
          
          ${shown ? 'translate-y-0' : 'translate-y-[-130%]'}
        `}
      >
        <Link onClick={openMenu} to="/" className="bg-slate-100 hover:bg-slate-200 text-xl text-center w-full rounded-md py-2 font-bold text-cyan-400 cursor-pointer hover:text-cyan-600 duration-300">
          Home
        </Link>
        
        {isAuthenticated ? (
          
          <>
            <Link onClick={openMenu} to="/book-appointment" className="bg-slate-100 hover:bg-slate-200 text-xl text-center w-full rounded-md py-2 font-bold text-cyan-400 cursor-pointer hover:text-cyan-600 duration-300">
              Book-Appointment
            </Link>
            <Link onClick={openMenu} to={dashboardPath} className="bg-slate-100 hover:bg-slate-200 text-xl text-center w-full rounded-md py-2 font-bold text-cyan-400 cursor-pointer hover:text-cyan-600 duration-300">
              Dashboard
            </Link>
            
           
            <span className="bg-slate-100 text-lg text-center w-full rounded-md py-2 font-bold text-gray-700 cursor-default">
              Welcome, {user?.fullName}
            </span>
            
            
            <button
              onClick={handleLogout}
              className="bg-cyan-400 border w-full text-center font-bold border-cyan-400 rounded-md p-2 px-4 hover:bg-cyan-800 cursor-pointer text-md text-white duration-500 mt-2"
            >
              LOG OUT
            </button>
          </>
        ) : (
          
          <>
            <Link onClick={openMenu} to="/login" className="bg-cyan-400 border w-full text-center font-bold border-cyan-400 rounded-md p-2 px-4 hover:bg-cyan-800 cursor-pointer text-md text-white duration-500 mt-2">
              LOG IN
            </Link>
            <Link
              onClick={openMenu}
              to="/signup"
              className="bg-slate-200 border w-full text-center invert font-bold border-white rounded-md p-2 px-4 hover:bg-black cursor-pointer hover:text-white text-md text-black duration-500"
            >
              SIGNUP
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;