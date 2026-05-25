import React from 'react'
import { Navigate } from "react-router-dom";

function ProtectRoute({ children }) {
    const isLogin = localStorage.getItem("login") === "true";

  if (!isLogin) {
    return <Navigate to="/" />;
  }

 return children;
}

export default ProtectRoute