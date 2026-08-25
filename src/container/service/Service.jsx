import Service_courseSection from "../../components/Service_courseSection";
import Service_trainingTestimo from "../../components/Service_trainingTestimo";
import Service_TainingSection from "../../components/Service_TainingSection";
import PageHeader from "../../components/ui/PageHeader";

const Service = () => {
  return (
    <>
      <PageHeader
        heading="Training & consultation for modern storytellers."
        background="network"
      />

      <Service_TainingSection />
      <Service_courseSection />
      <Service_trainingTestimo />
    </>
  );
};

export default Service;
