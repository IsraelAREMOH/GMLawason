import { motion } from "framer-motion";

const Showreel = () => {
  return (
    <section className="relative h-[85vh] min-h-[520px] bg-ink overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/Video4.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-ink/40" />

      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xs font-semibold uppercase tracking-widest2 text-ember"
        >
          Showreel
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="font-display text-4xl md:text-6xl text-paper mt-4 max-w-3xl"
        >
          A glimpse behind the lens.
        </motion.h2>
      </div>
    </section>
  );
};

export default Showreel;
