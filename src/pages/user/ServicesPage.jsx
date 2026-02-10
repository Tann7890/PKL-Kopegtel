import { useEffect, useState } from "react";
import Layout from "../../components/Layouts/UserLayout";
import useServices from "../../hooks/useService";
import { useParams } from "react-router-dom";
import CardContainer from "../../components/Layouts/CardContainer";

const ServicesPage = () => {
  const { services } = useServices();
  const [activeService, setActiveService] = useState(null);
  const { serviceId } = useParams();

  useEffect(() => {
    if (services.length > 0) {
      const service = services.find((s) => s.id === parseInt(serviceId));
      setActiveService(service || services[0]);
    }
  }, [services, serviceId]);

  return (
    <Layout>
      <CardContainer
        title="Our Services"
        items={services}
        activeItem={activeService}
        basePath="/services"
      />
    </Layout>
  );
};

export default ServicesPage;
