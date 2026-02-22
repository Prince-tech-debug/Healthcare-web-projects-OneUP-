import { useState, useEffect, useRef} from "react"

import 'react-toastify/dist/ReactToastify.css'
import heroimage from "../assets/hero-healthcare.jpg"

import { Calendar, MessageCircle, Shield, Clock, Star, CheckCircle, MessagesSquare, Link } from "lucide-react";
import FeatureCard from "./ui/featured";
import Cards from "./ui/Cards";
import { useNavigate } from "react-router-dom";
import Assistant from "./Assistant"


const Manager = () => {
  const navigate = useNavigate();
  const [hide, setHide] = useState(true);
  const botref = useRef(null);
  const [show, setshow] = useState(false);
const GOVT_LINK = "https://ebloodbank.gov.in/";
  useEffect(() => {
  function outshideclick(event) {
    if (show && botref.current && !botref.current.contains(event.target)) {
      setshow(false);
    }
  }

  document.addEventListener("mousedown", outshideclick);

  return () => {
    document.removeEventListener("mousedown", outshideclick);
  };
}, [show])
  

  const handlenavigation = (path) => {
    navigate(path);
  };

  return (
    <main className="relative w-full h-full">


      <div className="relative w-full h-auto md:max-h-[90vh]">

        <img src={heroimage} alt="Healthcare Hero" className="absolute inset-0 w-full md:max-h-[90vh] h-full object-cover z-0" />

        <div className="absolute inset-0 bg-cyan-400/60 md:max-h-[90vh] h-full z-1"></div>
        <div className="grid grid-cols-2 p-4">

          <div className="relative z-3 px-6 py-6 h-full flex items-center">
            <div className="max-w-xl text-white md:space-y-4 space-y-12">

              <div className="flex items-center space-x-2 text-white/80">
                <Shield className="w-5 h-5" />
                <span className="text-sm font-medium">Trusted Healthcare Platform</span>
              </div>


              <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold leading-tight">
                Your Health,<br />
                <span className="text-white/90">Our Priority</span>
              </h1>


              <p className="text-base md:text-lg lg:text-xl text-white/80 max-w-lg">
                Dont just take care of ur health, elevate it with OneUP <b className="text-2xl">Your</b> all-in-one healthcare companion for a better, healthier you.
              </p>


              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => { handlenavigation("/book-appointment") }} className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary/80">
                  Book Appointment
                </button>
                <button className="border border-white text-white px-6 py-3 rounded-md hover:bg-white/10">
                  Learn More
                </button>
              </div>


              <div className="flex items-center space-x-6 text-white/70">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm">Licensed Doctors</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span className="text-sm">24/7 Available</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5" />
                  <span className="text-sm">5-Star Rated</span>
                </div>
              </div>
            </div>
          </div>


          <div className="hidden lg:block h-full px-6 py-12 z-20">
            <div className="flex flex-col w-[85%] justify-center h-full gap-12">
              <FeatureCard
                icon={<Calendar className="w-6 h-6 text-primary" />}
                title="Easy Appointment Booking"
                description="Schedule appointments with top-rated doctors in just a few clicks. Choose your preferred time and location."
              />
              <FeatureCard
                icon={<MessageCircle className="w-6 h-6 text-success" />}
                title="AI-Powered Consultation"
                description="Get instant medical advice through our intelligent chatbot, available 24/7 for your healthcare questions."
              />
            </div>
          </div>
        </div>
      </div>


      <div className="block lg:hidden bg-white px-6 py-12 ">
        <div className="grid gap-6">
          <FeatureCard
            icon={<Calendar className="w-6 h-6 text-primary" />}
            title="Easy Appointment Booking"
            description="Schedule appointments with top-rated doctors in just a few clicks. Choose your preferred time and location."
          />
          <FeatureCard
            icon={<MessageCircle className="w-6 h-6 text-success" />}
            title="AI-Powered Consultation"
            description="Get instant medical advice through our intelligent chatbot, available 24/7 for your healthcare questions."
          />
        </div>
      </div>

      <div className="font-bold bg-cyan-700/90 text-3xl px-5 py-2 text-white">Featured:</div>
      <div className="flex flex-wrap  gap-8 justify-center p-8 ">

        
      
        <Cards
          heading="Health Articles & Tips"
          image={'https://images.examples.com/wp-content/uploads/2019/05/Health-and-Wellness-Newspaper.jpg'}
          click={() => handlenavigation("/health-articles")}
        />
        <Cards
          heading="Gym & Fitness"
          image={'http://goodcize.jp/wp-content/uploads/2023/08/27422669_m.jpg'}
          click={() => handlenavigation("/fitness")}
        />
        <Cards
          heading="Diet & Nutrition Plans"
          image={'https://westernnews.media.clients.ellingtoncms.com/img/photos/2018/08/09/Balanced-Diet.jpg'}
          click={() => handlenavigation("/diet-nutrition")}
        />
        <Cards
          image={'https://drtrust.in/cdn/shop/articles/Dr_Trust_Pediatric_Health_Combo_2_1448x799_crop_center.png?v=1709033734'}
          click={() => handlenavigation("/bmi-calculator")}
          heading="BMI & Health Calculators"

          
        />
        
          
        
        <Cards
          image={'https://thumbs.dreamstime.com/z/blood-donation-182573750.jpg'}
          heading="Blood Donation Drives"
          link={GOVT_LINK}
        />
        
      </div>
      <button className="fixed flex justify-center items-center bottom-18 right-4 h-17 w-17 p-2 bg-cyan-300  rounded-full z-38 border-2 border-cyan-600" onClick={() => {setshow(!show) }}><MessagesSquare className="h-10 w-10 text-white rounded-full" /></button>
      <div ref={botref} hidden={!show} className="fixed bottom-0 right-0 md:w-[30vw] w-full  z-39"><Assistant /></div>
    </main>
  );
};

export default Manager;