interface AboutSectionProps {
  children: React.ReactNode;
  heading: string;
}

const AboutSection: React.FC<AboutSectionProps> = ({ children, heading }) => (
  <section className="mb-14">
    <h2 className="border-primary/20 mb-6 border-b-2 pb-2 text-2xl font-bold">{heading}</h2>
    <div className="text-base-content/90 space-y-4 leading-relaxed">{children}</div>
  </section>
);

export default AboutSection;
