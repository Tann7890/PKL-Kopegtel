import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { FaBars, FaTimes, FaUserAlt } from "react-icons/fa";
import Logo from "../../assets/img/KopegtelMlg_Logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    const handleScroll = () => setIsScrolled(window.scrollY > 20);

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-4 lg:px-12 ${
          isScrolled ? "py-4" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between w-full">
          {/* Logo */}
          <a href="#beranda" className="flex-shrink-0">
            <img
              src={Logo}
              alt="Kopegtel Malang"
              className="h-10 lg:h-12 bg-white/20 backdrop-blur-sm p-1 rounded-full"
            />
          </a>

          {/* Menu Desktop */}
          {isDesktop && (
            // PERUBAHAN DI SINI: Mengganti bg-white/20 menjadi bg-black/40 dan menyesuaikan bordernya
            <div className="hidden lg:flex items-center gap-1 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 shadow-sm">
              {menuItems.map((item) => (
                <NavItem key={item.id} href={item.id}>
                  {item.label}
                </NavItem>
              ))}
            </div>
          )}

          {/* Tombol Kontak & Profil */}
          <div className="flex items-center gap-3">
            {isDesktop ? (
              <>
                <a
                  href="#kontak"
                  className="bg-[#710014] hover:bg-red-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition shadow-lg"
                >
                  Kontak Kami
                </a>
                <a
                  href="/profile"
                  className="bg-[#710014] hover:bg-red-900 text-white p-3 rounded-full transition shadow-lg flex items-center justify-center"
                >
                  <FaUserAlt size={16} />
                </a>
              </>
            ) : (
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white bg-[#710014] p-2 rounded-full"
              >
                {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Menu Mobile */}
      {!isDesktop && (
        <div
          className={`fixed top-0 left-0 w-full h-screen bg-slate-900/95 backdrop-blur-md z-40 transition-transform duration-300 pt-24 px-6 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col gap-4 text-center">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={item.id}
                onClick={() => setIsOpen(false)}
                className="text-white text-lg font-medium py-2 border-b border-slate-700/50 hover:bg-white/10 rounded-lg"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

/* Menu disesuaikan menggunakan anchor (#) agar bisa scroll */
const menuItems = [
  { id: "#beranda", label: "Beranda" },
  { id: "#tentang-kami", label: "Tentang Kami" },
  { id: "#layanan", label: "Layanan" },
  { id: "#projek", label: "Projek" },
  { id: "#penghargaan", label: "Penghargaan" },
  { id: "#produk", label: "Produk dan Jasa" },
  { id: "#blog", label: "Blog" },
];

/* =========================================
   INI BAGIAN YANG KITA UBAH DESAINNYA
========================================= */
const NavItem = ({ href, children }) => (
  <a
    href={href}
    className="text-white text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 hover:bg-white/30 hover:shadow-sm"
  >
    {children}
  </a>
);

NavItem.propTypes = {
  href: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default Navbar;