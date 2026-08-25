import { team } from "../constants";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const TeamFrame = ({ member, delay = 0 }) => (
  <Reveal delay={delay} className="group relative overflow-hidden bg-ink aspect-square">
    <img
      src={member.image}
      alt={member.name}
      className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-700 ease-out"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />

    <div className="absolute bottom-0 left-0 p-4 md:p-6">
      <h3 className="font-display text-lg md:text-xl text-paper translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
        {member.name}
      </h3>
      <p className="text-xs md:text-sm text-paper/60 md:text-paper/0 md:group-hover:text-paper/60 max-h-6 md:max-h-0 md:group-hover:max-h-6 transition-all duration-500 mt-1">
        {member.role}
      </p>
    </div>
  </Reveal>
);

const Contact_TeamSection = () => {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Our People"
          heading="The passionate team"
          body="We're a collective of passionate visual storytellers — photographers, filmmakers, editors, strategists, and creatives — all driven by the same mission: to tell bold, beautiful stories with heart and purpose."
          className="mx-auto"
        />

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-px bg-ink/10">
          {team.map((member, index) => (
            <TeamFrame key={member.name} member={member} delay={index * 0.06} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Contact_TeamSection;
