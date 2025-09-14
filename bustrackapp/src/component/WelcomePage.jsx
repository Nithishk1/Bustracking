import { Link } from "react-router-dom";

const WelcomePage = () => {
  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden font-sans">
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/infra1.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
      </div>

      {/* Content Box with top margin (to avoid navbar overlap) */}
      <div className="relative mt-20 bg-white/10 backdrop-blur-xl p-12 rounded-3xl text-center shadow-2xl border border-white/30 animate-fade-in max-w-3xl mx-4">
        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-6 tracking-wide">
          Welcome to <br /> 
          <span className="text-yellow-300">T. J Institute of Technology</span>
          <br /> College Bus Tracking
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl font-medium text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Track your college bus in real-time 🚍 and stay updated on arrivals,
          routes, and schedules — anywhere, anytime.
        </p>

        {/* Button */}
        <Link to="/signup">
          <button className="relative px-12 py-4 bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 text-white font-bold rounded-full shadow-xl transform transition-all duration-300 hover:scale-110 hover:shadow-2xl active:scale-95 overflow-hidden">
            <span className="relative z-10">✨ Get Started</span>
            <span className="absolute inset-0 bg-white/20 rounded-full blur-md animate-pulse"></span>
          </button>
        </Link>
      </div>
    </div>
  );
};

export default WelcomePage;
