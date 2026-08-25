import PHOTO_38 from "../assets/PHOTO_38.jpg";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import Button from "./ui/Button";

const Service_TainingSection = () => {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal direction="left">
            <SectionHeading eyebrow="Overview" heading="About Our Training" />
            <p className="mt-8 text-ink/70 leading-relaxed">
              At GM Lawason Studios, we don't just teach — we transform
              passion into mastery. Our training programs are built for
              creatives who want more than theory — they want real-world
              skills, hands-on practice, and expert mentorship.
            </p>
            <p className="mt-5 text-ink/70 leading-relaxed">
              Whether you're stepping into the world of photography,
              filmmaking, audio production, or content creation, our goal is
              simple: to equip you with everything you need to grow
              confidently, create fearlessly, and succeed professionally.
              Join a community that nurtures creativity, celebrates
              progress, and pushes you towards your full potential.
            </p>
            <div className="mt-8">
              <Button to="/contact" variant="primary">
                Contact Us
              </Button>
            </div>
          </Reveal>
          <Reveal direction="right">
            <img
              src={PHOTO_38}
              alt="Training session at GM Lawason Studios"
              className="w-full h-[450px] object-cover"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

export default Service_TainingSection;
