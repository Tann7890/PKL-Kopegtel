import { useState, useEffect } from "react";
import { getProjects } from "../services/Projects/projectService";

const useProjects = () => {
  const [projects, setProjects] = useState([]);

  const fetchProjects = async () => {
    const data = await getProjects();
    setProjects(data);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return { projects, setProjects, fetchProjects };
};

export default useProjects;
