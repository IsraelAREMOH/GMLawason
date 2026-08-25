import boxmodel from "../assets/boxmodel.jpg";
import sterling from "../assets/sterling.jpg";
import lds from "../assets/lds.jpg";
import Awoof from "../assets/Awoof.jpg";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";

const Project_BrandSection = () => {
  return (
    <section className="bg-paper py-20">
      <Container className="text-center">
        <span className="text-xs font-semibold uppercase tracking-widest2 text-forest">
          Brands We've Worked With
        </span>
        <Reveal className="mt-10 flex justify-center items-center gap-16 flex-wrap grayscale opacity-80">
          <img src={boxmodel} alt="Box Models" className="h-10" />
          <img src={sterling} alt="Sterling" className="h-10" />
          <img src={lds} alt="LDS" className="h-10" />
          <img src={Awoof} alt="Awoof" className="h-10" />
        </Reveal>
      </Container>
    </section>
  );
};

export default Project_BrandSection;
