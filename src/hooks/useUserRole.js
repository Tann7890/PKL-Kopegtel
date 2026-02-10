import { useState, useEffect } from "react";
import axios from "axios";

export const useUserRole = () => {
  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem("userRole") || null; // Ambil dari localStorage jika ada
  });

  useEffect(() => {
    const fetchUserRole = async () => {
      try {
        const res = await axios.get("http://localhost:3030/api/auth/me", {
          withCredentials: true,
        });
        if (res.data.success) {
          setUserRole(res.data.user.role);
          localStorage.setItem("userRole", res.data.user.role); // Simpan di localStorage
        }
      } catch (error) {
        console.error("Error fetching user role:", error);
      }
    };

    if (!userRole) {
      fetchUserRole();
    }
  }, [userRole]); // Hanya fetch jika userRole masih null

  return userRole;
};
