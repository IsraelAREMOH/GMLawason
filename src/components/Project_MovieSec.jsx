import DUST_TO_DREAM from "../assets/DUST_TO_DREAM.png";
import FAR_FROM_HOME from "../assets/FAR_FROM_HOME.png";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const productions = [
  {
    poster: FAR_FROM_HOME,
    title: "Far From Home",
    synopsis:
      "Far From Home is a 2022 Nigerian young adult drama series and Netflix's first original YA series from Nigeria. Produced by Inkblot Productions, the five-part series follows Ishaya Bello, a talented teenager whose scholarship to an elite school catapults him into Nigeria's affluent world — all while a secret threatens his family's safety.",
  },
  {
    poster: DUST_TO_DREAM,
    title: "Dust to Dreams",
    synopsis:
      "Dust to Dreams is a short film directed by Idris Elba, set against the backdrop of Lagos. It follows Milli, a reserved teenager who meets her estranged father for the first time — an encounter that strains her relationship with her mother as the family grapples with unresolved history and hopes for reconciliation.",
  },
];

const Project_MovieSec = () => {
  return (
    <section className="bg-ink py-24 md:py-32">
      <Container>
        <SectionHeading
          tone="dark"
          eyebrow="Selected Productions"
          heading="Productions we've contributed to"
          body="A look at the moments we captured, the stories we shaped, and the voices we amplified alongside the wider production teams behind them."
        />

        <div className="mt-16 space-y-20">
          {productions.map((p, index) => (
            <Reveal
              key={p.title}
              direction={index % 2 === 0 ? "left" : "right"}
              className={`flex flex-col lg:flex-row items-center gap-10 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="w-full sm:w-72 lg:w-80 flex-shrink-0">
                <img
                  src={p.poster}
                  alt={`${p.title} poster`}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div>
                <h3 className="font-display text-2xl text-paper mb-4">{p.title}</h3>
                <p className="text-paper/60 text-sm leading-relaxed">{p.synopsis}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Project_MovieSec;
