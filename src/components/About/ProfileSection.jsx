import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import image from "../../assets/img/history2.webp";

const ProfileSection = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <section className="bg-white text-gray-700 pt-44 pb-20 px-6 md:px-12 lg:px-20 font-Poppins overflow-hidden">
      {/* Elemen Dekoratif */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="max-w-6xl mx-auto h-full flex flex-col justify-between">
          <div className="border-t border-gray-300 w-1/4"></div>
          <div className="border-t border-gray-300 w-1/2"></div>
          <div className="border-t border-gray-300 w-1/3"></div>
        </div>
      </div>
      {/* Konten Profil */}
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        {/* Foto */}
        <div className="lg:w-1/2 w-full">
          <div className="relative">
            <img
              src={image}
              alt="Profil Perusahaan"
              className="w-full rounded-2xl shadow-xl"
            />
            <div className="absolute top-5 left-5 w-16 h-16 bg-gray-700 opacity-10 rounded-full"></div>
          </div>
        </div>

        {/* Deskripsi */}
        <div className="lg:w-1/2 w-full space-y-6">
          <h2 className="text-4xl font-extrabold text-gray-800 leading-snug">
            Profil Singkat
          </h2>
          <p className="text-md text-gray-600 leading-relaxed">
            Koperasi kami berdiri dengan semangat kebersamaan, menjembatani
            kebutuhan anggota dengan berbagai layanan finansial inovatif. Dari
            awal, kami berkomitmen menciptakan solusi keuangan yang tidak hanya
            menguntungkan secara ekonomi tetapi juga berkontribusi pada
            kesejahteraan sosial.
          </p>
          <p className="text-md text-gray-600 leading-relaxed">
            Dengan pertumbuhan pesat, kami terus beradaptasi dengan perkembangan
            zaman. Teknologi digital menjadi bagian penting dari layanan kami,
            memastikan anggota dapat mengakses berbagai fasilitas dengan mudah
            dan cepat. Hal ini menjadikan koperasi kami lebih kompetitif dan
            relevan di era modern.
          </p>
          <p className="text-md text-gray-600 leading-relaxed">
            Kami percaya bahwa kesuksesan bukan hanya tentang keuntungan, tetapi
            juga tentang dampak positif yang dihasilkan. Oleh karena itu, kami
            mengedepankan prinsip transparansi, inklusivitas, dan keberlanjutan
            dalam setiap layanan yang kami tawarkan.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
