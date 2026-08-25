import Reveal from "./ui/Reveal";

const Statement = () => {
  return (
    <section className="bg-paper py-28 md:py-40">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <Reveal>
          <p className="font-display italic text-4xl sm:text-5xl md:text-7xl leading-[1.15] text-ink">
            Your vision. <span className="text-forest">Our lens.</span>
            <br />
            Unforgettable results.
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default Statement;
