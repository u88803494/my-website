import AboutHero from "./components/AboutHero";
import AboutSection from "./components/AboutSection";
import AnimatedBackground from "./components/AnimatedBackground";
import ClosingSection from "./components/ClosingSection";
import PointList from "./components/PointList";
import WebsiteStorySection from "./components/WebsiteStorySection";
import { aboutContent } from "./data/aboutContent";

const { howIWork, myStory, whatIThink, whyProducts } = aboutContent;

const AboutFeature: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10 container mx-auto max-w-4xl px-4 py-12">
        <AboutHero />
        <AboutSection heading={whyProducts.heading}>
          {whyProducts.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </AboutSection>
        <AboutSection heading={howIWork.heading}>
          <PointList points={howIWork.points} />
        </AboutSection>
        <AboutSection heading={whatIThink.heading}>
          <PointList points={whatIThink.points} />
        </AboutSection>
        <WebsiteStorySection />
        <AboutSection heading={myStory.heading}>
          {myStory.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </AboutSection>
        <ClosingSection />
      </div>
    </div>
  );
};

export default AboutFeature;
