import { useEffect, useState } from "react";
import useTestimonials from "../../hooks/useTestimonial";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const renderStars = (rating) => {
  const stars = [];
  const scaledRating = rating / 2;
  const fullStars = Math.floor(scaledRating);
  const halfStar = scaledRating % 1 !== 0;

  for (let i = 0; i < fullStars; i++) {
    stars.push(<FaStar key={i} className="text-[#00FFFF] text-sm" />);
  }

  if (halfStar) {
    stars.push(<FaStarHalfAlt key="half" className="text-[#00FFFF] text-sm" />);
  }

  while (stars.length < 5) {
    stars.push(
      <FaRegStar key={stars.length} className="text-gray-500 text-sm" />
    );
  }

  return stars;
};

const TestimonialsChat = () => {
  const { testimonials } = useTestimonials();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 3) % testimonials.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [testimonials]);

  return (
    <div className="relative w-full max-w-2xl mx-auto py-10 px-4 font-Poppins text-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 text-center mb-3">
        Apa Kata Klien Kami?
      </h2>
      <p className="text-gray-500 text-center mb-16 text-sm">
        Simak pengalaman mereka yang telah menggunakan layanan kami.
      </p>

      <AnimatePresence mode="wait">
        {testimonials.length > 0 && (
          <motion.div
            key={testimonials[currentIndex].id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col space-y-8 md:space-y-6"
          >
            {[
              testimonials[currentIndex],
              testimonials[(currentIndex + 1) % testimonials.length],
              testimonials[(currentIndex + 2) % testimonials.length],
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -100 : 100,
                  scale: 0.95,
                }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{
                  opacity: 0,
                  x: index % 2 === 0 ? -100 : 100,
                  scale: 0.95,
                }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex ${
                  index % 2 === 0 ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`relative max-w-[90%] sm:max-w-[75%] md:max-w-sm p-4 sm:p-5 rounded-xl shadow-md font-Poppins text-xs sm:text-sm ${
                    index % 2 === 0
                      ? "bg-[#3A3B3C] text-left rounded-bl-none"
                      : "bg-[#005C4B] text-right rounded-br-none"
                  }`}
                >
                  {/* Foto Klien & Nama */}
                  <div className={`absolute flex items-center gap-2 -top-8 ${index % 2 === 0 ? "left-0" : "right-0 flex-row-reverse"}`}>
                    <img
                      src={testimonial.photo}
                      alt={testimonial.client_name}
                      className="w-10 h-10 object-cover rounded-full border-2 border-slate-700 shadow-sm"
                    />
                    <div className={`flex flex-col ${index % 2 === 0 ? "items-start" : "items-end"}`}>
                      <p className="text-gray-800 text-xs font-bold">{testimonial.client_name}</p>
                      <p className="text-gray-500 text-[10px]">{testimonial.position}</p>
                    </div>
                  </div>

                  {/* Testimonial Message */}
                  <p className="mt-6 text-gray-300 leading-relaxed italic">
                    {testimonial.message}
                  </p>

                  {/* Rating */}
                  <div className="flex justify-end mt-3">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TestimonialsChat;
