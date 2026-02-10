import { useState, useEffect, useRef } from "react";
import historyImage1 from "../../assets/img/history1.webp";
import historyImage2 from "../../assets/img/history2.webp";
import historyImage3 from "../../assets/img/history3.webp";

const historyData = [
  { year: "1925", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.", image: historyImage1 },
  { year: "1955", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.", image: historyImage2 },
  { year: "1980", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.", image: historyImage3 },
  { year: "1995", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.", image: historyImage1 },
  { year: "2010", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.", image: historyImage2 },
  { year: "2023", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.", image: historyImage3 },
];

const HistorySection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const yearRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setFade(false);

            setTimeout(() => {
              setActiveIndex(index);
              setFade(true);
            }, 150);
          }
        });
      },
      {
        root: null,
        threshold: 0.3,
        rootMargin: "-40% 0px -40% 0px",
      }
    );

    yearRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative px-4 sm:px-8 md:px-20 lg:px-40 py-20 font-Poppins">
      <div className="relative grid grid-cols-2 gap-10">
        {/* Timeline Line */}
        <div className="absolute left-1 top-26  bottom-46 sm:bottom-32 w-[3px] bg-gray-300" />

        {/* LEFT — TEXT */}
        <div className="space-y-12">
          <h2 className="text-2xl  sm:text-2xl md:text-3xl font-bold text-gray-800">
            Our History
          </h2>

          {historyData.map((item, index) => (
            <div
              key={index}
              data-index={index}
              ref={(el) => (yearRefs.current[index] = el)}
              className="relative pl-8"
            >
              {/* Dot */}
              <div
                className={`absolute left-[-1px] top-2 w-3 h-3 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "bg-blue-600 scale-125"
                    : "bg-gray-400"
                }`}
              />

              <h3
                className={`text-base sm:text-lg md:text-xl font-semibold transition-colors ${
                  activeIndex === index
                    ? "text-blue-600"
                    : "text-gray-700"
                }`}
              >
                {item.year}
              </h3>

              <p className="mt-2 text-[10px] sm:text-sm md:text-base text-gray-600 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* RIGHT — STICKY IMAGE */}
        <div className="relative">
          <div className="sticky top-38 flex justify-center">
            <div className="relative w-full max-w-xs  sm:max-w-sm md:max-w-md lg:max-w-lg">
              <img
                src={historyData[activeIndex].image}
                alt={historyData[activeIndex].year}
                className={`w-full min-h-[200px] object-cover rounded-lg shadow-lg transition-opacity duration-500 ease-in-out ${
                  fade ? "opacity-100" : "opacity-0"
                }`}
              />

              {/* Year Badge */}
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow">
                <span className="text-xs sm:text-sm font-bold text-blue-600">
                  {historyData[activeIndex].year}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HistorySection;
