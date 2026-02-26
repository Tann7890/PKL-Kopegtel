import Layout from "../../components/Layouts/UserLayout";
import HeroSection from "../../components/Landing/HeroSection";
// INI BARIS YANG KITA TAMBAHKAN: Memanggil ProfileSection
import ProfileSection from "../../components/About/ProfileSection"; 
import Statistics from "../../components/Landing/Statistics";
import HistorySection from "../../components/Landing/HistorySection";
import TestimonialsCarousel from "../../components/Landing/TestimonialCorousel";
import NewsCarousel from "../../components/Landing/NewsCarousel";
import AdsBanner from "../../components/Ads/AdsBanner";
import HeroImage from "../../assets/img/hero.jpg";
import ScrollToTop from "../../components/UI/ScrollToTop";

const HomePage = () => {
  return (
    <Layout>
      <div id="beranda">
        <HeroSection
          title="Koperasi Pegawai Telkom Malang"
          highlightText="Elevating Your Future" 
          description="Menjadi mitra terpercaya dalam meningkatkan kesejahteraan ekonomi anggota melalui layanan keuangan yang transparan, aman, dan solusi bisnis yang berkelanjutan."
          image={HeroImage}
        />
      </div>

      {/* PERUBAHAN: bg-slate-50 diganti jadi bg-[#F7F5F5] */}
      <div id="tentang-kami" className="bg-[#F7F5F5]">
        <ProfileSection />
      </div>

      {/* Pasang tombol Scroll to Top di sini */}
      <ScrollToTop />

    </Layout>
  );
};

export default HomePage;