import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import BtnCenter from "./BtnCenter";

const Project_TrainingSec = () => {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Watch"
          heading="Training & Consultation"
          body="Practical, creative training built for modern storytellers. Learn from professionals, gain hands-on experience, and level up your craft in a space that inspires growth."
          className="mx-auto"
        />

        <Reveal className="mt-14 w-full aspect-video max-w-4xl mx-auto">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/jPoHgzTeL8s?si=ufrGPEqVaZfmluEb"
            title="GM Lawason Studios training video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </Reveal>

        <BtnCenter />
      </Container>
    </section>
  );
};

export default Project_TrainingSec;
