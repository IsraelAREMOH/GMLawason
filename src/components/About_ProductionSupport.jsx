import PHOTO_27 from "../assets/PHOTO_27.jpg";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ContactButton from "./contactButton";

const About_ProductionSupport = () => {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal direction="left">
            <SectionHeading eyebrow="Our Craft" heading="Production Support" />
            <p className="mt-8 text-ink/70 leading-relaxed">
              Behind every successful production is a backbone of solid
              support — and that's exactly what we provide. From
              pre-production planning to on-set execution and post-wrap
              logistics, GM Lawason Studios offers hands-on support to bring
              your vision to life with efficiency and excellence.
            </p>
            <p className="mt-5 text-ink/70 leading-relaxed">
              Our team assists with everything from crew coordination and
              location sourcing to equipment management, lighting setup, and
              sound design — an extension of your creative team, ensuring no
              detail is overlooked.
            </p>
            <p className="mt-5 text-ink/70 leading-relaxed">
              Whether you're shooting a feature, a campaign, or a quick-turn
              content series, we're the reliable crew behind your crew.
            </p>
            <div className="mt-8">
              <ContactButton />
            </div>
          </Reveal>
          <Reveal direction="right" className="flex flex-col">
            <img
              src={PHOTO_27}
              alt="Production crew on set"
              className="w-full h-[450px] object-cover"
            />
            <div className="h-2 mt-2 bg-forest w-full" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

export default About_ProductionSupport;
