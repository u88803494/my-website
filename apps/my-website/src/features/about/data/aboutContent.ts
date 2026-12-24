interface Point {
  description: string;
  title: string;
}

export const aboutContent = {
  closing: {
    description:
      "我正在找前端、全端或 AI 應用相關的工程師工作，台灣、新加坡或遠端都可以。如果你對我的經歷有興趣，歡迎跟我聊聊。",
    heading: "一起聊聊",
  },
  hero: {
    englishIntro:
      "I'm a software engineer based in Taiwan. I work mainly with React, Next.js, and TypeScript, and I like building products from idea to launch.",
    intro: "我專長是前端，也做 AI 應用和全端開發。比起只把畫面做出來，我更喜歡從問題開始，一路做到產品能用。",
  },
  // Only the about page uses this photo. The resume portrait is in siteConfig.
  portraitPath: "/images/henry-lee-about-20261224.jpeg",
  howIWork: {
    heading: "我怎麼做事",
    points: [
      {
        description: "我習慣先和後端談好 API 規格再動手。溝通順了，後面就少走很多冤枉路。",
        title: "先講清楚，再開始寫",
      },
      {
        description: "規劃遠距看診時，我提議把視訊改成浮動小視窗，醫生在原本的頁面就能開處方，同樣的功能也不用做兩次。",
        title: "能簡單就不要複雜",
      },
      {
        description: "我以前很追求完美，現在更在意東西能不能真的運作。",
        title: "先做到能用，再慢慢變好",
      },
    ] satisfies Point[],
  },
  myStory: {
    heading: "我的故事",
    paragraphs: ["當工程師之前，我在化工廠輪了六年的班。2019 年我決定轉行，一邊上班一邊自學，2020 年成為工程師。"],
  },
  whatIThink: {
    heading: "我在想什麼",
    points: [
      {
        description: "沒有停在原地這回事，所以我一直在學新東西，也會回頭改進做過的東西。",
        title: "穩定就是持續變好",
      },
      { description: "它讓我做得更快，但判斷和責任還是在我身上。", title: "AI 是放大器" },
    ] satisfies Point[],
  },
  whyProducts: {
    heading: "我為什麼喜歡做產品",
    paragraphs: [
      "有一次我去醫院看診，看到醫生一邊幫我看診，一邊用我參與開發的系統幫另一位病人看診。",
      "那時候我很想跟他說：「那是我開發的！」我也第一次親眼看到，自己寫的東西真的幫到了人。",
    ],
  },
} as const;
