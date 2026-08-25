import PD1 from "../assets/PD1.png";
import PD2 from "../assets/PD2.png";
import PD3 from "../assets/PD3.png";
import PD4 from "../assets/PD4.png";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const Project_SupportSec = () => {
  const images = [PD2, PD1, PD3, PD4];

  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Behind The Scenes"
          heading="Production Support"
          body="From pre-production to final cut, we support creative teams with technical expertise, crew, and infrastructure."
          className="mx-auto"
        />

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-2">
          {images.map((src, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <img
                src={src}
                alt={`Production support ${index + 1}`}
                className="w-full h-64 object-cover"
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Project_SupportSec;
