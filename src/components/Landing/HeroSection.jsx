const HeroSection = ({ title, description, image }) => {
  return (
    <section className="relative w-full bg-slate-700 text-white font-Poppins overflow-visible">
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-26 sm:pt-26 lg:pt-28 pb-32 sm:pb-40 md:pb-48 lg:mb-20 md:mb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-center md:text-right md:pr-10 leading-tight">
            {title}
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-center md:text-left text-slate-200 max-w-xl mx-auto md:mx-0">
            {description}
          </p>
        </div>
      </div>

      {/* Absolute Image */}
      <img
        src={image}
        alt="Hero Image"
        className="
          absolute
          left-1/2
          bottom-0
          -translate-x-1/2
          translate-y-1/2
          w-[92%] sm:w-[85%] md:w-[75%] lg:w-[65%]
          h-48 sm:h-56 md:h-64 lg:h-80
          object-cover
          rounded-3xl
          shadow-2xl
        "
      />
    </section>
  );
};

export default HeroSection;
