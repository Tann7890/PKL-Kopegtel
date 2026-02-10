import { useState, useEffect } from "react";
import { getServices } from "../services/Services/serviceService";

const useServices = () => {
  const [services, setServices] = useState([]);

  const fetchServices = async () => {
    const data = await getServices();
    setServices(data);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return { services, setServices, fetchServices };
};

export default useServices;
