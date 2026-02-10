import Navbar from "../Navigation/UserNavbar";
import Footer from "../Navigation/UserFooter";

const UserLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen flex flex-col font-Lato">
      {/* Navbar */}
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar />
      </div>

      {/* Konten Utama */}
      <div className="flex-1 pb-10">
        {/* Sesuaikan tinggi Navbar */}
        {children}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default UserLayout;
