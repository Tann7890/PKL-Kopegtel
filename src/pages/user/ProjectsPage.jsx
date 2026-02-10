import { useEffect, useState } from "react";
import Layout from "../../components/Layouts/UserLayout";
import useProjects from "../../hooks/useProjects";
import { useParams } from "react-router-dom";
import PageLayout from "../../components/Layouts/CardContainer";

const ProjectsPage = () => {
  const { projects } = useProjects();
  const [activeProject, setActiveProject] = useState(null);
  const { projectId } = useParams();

  useEffect(() => {
    if (projects.length > 0) {
      const project = projects.find((p) => p.id === parseInt(projectId));
      setActiveProject(project || projects[0]);
    }
  }, [projects, projectId]);

  return (
    <Layout>
      <PageLayout
        title="Our Projects"
        items={projects}
        activeItem={activeProject}
        basePath="/projects"
      />
    </Layout>
  );
};

export default ProjectsPage;
