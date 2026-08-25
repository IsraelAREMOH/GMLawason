import About_Podcast from "../../components/About_Podcast";
import About_filmaking from "../../components/About_filmaking";
import About_studioLighting from "../../components/About_studioLighting";
import About_ProductionSupport from "../../components/About_ProductionSupport";
import TestimonialCard from "../../components/testimonialCard";
import About_photoStudio from "../../components/About_photoStudio";
import About_TrainingConsultation from "../../components/About_TrainingConsultation";
import PageHeader from "../../components/ui/PageHeader";

const About = () => {
  return (
    <>
      <PageHeader
        heading="Passion, delivered in excellence."
        background="particles"
      />

      <About_photoStudio />
      <About_Podcast />
      <About_filmaking />
      <About_studioLighting />
      <About_ProductionSupport />
      <About_TrainingConsultation />
      <TestimonialCard />
    </>
  );
};

export default About;
