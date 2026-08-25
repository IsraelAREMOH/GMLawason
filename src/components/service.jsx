import { useState } from "react";
import { services } from "../constants";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";

const Service = () => {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section className="bg-ink py-24 md:py-32 overflow-hidden">
      <Container>
        <SectionHeading
          tone="dark"
          eyebrow="Capabilities"
          heading="What we offer"
          body="At GM Lawason Studios, your vision is our canvas — we're committed to making every project an unforgettable masterpiece."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-x-16">
          <ul className="border-t border-paper/10">
            {services.map((service, index) => (
              <li
                key={service.title}
                onMouseEnter={() => setActive(index)}
                className="border-b border-paper/10"
              >
                <div className="flex items-center gap-6 py-7 cursor-default lg:hidden">
                  <img
                    src={service.image}
                    alt=""
                    className="w-16 h-16 object-cover flex-shrink-0"
                  />
                  <div>
                    <h3 className="font-display text-2xl text-paper">{service.title}</h3>
                    <p className="mt-1 text-sm text-paper/60 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="hidden lg:flex items-baseline gap-6 py-7 cursor-default">
                  <span
                    className={`font-display text-sm transition-colors duration-300 ${
                      active === index ? "text-ember" : "text-paper/30"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <h3
                    className={`font-display text-3xl md:text-4xl transition-colors duration-300 ${
                      active === index ? "text-paper" : "text-paper/40"
                    }`}
                  >
                    {service.title}
                  </h3>
                </div>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block relative h-full min-h-[420px] overflow-hidden">
            {services.map((service, index) => (
              <img
                key={service.title}
                src={service.image}
                alt={service.title}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  active === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/0 to-transparent" />
            <p className="absolute bottom-0 left-0 p-8 text-paper/80 text-sm leading-relaxed max-w-sm">
              {current.description}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Service;
