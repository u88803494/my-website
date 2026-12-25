import { siteConfig } from "@/constants/siteConfig";

import ContactSection from "./components/ContactSection";
import LegalDocument from "./components/LegalDocument";
import { LEGAL_LAST_UPDATED } from "./constants/lastUpdated";

const siteHost = new URL(siteConfig.url).host;

// Every statement here describes what the code does today. When you change analytics, AI providers,
// request limits, server logs or stored data, update this page and LEGAL_LAST_UPDATED too.
const PrivacyPolicyFeature: React.FC = () => (
  <LegalDocument lastUpdated={LEGAL_LAST_UPDATED.privacy} title="隱私權政策">
    <p>這份政策適用於：</p>
    <ul>
      <li>
        {siteHost}，{siteConfig.name} 的個人網站（以下稱「本網站」）
      </li>
      <li>
        名為 <code>rclone</code> 的 Google OAuth 應用程式（以下稱「本應用程式」）
      </li>
    </ul>
    <p>本應用程式由 {siteConfig.name} 自行設定、自己使用，搭配開源工具 rclone 運作，與 rclone 官方無關。</p>

    <section>
      <h2>Google 使用者資料</h2>
      <p>這一節說明本應用程式如何存取、使用、儲存與分享 Google 使用者資料。</p>
      <ul>
        <li>
          <strong>誰在用：</strong>只供 {siteConfig.name} 本人使用，不開放給其他人。本網站的訪客不會被要求登入 Google
          帳號。
        </li>
        <li>
          <strong>存取：</strong>經過授權後，可以讀取、建立、修改與刪除該帳號 Google 雲端硬碟裡的檔案與資料夾。
        </li>
        <li>
          <strong>使用：</strong>只用來備份、搬移與整理自己的檔案。
        </li>
        <li>
          <strong>儲存：</strong>授權憑證存在本人的電腦。檔案留在本人自己的雲端空間與裝置，不會傳到 {siteHost}。
        </li>
        <li>
          <strong>分享：</strong>不販售、不用於廣告，也不拿去訓練 AI 模型。
        </li>
        <li>
          <strong>撤銷：</strong>可以隨時到{" "}
          <a href="https://myaccount.google.com/connections" rel="noopener noreferrer" target="_blank">
            Google 帳戶的第三方連結頁面
          </a>{" "}
          移除存取權。
        </li>
      </ul>
      <p>
        本應用程式使用從 Google API 取得的資料時，遵守{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          rel="noopener noreferrer"
          target="_blank"
        >
          Google API 服務使用者資料政策
        </a>
        ，包含其中的「有限使用」（Limited Use）規定。
      </p>
    </section>

    <section>
      <h2>本網站</h2>
      <p>瀏覽本網站不需要註冊或登入。以下是網站會處理的資料。</p>

      <h3>流量與效能統計</h3>
      <p>
        全站使用 Vercel Analytics 與 Vercel Speed
        Insights，用來了解哪些頁面有人看，以及頁面載入的速度。收集的資料包含瀏覽的頁面、來源網站、大約的地區、裝置類型、作業系統與瀏覽器，只用來看整體統計，不會用來辨識個人。
      </p>

      <h3>AI 功能</h3>
      <p>你在 AI 功能輸入的內容，會送到第三方 AI 服務處理：</p>
      <ul>
        <li>
          <strong>AI Chat：</strong>依你選擇的模型，送到 Google、Groq 或 Mistral
        </li>
        <li>
          <strong>AI Dictionary、AI Analyzer：</strong>送到 Google
        </li>
      </ul>
      <p>
        這些服務會依各自的政策處理收到的內容。<strong>請不要輸入個人資料或機密資料。</strong>
      </p>

      <h3>伺服器紀錄</h3>
      <p>使用 AI 功能時，伺服器會留下紀錄，用來排除問題和防止濫用：</p>
      <ul>
        <li>
          <strong>AI Chat：</strong>IP 位址、選擇的模型與訊息數量
        </li>
        <li>
          <strong>AI Dictionary：</strong>查詢的詞
        </li>
        <li>
          <strong>AI Analyzer：</strong>輸入的需求內容
        </li>
      </ul>
      <p>AI Chat 另外會用 IP 位址計算請求次數。次數只暫存在伺服器的記憶體，不會寫入資料庫。</p>

      <h3>時間紀錄</h3>
      <p>
        時間追蹤器的資料與設定存在你自己瀏覽器的 <code>localStorage</code>，不會上傳。清除瀏覽器資料就會一併刪除。
      </p>

      <h3>主機與外部內容</h3>
      <p>
        網站放在 Vercel，伺服器紀錄也存在那裡。主機商可能另外保留一般的連線紀錄。部分文章嵌入 Medium、YouTube
        等外部網站的圖片或影片，開啟這些文章時，瀏覽器會直接連到那些網站。
      </p>
    </section>

    <section>
      <h2>政策更新</h2>
      <p>內容有變動時，會更新這一頁和最上方的日期。</p>
    </section>

    <ContactSection />
  </LegalDocument>
);

export default PrivacyPolicyFeature;
