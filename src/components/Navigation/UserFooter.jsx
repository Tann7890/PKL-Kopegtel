import {
  FaFacebookF,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Logo from "../../assets/img/KopegtelMlg_Logo.png";

const Footer = () => {
  return (
    <footer className="bg-slate-700 text-white py-10">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 px-10">
        {/* Logo & Deskripsi */}
        <div className="flex flex-col md:items-end items-start text-justify">
          <img src={Logo} alt="Kopegtel Malang" className="h-16 mb-4" />
          <p className="text-xs text-white/80 leading-relaxed">
            Mollit tempor cillum cillum et ad veniam eu reprehenderit aliqua
            sunt. Lorem cillum nulla eiusmod enim consectetur mollit. Eiusmod
            commodo reprehenderit occaecat pariatur id dolor exercitation sint
            amet. Aute cillum mollit nostrud duis nulla et commodo le.
          </p>
        </div>

        {/* Navigasi Cepat */}
        <div className="hidden md:block">
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-3 text-white/80 text-xs">
            <FooterLink text="Beranda - Temukan informasi utama kami" to="/" />
            <FooterLink text="Tentang Kami - Kenali lebih dekat" to="/about" />
            <FooterLink
              text="Layanan - Solusi yang kami tawarkan"
              to="/services"
            />
            <FooterLink text="Proyek - Pencapaian dan inovasi" to="/projects" />
            <FooterLink text="Blog - Berita dan wawasan terbaru" to="/blog" />
            <FooterLink
              text="Hubungi Kami - Kami siap membantu"
              to="/contact"
            />
          </ul>
        </div>

        {/* Kontak */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-2 text-white/80 text-xs">
            <FooterItem icon={<FaPhone />} text="(0341) 123-4567" />
            <FooterItem
              icon={<FaEnvelope />}
              text="info@kopegtelmalang.co.id"
            />
            <FooterItem
              icon={<FaMapMarkerAlt />}
              text="Jl. Ahmad Yani No.11, Blimbing, Kec. Blimbing, Kota Malang, Jawa Timur 65125"
            />
            <SocialLink
              icon={<FaFacebookF />}
              text="@kopegtelmlg"
              to="https://facebook.com/kopegtelmlg"
            />
            <SocialLink
              icon={<FaInstagram />}
              text="@kopegtelmlg"
              to="https://instagram.com/kopegtelmlg"
            />
          </ul>
        </div>

        {/* Peta Google Maps */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Our Location</h3>
          <iframe
            className="w-full h-40 rounded-lg"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.654640253531!2d112.62309027405187!3d-7.942499192061738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd629c16dd63b41%3A0x27cdbd70f63a1a1d!2sJl.%20Ahmad%20Yani%20No.11%2C%20Blimbing%2C%20Kec.%20Blimbing%2C%20Kota%20Malang%2C%20Jawa%20Timur%2065125!5e0!3m2!1sen!2sid!4v1709640801234!5m2!1sen!2sid"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* Sosial Media */}
      <div className="flex justify-center space-x-4 mt-6"></div>

      {/* Copyright & Privacy */}
      <div className="border-t border-white/20 mt-8 pt-4 text-center text-white/80 text-xs">
        <p>
          © {new Date().getFullYear()} Koperasi Pegawai Telkom Malang. All
          Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

const FooterLink = ({ text, to }) => (
  <li>
    <a href={to} className="hover:text-white transition">
      {text}
    </a>
  </li>
);

const FooterItem = ({ icon, text }) => (
  <li className="flex items-center space-x-2">
    <span className="text-white">{icon}</span>
    <span>{text}</span>
  </li>
);

const SocialLink = ({ icon, text, to }) => (
  <a
    href={to}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center space-x-2  hover:text-gray-300 transition"
  >
    {icon}
    <span>{text}</span>
  </a>
);

export default Footer;
