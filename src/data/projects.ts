import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "tsg-stockbase",
    title: "TSG StockBase — Stok Yönetim Sistemi",
    description:
      "Tuncer Shop için geliştirilen kapsamlı stok yönetim ve satış takip sistemi. Gerçek zamanlı envanter yönetimi, satış analizi, ürün kategorizasyonu ve raporlama modülleri. İşletme ihtiyaçlarına özel çözümler.",
    techStack: ["C#", ".NET", "SQL Server", "Windows Forms", "CRUD", "Raporlama"],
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
