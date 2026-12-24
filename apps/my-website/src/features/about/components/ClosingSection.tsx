import Link from "next/link";

import { siteConfig } from "@/constants/siteConfig";

import { aboutContent } from "../data/aboutContent";

const { description, heading } = aboutContent.closing;

const ClosingSection: React.FC = () => (
  <section className="from-primary/10 via-base-100 to-secondary/10 rounded-lg bg-gradient-to-br p-8 text-center">
    <h2 className="mb-4 text-2xl font-bold">{heading}</h2>
    <p className="text-base-content/80 mx-auto mb-6 max-w-xl leading-relaxed">{description}</p>
    <div className="flex flex-wrap items-center justify-center gap-4">
      <a className="btn btn-primary" href={`mailto:${siteConfig.email}`}>
        寄 Email 給我
      </a>
      <Link className="btn btn-outline" href="/resume-zh">
        看我的履歷
      </Link>
    </div>
  </section>
);

export default ClosingSection;
