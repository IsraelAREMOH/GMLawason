import PHOTO_2 from "../assets/PHOTO_2.jpg";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ContactButton from "./contactButton";

const About_studioLighting = () => {
  return (
    <section className="bg-ink py-24 md:py-32">
      <Container>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal direction="left">
            <img
              src={PHOTO_2}
              alt="Studio lighting setup"
              className="w-full h-[450px] object-cover"
            />
          </Reveal>

          <Reveal direction="right">
            <SectionHeading tone="dark" eyebrow="Our Craft" heading="Studio Lighting" />
            <p className="mt-8 text-paper/70 leading-relaxed">
              Lighting isn't just about visibility — it's about creating
              mood, shaping emotion, and defining the story. At GM Lawason
              Studios, we treat lighting as an art form and technical
              foundation, using professional-grade equipment to sculpt each
              scene with precision.
            </p>
            <p className="mt-5 text-paper/70 leading-relaxed">
              Whether it's a cinematic shoot, portrait session, product
              campaign, or music video, our lighting setups are tailored to
              bring out the best in every subject and setting — soft,
              dramatic, or dynamic, using tools like softboxes, spotlights,
              RGB lights, and diffusion panels.
            </p>
            <p className="mt-5 text-paper/70 leading-relaxed">
              Our studio is designed for full control — no surprises, just
              consistency and creativity, so your visuals come out looking
              exactly as envisioned.
            </p>
            <div className="mt-8">
              <ContactButton />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

export default About_studioLighting;
