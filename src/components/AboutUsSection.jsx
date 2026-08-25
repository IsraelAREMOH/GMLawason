import PHOTO_21 from "../assets/PHOTO_21.jpg";
import PHOTO_32 from "../assets/PHOTO_32.jpg";
import G_star from "../assets/G_star.jpg";
import Studio_session from "../assets/Studio_session.jpg";
import { BriefcaseBusiness, Laugh, Star } from "lucide-react";
import { motion } from "framer-motion";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const stats = [
  { icon: BriefcaseBusiness, value: "15+", label: "Years In Business" },
  { icon: Laugh, value: "500+", label: "Happy Clients" },
];

const AboutUsSection = () => {
  const images = [G_star, Studio_session, PHOTO_21, PHOTO_32];

  return (
    <section className="w-full bg-paper py-24 md:py-32">
      <Container>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <Reveal direction="left">
            <SectionHeading
              eyebrow="About GM Lawason"
              heading="Passion delivered in excellence."
            />
            <p className="mt-8 text-ink/70 leading-relaxed">
              At GM Lawason Studios, we turn moments into masterpieces.
              Specializing in high-quality photography and cinematography, we
              blend creativity with technical excellence to bring your vision
              to life.
            </p>
            <p className="mt-5 text-ink/70 leading-relaxed">
              With a passion for storytelling and cutting-edge equipment, we
              deliver stunning visuals that captivate and inspire — every
              frame tells a story worth remembering.
            </p>
          </Reveal>

          <div className="flex flex-col">
            <div className="grid grid-cols-2 gap-2">
              {images.map((src, index) => (
                <motion.div
                  key={index}
                  className="overflow-hidden h-52"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 * index, duration: 0.6 }}
                >
                  <img
                    src={src}
                    alt="GM Lawason Studios production work"
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
              ))}
            </div>
            <div className="w-full h-2 bg-forest mt-2" />
          </div>
        </div>

        <Reveal className="mt-20 flex flex-wrap items-center gap-x-16 gap-y-8 border-t border-ink/10 pt-10">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3">
              <Icon className="text-forest" size={28} strokeWidth={1.5} />
              <span className="font-display text-2xl text-ink">{value}</span>
              <span className="text-sm text-ink/60">{label}</span>
            </div>
          ))}
          <div className="flex items-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-forest" size={16} fill="currentColor" />
            ))}
            <span className="font-display text-2xl text-ink ml-2">5.0</span>
            <span className="text-sm text-ink/60">Client Rating</span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};

export default AboutUsSection;
