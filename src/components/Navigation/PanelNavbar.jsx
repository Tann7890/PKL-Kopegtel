import { useState, useEffect } from "react";
import { FaCalendarAlt, FaBars } from "react-icons/fa";
import logo from "../../assets/img/KopegtelMlg_Logo.png";

const PanelNavbar = ({ onToggleSidebar }) => {
  const [date, setDate] = useState("");
  const [shortDate, setShortDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const formattedShortDate = today.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
    });
    setDate(formattedDate);
    setShortDate(formattedShortDate);
  }, []);

  return (
    <nav className="pl-4 pr-4 md:pl-6 md:pr-6 lg:pl-[250px] lg:pr-8 fixed top-0 left-0 w-full bg-white shadow-md p-4 flex justify-between items-center font-poppins z-50 border-b border-gray-200">
      {/* Kiri: Hamburger (Mobile) + Logo & Brand */}
      <div className="flex items-center space-x-2 md:space-x-4">
        {/* Hamburger Menu Button (Mobile Only) */}
        <button
          onClick={onToggleSidebar}
          className="lg:hidden text-gray-700 hover:text-gray-900 transition-colors p-2"
          aria-label="Toggle sidebar"
        >
          <FaBars className="text-xl" />
        </button>

        <img src={logo} alt="Kopegtel Malang" className="h-8 md:h-10" />
        <span className="hidden sm:block text-sm md:text-base lg:text-xl font-bold text-gray-900">
          Koperasi Pegawai Telkom Kota Malang
        </span>
      </div>

      {/* Kanan: Tanggal */}
      <div className="flex items-center text-gray-700 text-xs md:text-sm font-semibold">
        <FaCalendarAlt className="hidden sm:inline mr-2 text-base md:text-lg text-gray-500" />
        <span className="hidden md:inline">{date}</span>
        <span className="md:hidden">{shortDate}</span>
      </div>
    </nav>
  );
};

export default PanelNavbar;
