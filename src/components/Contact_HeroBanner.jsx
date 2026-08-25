import Team1 from "../assets/Team1.png";
import { useState } from "react";
import { X } from "lucide-react";
import Contact_FormSection from "./Contact_FormSection";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";

const Contact_HeroBanner = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <section className="relative h-[70vh] min-h-[480px] bg-ink">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${Team1})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />

      <div className="relative h-full max-w-content mx-auto px-6 md:px-10 lg:px-16 flex flex-col items-center justify-center text-center">
        <Reveal onView={false}>
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl leading-[0.95] text-paper max-w-3xl">
            Creativity is a team effort.
          </h1>
          <p className="mt-6 text-paper/70 max-w-2xl mx-auto leading-relaxed">
            Meet the talented creatives behind GM Lawason Studios — a
            dynamic team of directors, editors, photographers, and sound
            engineers who make the magic happen.
          </p>
          <div className="mt-8">
            <Button variant="primary" onClick={openModal}>
              Book a Session
            </Button>
          </div>
        </Reveal>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-ink/80 flex items-center justify-center px-4">
          <div className="bg-paper w-full max-w-4xl max-h-[90vh] overflow-y-auto relative shadow-2xl">
            <button
              onClick={closeModal}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 text-paper bg-ink/60 hover:bg-ink p-2"
            >
              <X size={18} />
            </button>
            <Contact_FormSection />
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact_HeroBanner;
