import Link from "next/link";

import AboutSection from "./AboutSection";

const LINK_CLASS = "link link-primary font-medium";

const WebsiteStorySection: React.FC = () => (
  <AboutSection heading="這個網站的由來">
    <p>
      做個人網站這件事，我想了好幾年都沒動工。不是技術太難，是想做的太多：要有部落格、要有動畫、還要有各種功能，結果一直不知道從哪裡開始。
    </p>
    <p>2025 年 6 月，我決定先做一個能用的版本就好，也讓 AI 當我的開發夥伴。幾天後，第一版就上線了。</p>
    <p>
      之後才一點一點加東西。
      <Link className={LINK_CLASS} href="/ai-dictionary">
        AI Dictionary
      </Link>{" "}
      是我 2021
      年就想做的：中文字典常常用同義詞解釋同義詞，查「同意」看到「贊同」，查完還是不太懂。當時卡在一個人編不出整本字典的資料，等到
      AI 成熟了，才終於做出來。
    </p>
    <p>
      後來我也把 Medium 上的兩百多篇文章搬回來，現在
      <Link className={LINK_CLASS} href="/blog">
        部落格
      </Link>
      、AI 工具和履歷都在這裡。
    </p>
  </AboutSection>
);

export default WebsiteStorySection;
