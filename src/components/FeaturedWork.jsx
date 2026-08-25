import FAR_FROM_HOME from "../assets/FAR_FROM_HOME.png";
import DUST_TO_DREAM from "../assets/DUST_TO_DREAM.png";
import PD3 from "../assets/PD3.png";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import Button from "./ui/Button";

const work = [
  { image: FAR_FROM_HOME, title: "Far From Home", tag: "Netflix Series" },
  { image: DUST_TO_DREAM, title: "Dust to Dreams", tag: "Short Film" },
  { image: PD3, title: "Production Support", tag: "On Set" },
];

const FeaturedWork = () => {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Selected Work"
            heading="Stories we've helped bring to screen."
          />
          <Button to="/projects" variant="link" className="text-ink">
            View All Work
          </Button>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {work.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.12} className="group">
              <div className="overflow-hidden aspect-[3/4]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <h3 className="font-display text-xl text-ink">{item.title}</h3>
                <span className="text-xs uppercase tracking-widest2 text-ink/40">
                  {item.tag}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FeaturedWork;
