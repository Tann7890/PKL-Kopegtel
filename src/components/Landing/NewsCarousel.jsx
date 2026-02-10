import { useState } from "react";
import useBlogPosts from "../../hooks/useBlogPost";
import useItemsPerSlide from "../../hooks/useItemsPerSlide";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const NewsCarousel = () => {
  const { blogPosts } = useBlogPosts();
  const rawItemsPerSlide = useItemsPerSlide();
  const itemsPerSlide = Math.max(2, rawItemsPerSlide);
  const [currentIndex, setCurrentIndex] = useState(0);

  const totalPages = Math.ceil(blogPosts.length / itemsPerSlide);
  const currentPage = Math.floor(currentIndex / itemsPerSlide);

  return (
    <section className="font-Poppins max-w-6xl mx-auto py-16 px-4 md:px-6">
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900">
          Berita Terbaru
        </h2>
        <p className="text-gray-600 mt-2 text-sm">
          Baca informasi terkini dan menarik dari kami.
        </p>
      </div>

      <div className="overflow-hidden">
        <div className="grid gap-6 grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {blogPosts
              .slice(
                currentPage * itemsPerSlide,
                currentPage * itemsPerSlide + itemsPerSlide
              )
              .map((post) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-40 object-cover"
                  />

                  <div className="p-4 md:p-5 flex flex-col flex-1">
                    <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-xs md:text-sm text-gray-600 line-clamp-3 mb-4">
                      {post.content}
                    </p>

                    <Link
                      to={`/blog/${post.slug}`}
                      className="mt-auto text-xs md:text-sm font-medium text-blue-600 hover:underline"
                    >
                      Baca Selengkapnya →
                    </Link>
                  </div>
                </motion.article>
              ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index * itemsPerSlide)}
            aria-label={`Slide ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentPage === index
                ? "w-6 bg-slate-800"
                : "w-2 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default NewsCarousel;
