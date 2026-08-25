import { equipmentItems, podcastImages } from "../constants";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import BtnCenter from "./BtnCenter";

const Project_RentalMedia = () => {
  return (
    <section className="bg-ink py-24 md:py-32">
      <Container>
        <SectionHeading
          tone="dark"
          align="center"
          eyebrow="Our Space"
          heading="Podcast Studio"
          body="This is the space where voices are shaped, stories are shared, and every detail is tuned to perfection."
          className="mx-auto"
        />

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-3xl mx-auto">
          {podcastImages.map(({ src }, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <img
                src={src}
                alt={`Podcast studio ${index + 1}`}
                className="w-full h-64 object-cover"
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-28">
          <SectionHeading
            tone="dark"
            align="center"
            eyebrow="Rentals"
            heading="Equipment Rentals"
            body="Our tools, your vision. See the gear that powers productions of all sizes — from cameras to lighting and audio setups."
            className="mx-auto"
          />

          <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {equipmentItems.map(({ title, src }, index) => (
              <Reveal key={index} delay={index * 0.08} className="group">
                <div className="overflow-hidden h-56">
                  <img
                    src={src}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="mt-3 text-sm text-paper/70 text-center">{title}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <BtnCenter />
      </Container>
    </section>
  );
};

export default Project_RentalMedia;
