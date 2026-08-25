import PHOTO_22 from "../../assets/PHOTO_22.jpg";
import Project_BrandSection from "../../components/Project_BrandSection";
import Project_MovieSec from "../../components/Project_MovieSec";
import Project_RentalMedia from "../../components/Project_RentalMedia";
import Project_scenes from "../../components/Project_scenes";
import Project_SupportSec from "../../components/Project_SupportSec";
import Project_TrainingSec from "../../components/Project_TrainingSec";
import SelectedCredits from "../../components/SelectedCredits";
import PageHeader from "../../components/ui/PageHeader";

const Project = () => {
  return (
    <>
      <PageHeader
        image={PHOTO_22}
        alt="Inside GM Lawason Studios"
        heading="Our work speaks louder than words."
      />

      <Project_MovieSec />
      <SelectedCredits />
      <Project_RentalMedia />
      <Project_SupportSec />
      <Project_TrainingSec />
      <Project_scenes />
      <Project_BrandSection />
    </>
  );
};

export default Project;
