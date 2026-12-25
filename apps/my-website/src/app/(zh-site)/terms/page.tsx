import type { Metadata } from "next";

import { absoluteUrl } from "@/constants/siteConfig";
import { TermsOfServiceFeature } from "@/features/legal";

export const metadata: Metadata = {
  alternates: {
    canonical: absoluteUrl("/terms"),
  },
  description: "henryleelab.com 的服務條款，說明網站內容、AI 功能與 Google OAuth 應用程式的使用方式。",
  title: "服務條款 | Henry Lee",
};

const TermsOfServicePage: React.FC = () => {
  return <TermsOfServiceFeature />;
};

export default TermsOfServicePage;
