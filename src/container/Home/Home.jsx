import Herosection from "../../components/Herosection";
import AboutUsSection from "../../components/AboutUsSection";
import Statement from "../../components/Statement";
import Service from "../../components/service";
import FeaturedWork from "../../components/FeaturedWork";
import Showreel from "../../components/Showreel";
import CardGreen from "../../components/CardGreen";
import TestimonialCard from "../../components/testimonialCard";
import SelectedCredits from "../../components/SelectedCredits";

const Home = () => {
  return (
    <>
      <Herosection />
      <AboutUsSection />
      <Statement />
      <Service />
      <FeaturedWork />
      <Showreel />
      <CardGreen />
      <TestimonialCard />
      <SelectedCredits />
    </>
  );
};

export default Home;
