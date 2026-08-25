import { motion } from "framer-motion";

const DIRECTIONS = {
  up: { y: 32, x: 0 },
  left: { y: 0, x: -32 },
  right: { y: 0, x: 32 },
  none: { y: 0, x: 0 },
};

const Reveal = ({
  children,
  direction = "up",
  delay = 0,
  duration = 0.7,
  className = "",
  as: Component = motion.div,
  // Above-the-fold content (heroes) is already on screen at load, so it
  // must not depend on a scroll/IntersectionObserver trigger to become
  // visible — onView=false fires the animation on mount instead.
  onView = true,
}) => {
  const offset = DIRECTIONS[direction];
  const trigger = onView
    ? { whileInView: { opacity: 1, y: 0, x: 0 }, viewport: { once: true, amount: 0.25 } }
    : { animate: { opacity: 1, y: 0, x: 0 } };

  return (
    <Component
      className={className}
      initial={{ opacity: 0, ...offset }}
      {...trigger}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
};

export default Reveal;
