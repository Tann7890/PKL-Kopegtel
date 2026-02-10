import { useState } from "react";
import { loginUser } from "../services/Auth/authService";
import { handleApiError } from "../utils/handleApiError";
import { useNavigate } from "react-router-dom";

const useAuthLogin = () => {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const login = async (username, password) => {
    setError("");
    try {
      const res = await loginUser(username, password);
      if (res.data.success) {
        const userRole = res.data.user.role;

        // Simpan userRole ke localStorage
        localStorage.setItem("userRole", userRole);

        if (userRole === "admin") {
          navigate("/admin/dashboard");
        } else if (userRole === "editor") {
          navigate("/editor/dashboard");
        } else {
          setError("Unauthorized access");
        }
      }
    } catch (err) {
      setError(handleApiError(err));
    }
  };

  return { login, error };
};

export default useAuthLogin;
