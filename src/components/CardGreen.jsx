import PHOTO_11 from "../assets/PHOTO_11.jpg";
import Reveal from "./ui/Reveal";
import Button from "./ui/Button";

const CardGreen = () => {
  return (
    <section className="bg-paper">
      <div className="grid lg:grid-cols-2">
        <Reveal direction="left" className="h-72 lg:h-auto">
          <img
            src={PHOTO_11}
            alt="A photographer at work in the studio"
            className="w-full h-full object-cover"
          />
        </Reveal>

        <Reveal
          direction="right"
          className="bg-forest text-paper flex items-center"
        >
          <div className="p-10 md:p-16 max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-widest2 text-paper/70">
              People We Serve
            </span>
            <h2 className="font-display text-3xl md:text-4xl leading-tight mt-3">
              We're here for the dreamers, the doers, and the storytellers.
            </h2>
            <p className="mt-6 text-paper/80 leading-relaxed">
              Whether you're an independent creative, a brand, or a
              production team, we provide the tools, space, and expertise to
              help you shine — photographers &amp; filmmakers, content
              creators &amp; influencers, agencies &amp; brands, musicians
              &amp; podcasters, students &amp; educators in media.
            </p>
            <p className="mt-4 text-paper/80">
              Wherever you are in your creative journey, we meet you there.
            </p>
            <div className="mt-8">
              <Button to="/about" variant="inverse">
                Discover More
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CardGreen;
