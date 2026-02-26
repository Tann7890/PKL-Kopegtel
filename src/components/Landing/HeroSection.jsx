const HeroSection = ({ title, highlightText, description, image }) => {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center font-Poppins overflow-hidden">
      {/* Background Image (Gambar Latar Belakang Penuh) */}
      <div className="absolute inset-0 z-0">
        <img
          src={image}
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        {/* Lapisan Hitam Transparan (Overlay) agar teks putih tetap terbaca */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-800/50 to-transparent"></div>
      </div>

      {/* Konten Teks di Atas Gambar */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pt-20">
        <div className="max-w-2xl text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4 text-white">
            {title} <br />
            {/* Teks yang di-highlight berwarna merah */}
            {highlightText && (
              <span className="text-[#9b151e]">{highlightText}</span>
            )}
          </h1>

          <p className="text-base sm:text-lg text-slate-200 mt-6 max-w-lg leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;