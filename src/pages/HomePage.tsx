import Header from "../components/layout/Header";
import ActivitiesSection from "../sections/ActivitesSection";
import AwardsSection from "../sections/AwardSesction";
import ContactSection from "../sections/ContactSection";
import HeroSection from "../sections/HeroSection";
import ProjectsSection from "../sections/ProjectsSection";
import SkillsSection from "../sections/SkillsSection";

const HomePage = () => {
  return (
    <>
      <Header />
      <HeroSection />
      <SkillsSection />
      <ActivitiesSection />
      <AwardsSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
};

export default HomePage;
