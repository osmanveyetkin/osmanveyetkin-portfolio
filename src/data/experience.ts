import { Experience, Education, Course } from "@/types";

export const experiences: Experience[] = [
  {
    id: "exp-staj-current",
    company: "Kurumsal Yazılım Şirketi",
    role: ".NET / ASP.NET Stajyer Yazılım Geliştirici",
    period: "2026 — Devam Ediyor",
    description:
      "Kurumsal B2B projelerde .NET ve ASP.NET teknolojileri ile aktif yazılım geliştirme stajı.",
    highlights: [
      "ASP.NET tabanlı kurumsal B2B web uygulamaları geliştirme",
      "Backend servis mimarisi ve veritabanı entegrasyonları",
      "Kurumsal iş süreçlerine yönelik yazılım çözümleri üretme",
    ],
  },
  {
    id: "exp-sinpas",
    company: "Sinpaş YTS",
    role: "Financial Sales Associate",
    period: "Haz 2025 — Ağu 2025",
    description:
      "Müşteri ihtiyaçlarına göre özelleştirilmiş finansal çözümler sunma ve satış hedeflerini aşma.",
    highlights: [
      "CRM sistemleri ile müşteri verisi yönetimi ve portföy segmentasyonu",
      "Müşteri etkileşim analizi ile davranışsal içgörüler elde etme",
      "Kriz yönetimi ve güven inşa stratejileri geliştirme",
    ],
  },
  {
    id: "exp-tuncer2",
    company: "Tuncer Shop",
    role: "Senior Sales Specialist",
    period: "Mar 2023 — Kas 2023",
    description:
      "Çok kültürlü ortamda uluslararası müşterilere yüksek değerli ürün satışı.",
    highlights: [
      "Mağaza düzeni ve ürün kategorizasyonu ile kârlılık optimizasyonu",
      "Pazar trendi analizi ile envanter yönetimi önerileri",
      "İngilizce ve diğer dillerde B2C iletişim ile müşteri memnuniyeti artışı",
    ],
  },
  {
    id: "exp-teleperformance-l2",
    company: "Teleperformance Turkey",
    role: "Cloud Specialist & Technical Support Advisor L2",
    period: "Oca 2021 — Eki 2022",
    description:
      "Ön hat destekten L2 Cloud Support ve VIP Support'a hızlı kariyer ilerlemesi.",
    highlights: [
      "Bulut servisleri, uygulama desteği ve uygulama içi satın alma sistemlerinde kompleks teknik sorun çözümü",
      "Root Cause Analysis (RCA) ile teknik içgörülerin iç paydaşlara raporlanması",
      "Bulut tabanlı hizmet iş akışlarının iyileştirilmesine katkı",
    ],
  },
  {
    id: "exp-teleperformance-sr",
    company: "Teleperformance Turkey",
    role: "Senior Customer Representative",
    period: "Haz 2020 — Ara 2020",
    description:
      "Müşteri ilişkileri yönetimi ve üst düzey destek hizmetleri.",
    highlights: [],
  },
  {
    id: "exp-tuncer1",
    company: "Tuncer Shop",
    role: "Sales Consultant",
    period: "May 2019 — Mar 2020",
    description:
      "Uluslararası müşterilerle doğrudan iletişim ile satış artışı ve İngilizce yetkinlik geliştirme.",
    highlights: [
      "Satış verisi analizi ile mağaza düzeni ve kategori yönetimi optimizasyonu",
      "İhtiyaç analizi ile kişiselleştirilmiş çözümler sunarak yüksek müşteri memnuniyeti",
      "Hızlı tempolu, çok kültürlü ortamda iletişim ve müzakere becerileri geliştirme",
    ],
  },
  {
    id: "exp-thy",
    company: "Turkish Technic THY A.Ş.",
    role: "Aircraft Maintenance Technician (Staj)",
    period: "Eyl 2017 — Haz 2018",
    description:
      "THY Teknik A.Ş.'de zorunlu Uçak Teknisyeni stajı.",
    highlights: [
      "Kıdemli teknisyenlerden doğrudan mentorluk ve pratik deneyim",
    ],
  },
];

export const education: Education[] = [
  {
    id: "edu-kirklareli",
    institution: "Kırklareli Üniversitesi",
    degree: "Bilgisayar Programcılığı",
    period: "Eyl 2024 — Haz 2026 (Beklenen)",
    gpa: "3.91 / 4.00",
    highlights: [
      "Bölüm birincisi",
      "SQL, Python, Java, C#, HTML/CSS alanlarında güçlü yetkinlik",
      "Yapay Zeka ve ASP.NET eğitimi",
    ],
  },
  {
    id: "edu-lise",
    institution: "Bağcılar Mesleki ve Teknik Anadolu Lisesi",
    degree: "Uçak Bakım",
    period: "Eyl 2014 — Haz 2018",
    highlights: [
      "Havacılık sektöründe teknik beceriler ve bilgi birikimi",
    ],
  },
];

export const courses: Course[] = [
  {
    id: "cert-gda",
    title: "Google Data Analytics",
    provider: "Google / Coursera",
    period: "Şub 2024 — Nis 2025",
    grade: "96",
  },
  {
    id: "cert-gada",
    title: "Google Advanced Data Analytics",
    provider: "Google / Coursera",
    period: "Mar 2025 — Haz 2025",
    grade: "90",
  },
  {
    id: "cert-gbi",
    title: "Google Business Intelligence",
    provider: "Google / Coursera",
    period: "Nis 2025 — Haz 2025",
    grade: "85",
  },
  {
    id: "cert-powerbi",
    title: "Power BI Data Analyst",
    provider: "Microsoft",
    period: "Eyl 2025",
    ongoing: true,
  },
  {
    id: "cert-michigan",
    title: "Applied Data Science with Python Specialization",
    provider: "University of Michigan / Coursera",
    period: "Ağu 2025 — Mar 2026",
  },
];
