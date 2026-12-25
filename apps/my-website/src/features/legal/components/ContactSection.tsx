import { siteConfig } from "@/constants/siteConfig";

const ContactSection: React.FC = () => (
  <section>
    <h2>聯絡方式</h2>
    <p>
      有任何問題，請寄信到 <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>。
    </p>
  </section>
);

export default ContactSection;
