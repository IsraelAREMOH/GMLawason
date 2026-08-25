import Reveal from "./Reveal";
import FluidParticles from "./FluidParticles";
import GenerativeNetwork from "./GenerativeNetwork";

const BACKGROUNDS = {
  particles: FluidParticles,
  network: GenerativeNetwork,
};

const PageHeader = ({ image, eyebrow, heading, alt, background }) => {
  const Backdrop = !image ? BACKGROUNDS[background] : null;

  return (
    <section
      className={`relative bg-ink overflow-hidden ${
        image ? "h-[75vh] min-h-[480px]" : "h-[60vh] min-h-[460px]"
      }`}
    >
      {image && (
        <>
          <img
            src={image}
            alt={alt}
            className="absolute inset-0 w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
        </>
      )}
      {Backdrop && <Backdrop />}
      <div className="relative h-full max-w-content mx-auto px-6 md:px-10 lg:px-16 flex flex-col justify-end pb-16 md:pb-20">
        <Reveal onView={false}>
          {eyebrow && (
            <span className="text-xs font-semibold uppercase tracking-widest2 text-ember">
              {eyebrow}
            </span>
          )}
          <h1
            className={`font-display leading-[0.95] text-paper max-w-4xl ${
              eyebrow ? "mt-4" : ""
            } ${image ? "text-6xl sm:text-7xl md:text-8xl" : "text-5xl sm:text-6xl md:text-7xl"}`}
          >
            {heading}
          </h1>
        </Reveal>
      </div>
    </section>
  );
};

export default PageHeader;
