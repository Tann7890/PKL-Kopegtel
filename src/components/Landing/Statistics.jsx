import Counter from "./useCounter";
import { motion } from "framer-motion";

const Statistics = () => {
  const stats = [
    { target: 250, label: "Employees" },
    { target: 5000, label: "Members" },
    { target: 120, label: "Completed Projects" },
    { target: 15, label: "Awards Won" },
  ];

  return (
    <div className="px-6 md:px-20 lg:px-40 pt-30 md:pt-40 font-Poppins">
      <section>
        <div className="container mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-5">
            Our Achievements
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="bg-white p-4 md:p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
              >
                <h3 className="text-3xl md:text-4xl font-bold text-slate-700">
                  <Counter target={stat.target} />
                </h3>
                <p className="text-sm md:text-base text-gray-600">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Statistics;
