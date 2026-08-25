const TONES = {
  light: {
    eyebrow: "text-forest",
    heading: "text-ink",
    body: "text-ink/70",
    rule: "bg-forest",
  },
  dark: {
    eyebrow: "text-ember",
    heading: "text-paper",
    body: "text-paper/70",
    rule: "bg-ember",
  },
};

const SectionHeading = ({
  eyebrow,
  heading,
  body,
  tone = "light",
  align = "left",
  className = "",
}) => {
  const t = TONES[tone];
  const alignClass = align === "center" ? "text-center items-center mx-auto" : "text-left";

  return (
    <div className={`flex flex-col ${alignClass} ${className}`}>
      {eyebrow && (
        <span
          className={`text-xs font-semibold uppercase tracking-widest2 ${t.eyebrow}`}
        >
          {eyebrow}
        </span>
      )}
      {heading && (
        <h2
          className={`font-display text-4xl md:text-5xl leading-[1.1] mt-3 ${t.heading}`}
        >
          {heading}
        </h2>
      )}
      <span className={`h-px w-12 mt-6 ${t.rule}`} />
      {body && (
        <p className={`mt-6 text-base md:text-lg leading-relaxed max-w-2xl ${t.body}`}>
          {body}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
