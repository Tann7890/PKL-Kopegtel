import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getActiveItem } from "../utils/navigationUtils";

const useActiveNavItem = (userRole) => {
  const location = useLocation();
  const navigate = useNavigate();
  const basePath = userRole === "admin" ? "/admin" : "/editor";

  // Gunakan pathname penuh sebagai state awal
  const [activeItem, setActiveItem] = useState(location.pathname);

  useEffect(() => {
    setActiveItem(location.pathname);
  }, [location.pathname]); // Sinkronkan dengan perubahan URL

  const handleNavigation = (navlink) => {
    const finalNavlink = navlink.startsWith(basePath)
      ? navlink
      : `${basePath}/${navlink}`;

    if (activeItem !== finalNavlink) {
      setActiveItem(finalNavlink); // Update state sebelum navigasi
      navigate(finalNavlink);
    }
  };

  return { activeItem, handleNavigation };
};

export default useActiveNavItem;
