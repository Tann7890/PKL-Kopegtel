import image from "../../assets/img/history2.webp";

const CoreValuesSection = () => {
  return (
    <section
      className="
        relative bg-white text-gray-700
        pt-16 sm:pt-20
        pb-16 sm:pb-20
        px-5 sm:px-6 md:px-12 lg:px-20
        font-Poppins overflow-hidden
      "
    >
      {/* Decorative lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="max-w-6xl mx-auto h-full flex flex-col justify-between">
          <div className="border-t border-gray-300 w-1/4"></div>
          <div className="border-t border-gray-300 w-1/2"></div>
          <div className="border-t border-gray-300 w-1/3"></div>
        </div>
      </div>

      {/* Content */}
      <div
        className="
          relative max-w-6xl mx-auto
          grid grid-cols-1 lg:grid-cols-2
          gap-10 sm:gap-12 lg:gap-16
          items-center
        "
      >
        {/* Text */}
        <div className="space-y-5 sm:space-y-6 order-2 lg:order-1">
          <h2
            className="
              text-2xl sm:text-3xl md:text-4xl
              font-extrabold text-gray-800
              leading-snug
              text-center lg:text-left
            "
          >
            Nilai Inti Kami
          </h2>

          <p
            className="
              text-sm sm:text-base
              text-gray-600
              leading-relaxed
              text-center lg:text-left
            "
          >
            Kami percaya bahwa nilai-nilai inti yang kuat adalah fondasi dari
            keberhasilan jangka panjang. Prinsip-prinsip ini membimbing setiap
            langkah kami dalam melayani anggota dan komunitas.
          </p>

          {/* Core Values Cards */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {coreValues.map((item) => (
              <div
                key={item.title}
                className="
                  bg-white shadow-md sm:shadow-lg
                  rounded-xl
                  p-4 sm:p-6
                  text-center
                  transition-transform duration-300
                  hover:-translate-y-1
                "
              >
                <h3 className="text-sm sm:text-base font-semibold text-gray-800 mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="relative order-1 lg:order-2">
          <img
            src={image}
            alt="Core Values"
            className="
              w-full
              rounded-xl sm:rounded-2xl
              shadow-lg sm:shadow-xl
              object-cover
            "
          />
          <div
            className="
              absolute top-4 left-4 sm:top-5 sm:left-5
              w-12 h-12 sm:w-16 sm:h-16
              bg-gray-700 opacity-10
              rounded-full
            "
          />
        </div>
      </div>
    </section>
  );
};

const coreValues = [
  {
    title: "Integritas",
    desc: "Kami menjunjung tinggi transparansi dan etika dalam setiap keputusan.",
  },
  {
    title: "Kolaborasi",
    desc: "Kerja sama adalah kunci pertumbuhan bersama dan keberlanjutan bisnis.",
  },
  {
    title: "Inovasi",
    desc: "Kami terus berkembang dengan solusi kreatif dan teknologi terbaru.",
  },
  {
    title: "Keberlanjutan",
    desc: "Kami berkomitmen menciptakan dampak positif bagi masyarakat dan lingkungan.",
  },
];

export default CoreValuesSection;
