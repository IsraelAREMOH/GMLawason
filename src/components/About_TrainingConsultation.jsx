import PHOTO_25 from "../assets/PHOTO_25.jpg";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ContactButton from "./contactButton";

const About_TrainingConsultation = () => {
  return (
    <section className="bg-ink py-24 md:py-32">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal direction="right" className="lg:order-2">
            <SectionHeading tone="dark" eyebrow="Our Craft" heading="Training & Consultation" />
            <p className="mt-8 text-paper/70 leading-relaxed">
              We believe that creativity thrives in a community of learning.
              That's why we offer dynamic training and one-on-one
              consultation services tailored to emerging talents, creative
              teams, and growing brands.
            </p>
            <p className="mt-5 text-paper/70 leading-relaxed">
              Through hands-on workshops, studio masterclasses, and guided
              mentorship sessions, we empower aspiring filmmakers,
              podcasters, and photographers with the tools, techniques, and
              confidence to elevate their craft.
            </p>
            <p className="mt-5 text-paper/70 leading-relaxed">
              Our consultations are personalized and practical — from
              content strategy and script development to gear selection and
              post-production workflows.
            </p>
            <div className="mt-8">
              <ContactButton />
            </div>
          </Reveal>
          <Reveal direction="left" className="lg:order-1">
            <img
              src={PHOTO_25}
              alt="Training workshop at GM Lawason Studios"
              className="w-full h-[450px] object-cover"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

export default About_TrainingConsultation;
