import { useEffect, useState } from "react";
import axios from "axios";
import NotFoundPage from "../pages/errors/NotFoundPage";

const ProtectedRoute = ({ allowedRoles, children }) => {
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get("http://localhost:3030/api/auth/me", {
          withCredentials: true,
        });

        if (res.data.success) {
          setUserRole(res.data.user.role);
        }
      } catch (error) {
        console.error("Authentication failed:", error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) {
    return <div className="text-center mt-10">Checking authentication...</div>;
  }

  if (!userRole || !allowedRoles.includes(userRole)) {
    return <NotFoundPage />;
  }

  return children;
};

export default ProtectedRoute;
