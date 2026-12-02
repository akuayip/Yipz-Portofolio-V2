export const experienceCategories = [
  { id: "experience", label: "Work" },
  { id: "organization", label: "Organizations" },
  { id: "certification", label: "Certifications" },
  { id: "achievement", label: "Achievements" },
] as const;

type ExperienceCategory = (typeof experienceCategories)[number]["id"];

const fullDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const monthDate = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

export function formatExperienceDate(date: string) {
  if (date.length === 7) return monthDate.format(new Date(`${date}-01`));
  return date.length === 10 ? fullDate.format(new Date(date)) : date;
}

export function compareExperienceDates(a: ExperienceItem, b: ExperienceItem) {
  return Number(Boolean(b.ongoing)) - Number(Boolean(a.ongoing))
    || (b.endDate ?? b.startDate ?? "").localeCompare(a.endDate ?? a.startDate ?? "")
    || (b.startDate ?? "").localeCompare(a.startDate ?? "");
}

export type ExperienceItem = {
  id: string;
  category: ExperienceCategory;
  title: string;
  organization: string;
  startDate?: string; // ISO date, year, or year and month
  endDate?: string;
  ongoing?: boolean;
  role?: string;
  level?: "Campus" | "Regional" | "National" | "International";
  description: string;
  highlights?: string[];
  metric?: { value: string; label: string };
  projectContributions?: { slug: string; name: string; contribution: string }[];
  skills?: string[];
  image?: { src: string; alt: string };
  externalUrl?: string;
  externalLabel?: string;
  credentialId?: string;
  certificatePdf?: string;
  sample?: boolean;
};

const dicodingCertificates = [
  { slug: "google-cloud-backend", title: "Belajar Membuat Aplikasi Back-End untuk Pemula dengan Google Cloud", date: "2025-05-10", code: "QLZ9N38WDZ5D" },
  { slug: "data-visualization", title: "Belajar Dasar Visualisasi Data", date: "2025-02-14", code: "KEXL7VJY0XG2" },
  { slug: "ai-fundamentals", title: "Belajar Dasar AI", date: "2025-02-13", code: "GRX53ME43Z0M" },
  { slug: "python-data-analysis", title: "Belajar Analisis Data dengan Python", date: "2024-12-31", code: "53XED9GQ9PRN" },
  { slug: "python-programming", title: "Memulai Pemrograman dengan Python", date: "2024-12-21", code: "NVP756E5GXR0" },
  { slug: "sql-fundamentals", title: "Belajar Dasar Structured Query Language (SQL)", date: "2024-12-21", code: "98XW5MN0LPM3" },
  { slug: "data-science-fundamentals", title: "Belajar Dasar Data Science", date: "2024-12-21", code: "JMZV4K85OXN9" },
];

const academyProjects = [
  { slug: "friends", name: "frienDS", contribution: "Implemented text-to-speech for guided vocabulary and pronunciation practice for children with Down syndrome." },
  { slug: "journease-document-classification", name: "JournEase", contribution: "Designed and developed the iOS app, including AI-assisted document intake, trip-based organization, and time- and location-aware access." },
  { slug: "journeo-travel-document-extraction", name: "Journeo", contribution: "Integrated an LLM to extract metadata from travel documents and streamline how they are organized." },
  { slug: "foammy-skincare-product-comparison", name: "Foammy", contribution: "Rebuilt the skincare comparison and progress journal app using Clean Architecture to separate UI, business logic, and data." },
  { slug: "fisharee-fish-segmentation-classification", name: "FiSharee", contribution: "Built the species classifier and contributed to computer vision features for measuring fish from camera input." },
  { slug: "heltek-stretch-reminder", name: "Heltek", contribution: "Contributed to the iOS app that reminds people to take stretching breaks during long computer sessions." },
];

