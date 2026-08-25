import Photographer from "../assets/photographer.jpg";
import pixel_40 from "../assets/pixel_40.jpg";
import black from "../assets/black.jpg";
import young from "../assets/young.jpg";
import ContactButton from "./contactButton";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const About_photoStudio = () => {
  return (
    <section className="w-full bg-paper py-24 md:py-32">
      <Container>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal direction="left">
            <SectionHeading eyebrow="Our Space" heading="Photography Studio" />
            <p className="mt-8 text-ink/70 leading-relaxed">
              Our photography studio is built for creators who want more than
              just a space — we turn moments into masterpieces. Specializing
              in high-quality photography and cinematography, we blend
              creativity with technical excellence to bring your vision to
              life.
            </p>
            <p className="mt-5 text-ink/70 leading-relaxed">
              With a passion for storytelling and cutting-edge equipment, we
              deliver stunning visuals that captivate and inspire. Whether
              it's a brand project, event, or personal shoot, we ensure every
              frame tells a story worth remembering.
            </p>
            <p className="mt-5 text-ink/70 leading-relaxed">
              Whether you're a brand, photographer, or content creator, this
              is the space where standout visuals come to life.
            </p>
            <div className="mt-8">
              <ContactButton />
            </div>
          </Reveal>

          <Reveal direction="right" className="flex flex-col">
            <div className="grid grid-cols-2 gap-2">
              {[Photographer, pixel_40, black, young].map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt="Inside GM Lawason Studios' photography space"
                  className="object-cover w-full h-48"
                />
              ))}
            </div>
            <div className="w-full h-2 bg-forest mt-2" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

export default About_photoStudio;
