// ============================================================
// にゅうた動物病院 ポータル - ツール設定
// ここにツールを追加・編集するだけで、ポータルのカードが増減します
// url は実際のGitHub Pagesのリンクに書き換えてください
// ============================================================
const TOOLS = [
  {
    id: "anesthesia",
    name: "麻酔量計算",
    description: "体重・処置から投与量を自動計算",
    url: "https://silmotoki-tech.github.io/-Anesthesia-Dose-Calculator/",
    icon: "syringe", // syringe / yen / paw / calendar / book / letter / search
    color: "#5B7FBF"
  },
  {
    id: "surgery-cost",
    name: "手術費用見積もり",
    description: "手術内容から費用を見積もり",
    url: "https://silmotoki-tech.github.io/operation_price/",
    icon: "yen",
    color: "#C9A046"
  },
  {
    id: "consent",
    name: "承諾書",
    description: "承諾書の作成・署名・保存",
    url: "https://silmotoki-tech.github.io/nyuta-consent-app/",
    icon: "paw",
    color: "#6b4834"
  },
  {
    id: "explainer",
    name: "ライブラリ",
    description: "資料をタップして閲覧・説明",
    url: "https://silmotoki-tech.github.io/nyuta-explainer/",
    icon: "book",
    color: "#D9A441"
  },
  // 新しいツールはここに追加してください。例：
  // {
  //   id: "new-tool",
  //   name: "ツール名",
  //   description: "簡単な説明",
  //   url: "https://example.github.io/new-tool/",
  //   icon: "paw",
  //   color: "#6fb82b"
  // },
    {
    id: "paid-leave",
    name: "休み希望",
    description: "有給休暇の希望を入力・確認",
    url: "https://minna-yasumi-kibo.marimarumaroro.chatgpt.site/",
    icon: "calendar",
    color: "#D94F76"
  },
  {
    id: "schedule",
    name: "スケジュール",
    description: "オペ・検査・休みの予定を管理",
    url: "https://silmotoki-tech.github.io/nyuta-schedule/",
    icon: "calendar",
    color: "#6fb82b"
  },
  {
    id: "report-form",
    name: "手術・麻薬の報告",
    description: "手術・麻薬の使用・麻薬の仕入れを報告",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSfWj2_cOI8knAMMRc-qH2nX6JagOlaACqBB28XLIzRxRvrz7w/viewform",
    icon: "syringe",
    color: "#6b4834"
  },
  {
    id: "otegami",
    name: "お手紙印刷",
    description: "飼い主さんへの診察のまとめを印刷",
    url: "https://silmotoki-tech.github.io/nyuta-otegami/",
    icon: "letter",
    color: "#6fb82b"
  },
  {
    id: "chatgpt-nyuin",
    name: "入院記録(ChatGPT)",
    description: "入院の記録をChatGPTで残す部屋",
    url: "https://chatgpt.com/g/g-p-6affab4a24208191aea959ad4ceb82d0/project",
    icon: "paw",
    color: "#5B7FBF"
  },
  {
    id: "chatgpt-shujutsu",
    name: "手術記録(ChatGPT)",
    description: "手術の記録をChatGPTで残す部屋",
    url: "https://chatgpt.com/g/g-p-6affaa19af208191a6b5d38d0d59b392/project",
    icon: "syringe",
    color: "#5B7FBF"
  },
  {
    id: "chatgpt-kango",
    name: "看護業務(仮)(ChatGPT)",
    description: "看護業務の相談・記録の部屋(試行中)",
    url: "https://chatgpt.com/g/g-p-6affb7a5ab288191ad058676bbd54ee3/project",
    icon: "book",
    color: "#5B7FBF"
  },
  {
    id: "karte-kensaku",
    name: "カルテ検索",
    description: "診察券番号から表紙(Notion)を開く",
    url: "https://silmotoki-tech.github.io/nyuta-portal/karte/",
    icon: "search",
    color: "#6fb82b"
  }
];
