import { useState, useEffect } from "react";
import {
  FaTachometerAlt,
  FaUsers,
  FaEnvelope,
  FaProjectDiagram,
  FaBoxOpen,
  FaTrophy,
  FaBlog,
  FaComment,
  FaCogs,
  FaClock,
  FaSignOutAlt,
  FaAd,
  FaTimes,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import useActiveNavItem from "../../hooks/useActiveNavItem";
import useAuthAdmin from "../../hooks/useAuthAdmin";
import { logout } from "../../services/Auth/authService";
import SidebarItem from "./SidebarItem";

const PanelSidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const namaUser = useAuthAdmin();
  const userRole = localStorage.getItem("userRole") || "unauthorized";
  const { activeItem, handleNavigation } = useActiveNavItem(userRole);

  const userPhoto =
    "https://www.366icons.com/media/01/profile-avatar-account-icon-16699.png";

  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const commonMenu = [
    { name: "Service", navlink: "service-management", icon: <FaCogs /> },
    { name: "Product", navlink: "product-management", icon: <FaBoxOpen /> },
    {
      name: "Project",
      navlink: "project-management",
      icon: <FaProjectDiagram />,
    },
    { name: "Award", navlink: "award-management", icon: <FaTrophy /> },
    { name: "Blog Post", navlink: "blog-post-management", icon: <FaBlog /> },
    {
      name: "Testimonial",
      navlink: "testimonial-management",
      icon: <FaComment />,
    },
    {
      name: "Ads",
      navlink: "ads-management",
      icon: <FaAd />,
    },
  ];

  const adminMenu = [
    { name: "Dashboard", navlink: "dashboard", icon: <FaTachometerAlt /> },
    { name: "Users", navlink: "user-management", icon: <FaUsers /> },
    { name: "Contacts", navlink: "contact-management", icon: <FaEnvelope /> },
    ...commonMenu,
  ];

  const editorMenu = [
    { name: "Dashboard", navlink: "dashboard", icon: <FaTachometerAlt /> },
    ...commonMenu,
  ];

  const menuItems = userRole === "admin" ? adminMenu : editorMenu;
  const panelTitle = userRole === "admin" ? "Admin Panel" : "Editor Panel";
  const basePath = userRole === "admin" ? "/admin" : "/editor";

  const handleSignOut = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`w-64 lg:w-56 h-screen bg-white text-gray-900 shadow-lg p-4 fixed font-poppins flex flex-col justify-between transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          {/* Close Button (Mobile Only) */}
          <button
            onClick={onClose}
            className="lg:hidden absolute top-4 right-4 text-gray-600 hover:text-gray-900 transition-colors"
            aria-label="Close sidebar"
          >
            <FaTimes className="text-xl" />
          </button>

          <div className="flex justify-center mb-3">
            <img
              src={userPhoto}
              alt="User"
              className="h-12 w-12 md:h-14 md:w-14 rounded-full border-2 border-gray-200 object-cover shadow-sm hover:scale-105 transition-transform cursor-pointer"
            />
          </div>
          <div className="text-center mb-3">
            <h2 className="text-xs md:text-sm font-semibold text-gray-900">
              {namaUser}
            </h2>
            <p className="text-[10px] md:text-xs text-gray-500">{panelTitle}</p>
          </div>
          <div className="text-center text-xs text-gray-600 flex items-center justify-center mb-3">
            <FaClock className="mr-1 text-gray-400" />
            {time.toLocaleTimeString()}
          </div>
          <hr className="mb-3 border-gray-300" />
          <ul className="space-y-1">
            {menuItems.map((item) => (
              <SidebarItem
                key={item.name}
                item={{ ...item, navlink: `${basePath}/${item.navlink}` }}
                activeItem={activeItem}
                handleNavigation={(navlink) => {
                  handleNavigation(navlink);
                  onClose(); // Close sidebar on mobile after navigation
                }}
              />
            ))}
          </ul>
        </div>
        <div className="text-center">
          <button
            onClick={handleSignOut}
            className="flex items-center justify-center text-red-600 border border-red-600 text-[10px] md:text-xs font-medium w-full py-2 rounded-lg transition-all cursor-pointer bg-white hover:bg-red-600 hover:text-white"
          >
            <FaSignOutAlt className="mr-1" />
            Sign Out
          </button>
          <p className="text-gray-400 text-[10px] mt-3">© 2025 Kopegtel Malang</p>
        </div>
      </div>
    </>
  );
};

export default PanelSidebar;
