import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const VisionMissionSection = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <section className="bg-white text-gray-700 font-Poppins py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-20">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-14">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3">
          Vision and Mission
        </h2>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
          Kami berkomitmen untuk menciptakan masa depan yang lebih baik melalui
          inovasi, integritas, dan keberlanjutan yang berdampak bagi semua.
        </p>
      </div>

      {/* Vision */}
      <div className="max-w-5xl mx-auto grid grid-cols-2 gap-4 sm:gap-8 md:gap-12 mb-10 sm:mb-14 items-center">
        <div>
          <h3 className="text-lg sm:text-xl md:text-3xl font-bold text-gray-800 italic mb-2 sm:mb-4">
            Vision
          </h3>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
            Menjadi koperasi unggulan yang tidak hanya menyediakan layanan
            finansial terbaik, tetapi juga menjadi pusat inovasi dan solusi
            ekonomi yang berkelanjutan. Kami berkomitmen menciptakan
            kesejahteraan bagi anggota dan masyarakat.
          </p>
        </div>

        <div className="bg-gray-50 p-3 sm:p-5 md:p-8 rounded-lg sm:rounded-xl shadow-sm">
          <p className="text-xs sm:text-sm md:text-base text-gray-700 italic font-medium leading-relaxed">
            &#10077; Kami ingin menciptakan perubahan nyata melalui koperasi
            yang modern, inovatif, dan mampu bersaing secara nasional maupun
            global. &#10078;
          </p>
        </div>
      </div>

      {/* Mission */}
      <div className="max-w-5xl mx-auto grid grid-cols-2 gap-4 sm:gap-8 md:gap-12 items-center">
        <div>
          <h3 className="text-lg sm:text-xl md:text-3xl font-bold text-gray-800 italic mb-2 sm:mb-4">
            Mission
          </h3>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
            Menyediakan layanan keuangan yang adaptif dan inovatif untuk
            mendukung pertumbuhan ekonomi berbasis koperasi, membangun ekosistem
            bisnis yang inklusif, berdaya saing, dan berkelanjutan.
          </p>
        </div>

        <div className="bg-gray-50 p-3 sm:p-5 md:p-8 rounded-lg sm:rounded-xl shadow-sm">
          <p className="text-xs sm:text-sm md:text-base text-gray-700 italic font-medium leading-relaxed">
            &#10077; Setiap langkah kami diambil untuk mewujudkan koperasi
            modern yang berorientasi pada kesejahteraan bersama. &#10078;
          </p>
        </div>
      </div>
    </section>
  );
};

export default VisionMissionSection;
