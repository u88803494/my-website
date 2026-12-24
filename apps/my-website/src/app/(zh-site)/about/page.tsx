import type { Metadata } from "next";

import { absoluteUrl } from "@/constants/siteConfig";
import { AboutFeature } from "@/features/about";

export const metadata: Metadata = {
  alternates: {
    canonical: absoluteUrl("/about"),
  },
  description:
    "Henry Lee 是專長前端的軟體工程師，也做 AI 應用和全端開發。這裡寫我怎麼做事、在想什麼，還有這個網站的由來。",
  title: "關於我 | Henry Lee",
};

const AboutPage: React.FC = () => {
  return <AboutFeature />;
};

export default AboutPage;
