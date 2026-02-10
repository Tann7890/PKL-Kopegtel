import { useState, useEffect } from "react";
import { getAwards } from "../services/Awards/AwardService";

const useAwards = () => {
  const [awards, setAwards] = useState([]);

  const fetchAwards = async () => {
    const data = await getAwards();
    setAwards(data);
  };

  useEffect(() => {
    fetchAwards();
  }, []);

  return { awards, setAwards, fetchAwards };
};

export default useAwards;
