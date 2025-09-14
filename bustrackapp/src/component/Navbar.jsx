import { Link } from "react-router-dom";
import { useContext } from "react";
import { GeneralContext } from "../context/GeneralContext";

const Navbar = () => {
  const { currentUser, usertype, Logout } = useContext(GeneralContext);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-yellow-200 via-yellow-100 to-yellow-50 shadow-lg backdrop-blur-md border-b border-yellow-300/40">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <Link to="/">
            <img
              className="rounded-full h-14 w-14 border-2 border-yellow-400 shadow-md hover:scale-110 transition-transform duration-300"
              src="/tjlogo.jpg"
              alt="Logo"
            />
          </Link>
          <h1 className="text-xl font-bold text-yellow-800 tracking-wide drop-shadow-sm">
            TJ Bus Tracker
          </h1>
        </div>

        {/* Navigation */}
        <div className="flex items-center space-x-4">
          {!currentUser && (
            <Link to="/login">
              <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                Login
              </button>
            </Link>
          )}

          {currentUser && usertype === "user" && (
            <>
              <Link to="/home">
                <button className="px-5 py-2 rounded-full font-medium text-yellow-800 hover:bg-yellow-200 transition duration-300">
                  Home
                </button>
              </Link>
              <Link to="/service">
                <button className="px-5 py-2 rounded-full font-medium text-yellow-800 hover:bg-yellow-200 transition duration-300">
                  Service
                </button>
              </Link>
              <button
                onClick={Logout}
                className="bg-red-500 text-white px-5 py-2 rounded-full shadow hover:bg-red-600 hover:scale-105 transition-all duration-300"
              >
                Logout
              </button>
            </>
          )}

          {currentUser && usertype === "driver" && (
            <>
              <Link to="/bustracking">
                <button className="px-5 py-2 rounded-full font-medium text-yellow-800 hover:bg-yellow-200 transition duration-300">
                  Bus Tracking
                </button>
              </Link>
              <button
                onClick={Logout}
                className="bg-red-500 text-white px-5 py-2 rounded-full shadow hover:bg-red-600 hover:scale-105 transition-all duration-300"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
