import Layout from "../../components/Layouts/UserLayout";
import HeroSection from "../../components/Landing/HeroSection";
import Statistics from "../../components/Landing/Statistics";
import HistorySection from "../../components/Landing/HistorySection";
import TestimonialsCarousel from "../../components/Landing/TestimonialCorousel";
import NewsCarousel from "../../components/Landing/NewsCarousel";
import AdsBanner from "../../components/Ads/AdsBanner";
import HeroImage from "../../assets/img/hero.jpg";

const HomePage = () => {
  return (
    <Layout>
      <AdsBanner />
      <HeroSection
        title="Koperasi Pegawai Telkom Malang : Elevating Your Future"
        description="Labore dolor ad cupidatat aute est do consequat esse. Aliqua anim aute deserunt dolor consectetur consequat duis consequat reprehenderit et aliqua aliqua."
        image={HeroImage}
      />
      <Statistics />
      <HistorySection />
      <NewsCarousel />
      <TestimonialsCarousel />
    </Layout>
  );
};

export default HomePage;
