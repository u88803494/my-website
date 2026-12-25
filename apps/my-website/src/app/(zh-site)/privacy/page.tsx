import type { Metadata } from "next";

import { absoluteUrl } from "@/constants/siteConfig";
import { PrivacyPolicyFeature } from "@/features/legal";

export const metadata: Metadata = {
  alternates: {
    canonical: absoluteUrl("/privacy"),
  },
  description:
    "henryleelab.com 與 Henry Lee 自用 Google OAuth 應用程式的隱私權政策，說明會處理哪些資料、如何使用與儲存。",
  title: "隱私權政策 | Henry Lee",
};

const PrivacyPolicyPage: React.FC = () => {
  return <PrivacyPolicyFeature />;
};

export default PrivacyPolicyPage;
