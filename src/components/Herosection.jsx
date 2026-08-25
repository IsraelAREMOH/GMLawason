import { useState } from "react";
import { slides } from "../constants";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import Contact_FormSection from "./Contact_FormSection";
import Button from "./ui/Button";
import { X } from "lucide-react";

const Herosection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [active, setActive] = useState(0);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <section className="relative w-full h-screen min-h-[640px] bg-ink overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 6500, disableOnInteraction: false }}
        onSlideChange={(swiper) => setActive(swiper.realIndex)}
        loop
        className="w-full h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="w-full h-full bg-gradient-to-t from-ink via-ink/20 to-ink/10" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="absolute inset-x-0 bottom-0 z-10 pb-16 md:pb-20">
        <div className="max-w-content mx-auto px-6 md:px-10 lg:px-16">
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.95] text-paper max-w-4xl">
            {slides[0].title}
          </h1>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
            <p className="text-paper/70 max-w-sm text-sm leading-relaxed">
              {slides[0].subtitle}
            </p>

            <div className="flex items-center gap-8">
              <span className="font-display text-paper/80 text-sm tabular-nums">
                0{active + 1} <span className="text-paper/30">/ 0{slides.length}</span>
              </span>
              <Button variant="link" onClick={openModal} className="text-paper">
                Book a Session
              </Button>
            </div>
          </div>
        </div>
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

export default Herosection;
