import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { GeneralContext } from "../context/GeneralContext";

const PublicProtector = ({ children }) => {
  const { currentUser } = useContext(GeneralContext);

  if (currentUser) {
    return <Navigate to="/home" replace />; // redirect logged-in users
  }

  return children;
};

export default PublicProtector;
