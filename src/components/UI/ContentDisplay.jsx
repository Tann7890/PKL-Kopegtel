import { motion, AnimatePresence } from "framer-motion";

const ContentDisplay = ({ activeItem }) => {
  return (
    <div className="col-span-12 md:col-span-9 h-full flex flex-col">
      <AnimatePresence mode="wait">
        {activeItem && (
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="bg-white shadow-lg rounded-2xl overflow-hidden flex-1"
          >
            <div className="relative">
              <motion.img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-48 sm:h-64 md:h-80 object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
              <div className="p-4 md:p-6">
                <motion.h2
                  className="text-xl md:text-2xl font-semibold text-gray-800 mb-2 md:mb-3"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {activeItem.title}
                </motion.h2>
                <motion.p
                  className="text-xs md:text-sm text-gray-600 leading-relaxed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {activeItem.desc}
                </motion.p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContentDisplay;
