import { useState } from "react";
import Sidebar from "../Navigation/PanelSidebar";
import Navbar from "../Navigation/PanelNavbar";

const PanelLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="relative h-screen font-Poppins">
      <div className="fixed top-0 left-0 z-50">
        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      </div>
      <div className="ml-0 lg:ml-56 flex flex-col h-screen">
        <div className="relative z-40">
          <Navbar onToggleSidebar={toggleSidebar} />
        </div>
        <div className="px-4 md:px-6 lg:px-8 mt-14 md:mt-16 pt-4 ">{children}</div>
      </div>
    </div>
  );
};

export default PanelLayout;
