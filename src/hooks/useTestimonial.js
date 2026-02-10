import { useState, useEffect } from "react";
import { getTestimonials } from "../services/Testimonials/testimonialService";

const useTestimonials = () => {
  const [testimonials, setTestimonials] = useState([]);

  const fetchTestimonials = async () => {
    const data = await getTestimonials();
    setTestimonials(data);
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  return { testimonials, setTestimonials, fetchTestimonials };
};

export default useTestimonials;
