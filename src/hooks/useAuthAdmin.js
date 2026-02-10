import { useState, useEffect } from "react";
import { getUser } from "../services/Auth/authService";

const useAuthAdmin = () => {
  const [namaUser, setNamaUser] = useState(""); // State untuk username
  const [loading, setLoading] = useState(true); // State loading

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await getUser();
        if (user) {
          setNamaUser(user.email); // Ambil username dari API
        } else {
          setNamaUser("Guest"); // Jika user tidak ditemukan
        }
      } catch (error) {
        console.error("Failed to fetch user:", error);
        setNamaUser("Guest"); // Jika terjadi error
      } finally {
        setLoading(false); // Matikan loading setelah fetch selesai
      }
    };

    fetchUser();
  }, []);

  return loading ? "Loading..." : namaUser;
};

export default useAuthAdmin;
