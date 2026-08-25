import { TrainingTestimonial } from "../constants";
import { videoFiles2 } from "../constants";
import { motion } from "framer-motion";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";

const testimonialVariants = (isEven) => ({
  hidden: { opacity: 0, x: isEven ? -60 : 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
});

const Service_trainingTestimo = () => {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeading align="center" eyebrow="Students" heading="Testimonials" className="mx-auto" />

        <div className="mt-16 space-y-12 max-w-3xl mx-auto">
          {TrainingTestimonial.map((t, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                className={`flex items-start gap-5 text-left border-b border-ink/10 pb-10 ${
                  isEven ? "flex-row-reverse text-right" : "flex-row"
                }`}
                variants={testimonialVariants(isEven)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-20 h-20 rounded-full flex-shrink-0 object-cover"
                />
                <div>
                  <p className="text-ink/70 leading-relaxed">{t.text}</p>
                  <p className="font-display italic mt-3 text-ink">{t.name}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-28">
          <SectionHeading align="center" eyebrow="Gallery" heading="Training Moments" className="mx-auto" />

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {videoFiles2.map((src, index) => (
              <video
                key={index}
                className="w-full h-56 object-cover"
                controls
                preload="metadata"
              >
                <source src={src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Service_trainingTestimo;
