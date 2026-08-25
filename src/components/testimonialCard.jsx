import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "../constants";
import Container from "./ui/Container";

const TestimonialCard = () => {
  const [swiper, setSwiper] = useState(null);
  const [active, setActive] = useState(0);

  return (
    <section className="w-full bg-ink py-24 md:py-32">
      <Container className="max-w-4xl">
        <span className="block text-center text-xs font-semibold uppercase tracking-widest2 text-ember mb-2">
          Client Testimonials
        </span>

        <div className="relative">
          <span className="block text-center font-display italic text-ember/20 text-[6rem] leading-none select-none">
            &ldquo;
          </span>

          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 6000, disableOnInteraction: false }}
            onSwiper={setSwiper}
            onSlideChange={(s) => setActive(s.realIndex)}
            className="w-full -mt-10"
          >
            {testimonials.map((t, index) => (
              <SwiperSlide key={index}>
                <div className="text-center space-y-8 px-4">
                  <p className="font-display text-2xl md:text-4xl leading-snug text-paper max-w-3xl mx-auto">
                    {t.text}
                  </p>
                  <p className="text-sm text-paper/50 tracking-wide uppercase">{t.name}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="mt-12 flex items-center justify-center gap-8">
          <button
            aria-label="Previous testimonial"
            onClick={() => swiper?.slidePrev()}
            className="text-paper/40 hover:text-paper transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <span className="font-display text-sm text-paper/60 tabular-nums">
            0{active + 1} <span className="text-paper/30">/ 0{testimonials.length}</span>
          </span>
          <button
            aria-label="Next testimonial"
            onClick={() => swiper?.slideNext()}
            className="text-paper/40 hover:text-paper transition-colors"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </Container>
    </section>
  );
};

export default TestimonialCard;
