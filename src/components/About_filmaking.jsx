import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import Lighting from "../assets/Lighting.jpg";
import close from "../assets/close.jpg";
import PHOTO_6 from "../assets/PHOTO_6.jpg";
import PHOTO_36 from "../assets/PHOTO_36.jpg";
import PHOTO_20 from "../assets/PHOTO_20.jpg";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import ContactButton from "./contactButton";

const About_filmaking = () => {
  const gridRef = useRef(null);
  const isGridInView = useInView(gridRef, { once: true, margin: "-100px" });

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading eyebrow="Our Craft" heading="Film Making & Editing" />
            <p className="mt-8 text-ink/70 leading-relaxed">
              At GM Lawason Studios, we tell stories that stick — stories
              that move people, spark conversations, and leave lasting
              impressions. Our filmmaking process is driven by purpose and
              powered by creativity, with each project approached like a
              cinematic mission.
            </p>
            <p className="mt-5 text-ink/70 leading-relaxed">
              From concept to script, from camera roll to final color grade,
              we deliver fully crafted video experiences. Whether it's a
              short film, commercial, music video, documentary, or branded
              content, our team brings a director's eye and an editor's
              precision to every frame.
            </p>
            <p className="mt-5 text-ink/70 leading-relaxed">
              In post-production, our editors weave the visuals, sound,
              rhythm, and emotion into a seamless narrative — this is where
              vision meets execution, and where raw footage becomes
              unforgettable film.
            </p>
            <div className="mt-8">
              <ContactButton />
            </div>
          </div>

          <motion.div
            ref={gridRef}
            className="grid grid-cols-3 grid-rows-3 gap-2 h-[560px]"
            initial="hidden"
            animate={isGridInView ? "visible" : "hidden"}
            variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          >
            {[
              { src: PHOTO_6, alt: "On-set clapperboard", className: "col-span-2 row-span-1" },
              { src: Lighting, alt: "Camera operator on set", className: "col-start-3 row-span-2" },
              { src: PHOTO_20, alt: "Cinematography at golden hour", className: "col-start-1 row-start-2 row-span-2" },
              { src: close, alt: "Editing in post-production", className: "col-start-2 row-start-2" },
              { src: PHOTO_36, alt: "Cinema camera setup", className: "col-start-2 row-start-3 col-span-2" },
            ].map(({ src, alt, className }, index) => (
              <motion.img
                key={index}
                src={src}
                alt={alt}
                className={`${className} object-cover w-full h-full`}
                variants={imageVariants}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default About_filmaking;
