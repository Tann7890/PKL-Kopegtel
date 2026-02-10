import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";

const useCounter = ({ target }) => {
  const controls = useAnimation();
  const [count, setCount] = useState(0);

  useEffect(() => {
    controls.start({
      count: target,
      transition: { duration: 2, ease: "easeOut" },
    });
  }, [controls, target]);

  return (
    <motion.span
      animate={controls}
      initial={{ count: 0 }}
      onUpdate={(latest) => setCount(Math.floor(latest.count))}
    >
      {count}+
    </motion.span>
  );
};

export default useCounter;
