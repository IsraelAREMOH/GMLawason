import { videoFiles } from "../constants";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const Project_scenes = () => {
  return (
    <section className="bg-ink py-24 md:py-32">
      <Container>
        <SectionHeading
          tone="dark"
          align="center"
          eyebrow="Gallery"
          heading="Training Moments"
          className="mx-auto"
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {videoFiles.map((src, index) => (
            <Reveal key={index} delay={index * 0.08}>
              <video className="w-full h-56 object-cover" controls preload="metadata">
                <source src={src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Project_scenes;