export const experienceItems: ExperienceItem[] = [
  {
    id: "freelance-ai-ml-engineer",
    category: "experience",
    title: "Freelance AI/ML Engineer",
    organization: "Self-employed",
    startDate: "2025-01",
    ongoing: true,
    description: "Work independently on AI and machine learning engineering projects.",
  },
  {
    id: "brightchamps-coding-ai-instructor",
    category: "experience",
    title: "Coding & AI Instructor",
    organization: "BrightChamps",
    startDate: "2026-11",
    ongoing: true,
    description: "Teaching role covering programming and artificial intelligence.",
  },
  {
    id: "apple-developer-academy",
    category: "experience",
    title: "iOS Developer & Product Designer",
    organization: "Apple Developer Academy @ Infinite Learning",
    startDate: "2026-03",
    ongoing: true,
    description: "Designed and built iOS apps from user research and prototyping through implementation and testing.",
    metric: { value: String(academyProjects.length), label: "iOS applications" },
    projectContributions: academyProjects,
    skills: ["Swift", "SwiftUI", "UIKit", "Computer Vision"],
  },
  {
    id: "brin-internship",
    category: "experience",
    title: "Data Analyst",
    organization: "BRIN",
    role: "Research Internship",
    startDate: "2025-06",
    endDate: "2025-07",
    description: "Analyzed research activity data and helped develop SMART BRIN, an interactive dashboard for monitoring research and publications.",
    metric: { value: "92.05%", label: "metadata extraction accuracy in project evaluation" },
    highlights: ["Integrated Mistral into a pipeline for five research document types. The evaluation averaged 3.83 seconds per document."],
    skills: ["Python", "React", "Laravel", "LLM Integration"],
    externalUrl: "/projects/website-smart-brin",
    externalLabel: "SMART BRIN case study",
  },
  {
    id: "idx-partners-data-science",
    category: "experience",
    title: "Data Scientist",
    organization: "ID/X Partners",
    role: "Remote project",
    startDate: "2025-03",
    description: "Built and evaluated Python models for classification and regression tasks, then presented the results through visualizations.",
    highlights: ["Explored and cleaned datasets, engineered features, and compared model performance."],
    skills: ["Python", "Feature Engineering", "Model Evaluation"],
  },
  {
    id: "itera-data-mining-assistant",
    category: "experience",
    title: "Teaching Assistant",
    organization: "Institut Teknologi Sumatera",
    startDate: "2024-01",
    endDate: "2025-12",
    description: "Taught classes and labs, graded coursework, and mentored students in programming, data mining, and database design.",
    metric: { value: "4", label: "undergraduate courses" },
    highlights: ["Supported Data Mining, Probability & Statistics, Database Management, and Introduction to Computer and Software II."],
    skills: ["Python", "C++", "SQL"],
  },
  {
    id: "hmif-external-department-head",
    category: "organization",
    title: "Head of External Affairs",
    organization: "HMIF ITERA",
    startDate: "2025-06",
    endDate: "2025-12",
    description: "Led external relations and coordinated partnership outreach across three departments.",
    metric: { value: "50+", label: "external partners" },
    highlights: ["Identified prospective partners, led outreach and negotiations, and maintained partnerships with the department’s teams."],
  },
  {
    id: "hmif-external-affairs-staff",
    category: "organization",
    title: "External Affairs Staff",
    organization: "HMIF ITERA",
    startDate: "2024-06",
    endDate: "2025-12",
    description: "Helped identify partners, carry out outreach, and coordinate collaboration across HMIF departments.",
  },
  {
    id: "fepora-research-lead",
    category: "organization",
    title: "Head of Research Subdivision",
    organization: "Festival Prototipe ITERA 2024",
    startDate: "2024-07",
    endDate: "2024-11",
    description: "Led the research subdivision and coordinated exhibitors with event, field operations, and security teams.",
    metric: { value: "100+", label: "exhibition tenants coordinated" },
    highlights: ["Delegated tasks, tracked team progress, and helped resolve operational issues before and during the festival."],
  },
  {
    id: "pplk-2024-technology",
    category: "organization",
    title: "Technology Implementation Division",
    organization: "PPLK ITERA 2024",
    startDate: "2024-06",
    endDate: "2024-08",
    description: "Built and tested responsive web pages supporting the campus orientation program.",
    externalUrl: "/projects/website-pplk-2024",
    externalLabel: "PPLK website case study",
  },
  {
    id: "pplk-2023-mentor",
    category: "organization",
    title: "Mentor",
    organization: "PPLK ITERA 2023",
    startDate: "2023-06",
    endDate: "2023-08",
    description: "Served as a mentor during ITERA’s campus orientation program.",
  },
  {
    id: "permikomnas-conference",
    category: "organization",
    title: "Session 3 Chairperson",
    organization: "PERMIKOMNAS Regional Conference XV, Lampung",
    startDate: "2024-08",
    description: "Chaired the third session of the regional conference.",
  },
  {
    id: "hmif-refreshment-2024",
    category: "organization",
    title: "Head of Timekeeping",
    organization: "HMIF ITERA · Refreshment 2024",
    startDate: "2024-10",
    endDate: "2024-11",
    description: "Led the timekeeping subdivision for the 2024 Refreshment event.",
  },
  {
    id: "hmif-igt-tpb-2024",
    category: "organization",
    title: "Head of Timekeeping",
    organization: "HMIF ITERA · IGT TPB 2024",
    startDate: "2024-10",
    endDate: "2024-11",
    description: "Led the timekeeping subdivision for IGT TPB 2024.",
  },
  {
    id: "hmif-mengabdi-2024",
    category: "organization",
    title: "Volunteer Staff",
    organization: "HMIF Mengabdi 2024",
    startDate: "2024-10",
    endDate: "2024-11",
    description: "Contributed to HMIF’s education volunteering program.",
  },
  {
    id: "hmif-ramah-tamah-2024",
    category: "organization",
    title: "Volunteer Staff",
    organization: "HMIF ITERA · Ramah Tamah 2024",
    startDate: "2024-10",
    endDate: "2024-11",
    description: "Volunteered at HMIF’s Ramah Tamah event.",
  },
  ...dicodingCertificates.map(({ slug, title, date, code }): ExperienceItem => ({
    id: slug,
    category: "certification",
    title,
    organization: "Dicoding",
    startDate: date,
    description: "",
    credentialId: code,
    image: { src: `/certificates/${slug}.webp`, alt: `Sertifikat Dicoding untuk kelas ${title}` },
    certificatePdf: `/certificates/${slug}.pdf`,
  })),
  {
    id: "iibfe-2024-scientific-writing",
    category: "achievement",
    title: "Third Place · Scientific Writing Competition",
    organization: "IIBFE 2024",
    startDate: "2024",
    description: "Placed third in the scientific writing competition.",
  },
  {
    id: "ozt-award-2023",
    category: "achievement",
    title: "Top 15 · OZT Award",
    organization: "OZT Award 2023",
    startDate: "2023",
    description: "Ranked among the top 15 out of 4,860 TPB students.",
  },
];
