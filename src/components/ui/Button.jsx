import { NavLink } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const VARIANTS = {
  primary: "bg-forest text-paper hover:bg-forest-600",
  inverse: "bg-paper text-ink hover:bg-white",
  outline: "border border-current text-inherit hover:bg-ink/5",
};

const Button = ({
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  children,
  ...rest
}) => {
  const isLink = variant === "link";
  const base = isLink
    ? "group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest2"
    : "inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm tracking-wide transition-colors duration-300";

  const classes = `${base} ${VARIANTS[variant] || ""} ${className}`;

  const content = isLink ? (
    <>
      <span className="border-b border-current/40 group-hover:border-current transition-colors pb-0.5">
        {children}
      </span>
      <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
    </>
  ) : (
    children
  );

  if (to) {
    return (
      <NavLink to={to} className={classes} {...rest}>
        {content}
      </NavLink>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {content}
    </button>
  );
};

export default Button;
