import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { useLocation, Link } from "react-router-dom";
import { FaBars, FaTimes, FaPhoneAlt } from "react-icons/fa";
import Logo from "../../assets/img/KopegtelMlg_Logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrolled300, setIsScrolled300] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const location = useLocation();

  /* =====================
     Resize & Scroll Logic
  ====================== */
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    const handleScroll = () => {
      if (!isDesktop) return;
      setIsScrolled(window.scrollY > 0);
      setIsScrolled300(window.scrollY >= 280);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isDesktop]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    setIsOpen(false);
  }, [location]);

  /* =====================
     Wrapper Styles
  ====================== */
  const desktopWrapper = `
    fixed left-1/2 -translate-x-1/2 z-50
    transition-all duration-500 ease-out
    ${
      isScrolled
        ? "w-5/8 mt-5 py-3 rounded-full scale-95 shadow-lg"
        : "w-full py-4 scale-100"
    }
  `;

  const mobileWrapper = `
    fixed top-0 left-0 w-full z-50
    transition-colors duration-300
    py-4
  `;

  const baseBg = isScrolled300
    ? "bg-slate-700 text-white"
    : "bg-white text-slate-800";

  return (
    <>
      <nav
        className={`${isDesktop ? desktopWrapper : mobileWrapper} ${baseBg}`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={Logo}
              alt="Kopegtel Malang"
              className={`transition-all duration-300 ${
                isDesktop && isScrolled ? "h-8" : "h-10"
              }`}
            />
          </Link>

          {/* Desktop Menu */}
          {isDesktop && (
            <div className="flex items-center gap-8 text-sm font-medium">
              {menuItems.map((item) => (
                <NavItem
                  key={item.to}
                  to={item.to}
                  isScrolled300={isScrolled300}
                >
                  {item.label}
                </NavItem>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Desktop Contact */}
            {isDesktop && (
              <Link
                to="/contact"
                className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-all
                  ${
                    isScrolled300
                      ? "border-white hover:bg-white hover:text-slate-700"
                      : "border-slate-800 hover:bg-slate-800 hover:text-white"
                  }
                `}
              >
                <FaPhoneAlt size={14} />
                Contact
              </Link>
            )}

            {/* Mobile Toggle */}
            {!isDesktop && (
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Menu"
                className={`transition-colors ${
                  isScrolled300 ? "text-white" : "text-slate-700"
                }`}
              >
                {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {!isDesktop && isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Dropdown */}
      {!isDesktop && (
        <div
          className={`
            fixed top-[72px] left-0 w-full z-50
            transition-all duration-300 ease-out
            ${
              isOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-4 pointer-events-none"
            }
            ${baseBg}
            shadow-lg
          `}
        >
          <div className="flex flex-col gap-2 px-6 py-4 text-sm font-medium">
            {menuItems.map((item) => (
              <NavItem
                key={item.to}
                to={item.to}
                onClick={() => setIsOpen(false)}
                isScrolled300={isScrolled300}
              >
                {item.label}
              </NavItem>
            ))}

            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className={`mt-2 flex items-center justify-center gap-2 px-5 py-2 border rounded-lg transition
                ${
                  isScrolled300
                    ? "border-white hover:bg-white hover:text-slate-700"
                    : "border-slate-700 hover:bg-slate-700 hover:text-white"
                }
              `}
            >
              <FaPhoneAlt />
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

/* =====================
   Menu Items
===================== */
const menuItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/awards", label: "Awards" },
  { to: "/products", label: "Products" },
  { to: "/blog", label: "Blog" },
];

const NavItem = ({ to, children, onClick, isScrolled300 }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`
      relative px-3 py-2 transition-all
      after:absolute after:left-1/2 after:bottom-0 after:h-[2px] after:w-0
      after:transition-all after:duration-300 hover:after:w-full hover:after:left-0
      ${
        isScrolled300
          ? "text-white hover:text-gray-300 after:bg-white"
          : "text-slate-700 hover:text-slate-900 after:bg-slate-700"
      }
    `}
  >
    {children}
  </Link>
);

NavItem.propTypes = {
  to: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  isScrolled300: PropTypes.bool.isRequired,
};

export default Navbar;
