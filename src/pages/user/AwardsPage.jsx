import { useEffect, useState } from "react";
import Layout from "../../components/Layouts/UserLayout";
import useAwards from "../../hooks/useAward";
import { useParams } from "react-router-dom";
import PageLayout from "../../components/Layouts/CardContainer";

const AwardsPage = () => {
  const { awards } = useAwards();
  const [activeAward, setActiveAward] = useState(null);
  const { awardId } = useParams();

  useEffect(() => {
    if (awards.length > 0) {
      const award = awards.find((a) => a.id === parseInt(awardId));
      setActiveAward(award || awards[0]);
    }
  }, [awards, awardId]);

  return (
    <Layout>
      <PageLayout
        title="Our Awards"
        items={awards}
        activeItem={activeAward}
        basePath="/awards"
      />
    </Layout>
  );
};

export default AwardsPage;
