import { useEffect, useState } from "react";

const useItemsPerSlide = () => {
  const [items, setItems] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 768) setItems(1);
      else if (window.innerWidth < 1024) setItems(2);
      else setItems(3);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return items;
};

export default useItemsPerSlide;
