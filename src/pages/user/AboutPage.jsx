import Layout from "../../components/Layouts/UserLayout";
import HeroSection from "../../components/Landing/HeroSection";
import HeroImage from "../../assets/img/hero.jpg";
import VisionMissionSection from "../../components/About/VisionMissionSection";
import ProfileSection from "../../components/About/ProfileSection";
import ManagementStructure from "../../components/About/ManagementStructure";
import CoreValuesSection from "../../components/About/CoreValue";

const AboutPage = () => {
  return (
    <Layout>
      <HeroSection
        title="Koperasi Pegawai Telkom Malang : Elevating Your Future"
        description="Labore dolor ad cupidatat aute est do consequat esse. Aliqua anim aute deserunt dolor consectetur consequat duis consequat reprehenderit et aliqua aliqua."
        image={HeroImage}
      />
      <ProfileSection />
      <CoreValuesSection />
      <VisionMissionSection />
      <ManagementStructure />
    </Layout>
  );
};

export default AboutPage;
