import { Routes, Route } from "react-router-dom";
import WelcomePage from "./component/WelcomePage";
import Login from "./component/Login";
import SignUp from "./component/SignUp";
import BusTracking from "./component/BusTracking";
import Service from "./component/Service";
import AuthProtector from "./RouteProtectors/AuthProtector";
import Home from "./component/Home";
import PublicProtector from "./RouteProtectors/PublicProtector";
import Navbar from "./component/navbar";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar always visible */}
      <Navbar />

      {/* Page content */}
      <div className="flex-1">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<PublicProtector><WelcomePage /></PublicProtector>} />
          <Route path="/login" element={<PublicProtector><Login /></PublicProtector>} />
          <Route path="/signup" element={<PublicProtector><SignUp /></PublicProtector>} />

          <Route path="/home" element={<AuthProtector><Home /></AuthProtector>} />
          <Route path="/service" element={<AuthProtector><Service /></AuthProtector>} />
          <Route path="/bustracking" element={<AuthProtector><BusTracking /></AuthProtector>} />


        </Routes>
      </div>
    </div>
  );
}

export default App;
