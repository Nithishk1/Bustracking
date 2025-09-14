import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { GeneralContext } from "../context/GeneralContext";

const AuthProtector = ({ children, role }) => {
  const { currentUser, usertype } = useContext(GeneralContext);

  if (!currentUser) return <Navigate to="/login" replace />;

  // role-based access
  if (role && usertype !== role) return <Navigate to="/home" replace />;

  return children;
};

export default AuthProtector;
