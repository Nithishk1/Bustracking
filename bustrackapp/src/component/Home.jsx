import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import { motion } from "framer-motion";
import busAnimation from "../assets/busj.json";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-24">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/clgbus1.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-black/50"></div> {/* Dark overlay */}

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center px-6 md:px-20">
        {/* Lottie Animation */}
        <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
          <Lottie
            animationData={busAnimation}
            loop={true}
            className="w-64 h-64 md:w-96 md:h-96"
          />
        </div>

        {/* Hero Text */}
        <div className="md:w-1/2 text-center md:text-left">
          <motion.h1
            className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-4"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            T. J INSTITUTE OF TECHNOLOGY
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-white max-w-xl leading-relaxed font-semibold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Track <span className="text-yellow-300 font-bold">real-time</span> 
            college bus locations, view routes, and get 
            <span className="text-red-400 font-bold"> estimated arrival times</span> 
            to ensure a <span className="text-green-400 font-bold">seamless commuting experience</span> for students and staff.
          </motion.p>

          {/* CTA Button */}
          <motion.button
            onClick={() => navigate("/service")}
            className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-xl hover:bg-blue-500 transition transform hover:scale-105 active:scale-95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Explore Services
          </motion.button>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative z-10 mt-20 px-6 md:px-20 w-full max-w-6xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 drop-shadow-lg">
          Why Choose Our Bus Tracking?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold mb-2 text-yellow-300">Real-Time Tracking</h3>
            <p className="text-white text-sm">
              Know exactly where your bus is at any moment to avoid waiting.
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold mb-2 text-red-400">Route Management</h3>
            <p className="text-white text-sm">
              View all bus routes clearly and plan your commute efficiently.
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold mb-2 text-green-400">Estimated Arrival</h3>
            <p className="text-white text-sm">
              Get accurate estimated arrival times to save your time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
