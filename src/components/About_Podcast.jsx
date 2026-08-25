import PHOTO_33 from "../assets/PHOTO_33.jpg";
import PHOTO_19 from "../assets/PHOTO_19.jpg";
import PHOTO_20 from "../assets/PHOTO_20.jpg";
import PHOTO_36 from "../assets/PHOTO_36.jpg";
import famous from "../assets/famous.jpg";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ContactButton from "./contactButton";

const About_Podcast = () => {
  return (
    <section className="bg-ink py-24 md:py-32">
      <Container>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal direction="left" className="grid grid-cols-[1fr_0.6fr] gap-2">
            <img src={PHOTO_19} alt="Podcast studio setup" className="w-full h-40 object-cover" />
            <img src={PHOTO_20} alt="Podcast recording session" className="w-full h-full object-cover row-span-2" />
            <img src={PHOTO_33} alt="Podcast host at the microphone" className="w-full h-64 object-cover" />
            <div className="col-span-2 grid grid-cols-[0.4fr_1.6fr] gap-2">
              <img src={famous} alt="Guest recording" className="w-full h-40 object-cover" />
              <img src={PHOTO_36} alt="Podcast production" className="w-full h-40 object-cover" />
            </div>
          </Reveal>

          <Reveal direction="right">
            <SectionHeading tone="dark" eyebrow="Our Space" heading="Podcast Studio" />
            <p className="mt-8 text-paper/70 leading-relaxed">
              Step into a space where voices come alive and ideas echo far
              beyond the room. Our podcast studio is built for creators who
              demand quality — whether you're recording an intimate
              conversation, hosting a panel, or launching a full audio
              series. With industry-grade microphones, acoustic treatment,
              and a controlled recording environment, we offer a
              professional sound experience tailored to your style.
            </p>
            <p className="mt-5 text-paper/70 leading-relaxed">
              Whether you're an influencer, storyteller, coach, or a creative
              brand, we support every stage of your production journey —
              from setup and scripting to recording and post-editing. Here,
              your voice doesn't just get heard — it makes an impact.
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

export default About_Podcast;
