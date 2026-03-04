import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "snapstock",
    title: "SnapStock — Stok & Satış Yönetim Platformu",
    description:
      "Perakende mağaza için uçtan uca geliştirilen full-stack stok ve satış yönetim platformu. 24 günde 283 commit, ~45.000 satır kod. POS tarzı hızlı satış, çoklu döviz desteği (TRY/USD/EUR/GBP), Redis-first event-driven BI dashboard, gram bazlı fiyatlandırma, otomatik irsaliye ve referans numaratörü. Blazor Server web arayüzü + Flutter mobil uygulama + 65+ REST API endpoint. AWS altyapısı üzerinde (EC2, RDS, ElastiCache, SQS, Lambda, S3, CloudFront) production ortamında çalışıyor.",
    techStack: [
      ".NET 10",
      "Blazor Server",
      "PostgreSQL",
      "Redis",
      "AWS",
      "Flutter",
      "Python",
      "Docker",
      "CI/CD",
    ],
    featured: true,
  },
  {
    id: "diabetes-analysis",
    title: "Diabetes Data Analysis",
    description:
      "Diyabet veri seti üzerinde keşifsel veri analizi ve makine öğrenmesi modelleri. Veri temizleme, görselleştirme ve tahmin modeli geliştirme.",
    techStack: ["Python", "Pandas", "Scikit-learn", "Matplotlib"],
    githubUrl: "https://github.com/osmanveyetkin/Diabetes-Analysis",
    featured: true,
  },
  {
    id: "sales-dashboard",
    title: "Sales Dashboard App",
    description:
      "C# ile geliştirilmiş satış dashboard uygulaması. Satış verilerinin görselleştirilmesi ve raporlanması için interaktif arayüz.",
    techStack: ["C#", ".NET", "Windows Forms", "SQL"],
    githubUrl: "https://github.com/osmanveyetkin/SalesDashboardApp",
    featured: true,
  },
  {
    id: "boston-housing",
    title: "Boston Housing Price Analysis",
    description:
      "R ile Boston konut fiyatları veri seti üzerinde istatistiksel analiz ve regresyon modelleme. Veri görselleştirme ve değişken analizi.",
    techStack: ["R", "ggplot2", "Linear Regression", "Statistical Analysis"],
    githubUrl: "https://github.com/osmanveyetkin/Boston_Housing_Price_Analysis",
    featured: true,
  },
  {
    id: "yt-playlist-calculator",
    title: "YouTube Playlist Duration Calculator",
    description:
      "YouTube Data API v3 kullanarak playlist sürelerini hesaplayan TypeScript uygulaması. API entegrasyonu ve veri işleme.",
    techStack: ["TypeScript", "YouTube API v3", "Node.js"],
    githubUrl:
      "https://github.com/osmanveyetkin/YouTube-playlist-duration-calculator-YTV3API",
    featured: false,
  },
  {
    id: "sql-database",
    title: "University Database Design",
    description:
      "Kırklareli Üniversitesi MYO ve Fakülteler için ilişkisel veritabanı tasarımı. Normalizasyon, ER diyagramları ve SQL sorguları.",
    techStack: ["PostgreSQL", "SQL", "Database Design", "ER Modeling"],
    githubUrl: "https://github.com/osmanveyetkin/SQLDataBaseProject",
    featured: false,
  },
  {
    id: "ai-ml-notes",
    title: "AI & ML Ders Notları",
    description:
      "Yapay Zeka ve Makine Öğrenmesi ders içeriklerinin öğrencilere erişilebilir şekilde paylaşıldığı açık kaynak repo.",
    techStack: ["Python", "Machine Learning", "AI", "HTML"],
    githubUrl: "https://github.com/osmanveyetkin/AI-ML_ders_notlari",
    featured: false,
  },
];
