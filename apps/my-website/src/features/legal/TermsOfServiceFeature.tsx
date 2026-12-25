import Link from "next/link";

import { siteConfig } from "@/constants/siteConfig";

import ContactSection from "./components/ContactSection";
import LegalDocument from "./components/LegalDocument";
import { LEGAL_LAST_UPDATED } from "./constants/lastUpdated";

const siteHost = new URL(siteConfig.url).host;

const TermsOfServiceFeature: React.FC = () => (
  <LegalDocument lastUpdated={LEGAL_LAST_UPDATED.terms} title="服務條款">
    <p>
      {siteHost} 是 {siteConfig.name} 的個人網站。使用本網站，表示你同意以下條款。
    </p>

    <section>
      <h2>網站內容與工具</h2>
      <p>網站上的內容與工具依現況提供，不保證內容正確，也不保證隨時可用。內容和功能可能隨時調整或停止。</p>
    </section>

    <section>
      <h2>AI 功能</h2>
      <ul>
        <li>AI 產生的內容可能有錯，請自行查證後再使用。</li>
        <li>請不要濫用 AI 功能，例如用程式大量發送請求。AI Chat 有請求次數限制，超過時會暫時無法使用。</li>
        <li>
          請不要輸入個人資料或機密資料。輸入內容的處理方式請看<Link href="/privacy">隱私權政策</Link>。
        </li>
      </ul>
    </section>

    <section>
      <h2>Google OAuth 應用程式</h2>
      <p>
        名為 <code>rclone</code> 的 Google OAuth 應用程式只供 {siteConfig.name} 本人使用，不對外提供服務，與 rclone
        官方無關。
      </p>
    </section>

    <section>
      <h2>條款更新</h2>
      <p>內容有變動時，會更新這一頁和最上方的日期。</p>
    </section>

    <ContactSection />
  </LegalDocument>
);

export default TermsOfServiceFeature;
