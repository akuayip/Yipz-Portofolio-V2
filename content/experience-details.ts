import { compareExperienceDates, experienceItems } from "./experience";

type RoleProfile = {
  context: string;
  contributions?: string[];
  outcome?: string;
};

export const experienceRoleProfiles: Record<string, RoleProfile> = {
  "freelance-ai-ml-engineer": {
    context: "My independent practice focuses on the engineering work behind AI and machine learning projects, from understanding the problem to building and evaluating a solution.",
  },
  "brightchamps-coding-ai-instructor": {
    context: "My role at BrightChamps combines instruction in coding with teaching artificial intelligence concepts.",
  },
  "apple-developer-academy": {
    context: "The Academy projects covered six apps: Heltek, FiSharee, JournEase, Foammy, Journeo, and frienDS. Their problems ranged from fish identification and travel document organization to guided vocabulary practice.",
    contributions: [
      "Turned findings from user research into prototypes, then implemented and tested features in Swift, SwiftUI, and UIKit. Used SwiftData for app data where needed.",
      "Prepared labeled image, video, and text data across Academy projects.",
      "Used MVVM and Clean Architecture to separate UI, business logic, and data. Collaborated through Git and gained experience with automated builds, testing, and release preparation.",
    ],
  },
  "brin-internship": {
    context: "BRIN needed a clearer way to monitor research outputs, including publications, achievements, intellectual property, and prototypes.",
    contributions: [
      "Used Python to transform and map research data for reporting and visualization.",
      "Helped build SMART BRIN with React and Laravel so teams could review research records and performance from an interactive dashboard.",
      "Integrated Mistral into an automated metadata extraction pipeline covering five types of research document.",
    ],
    outcome: "In the project evaluation, the extraction pipeline reached 92.05% accuracy and averaged 3.83 seconds per document.",
  },
  "idx-partners-data-science": {
    context: "This remote project used business questions to frame predictive modeling tasks in Python.",
    contributions: [
      "Explored and cleaned datasets, investigated patterns, and engineered features before training.",
      "Built classification and regression models and compared performance metrics to assess predictive reliability.",
      "Presented the results with visualizations and translated the findings into considerations for business decisions.",
    ],
  },
  "itera-data-mining-assistant": {
    context: "I supported four undergraduate courses at ITERA: Data Mining, Probability & Statistics, Database Management, and Introduction to Computer and Software II.",
    contributions: [
      "Delivered classes and labs on programming, algorithms, and data structures using Python, C++, and SQL.",
      "Supervised Python labs on preprocessing, pattern discovery, and implementing machine learning models.",
      "Mentored students in schema design, normalization, and complex SQL queries. Graded coursework and exams and gave feedback on debugging and problem-solving.",
    ],
  },
  "hmif-external-department-head": {
    context: "HMIF represents ITERA's Informatics Engineering students. I led the department responsible for building relationships with external organizations.",
    contributions: [
      "Set partnership priorities, identified potential collaborators, and led outreach and pitching across three departments.",
      "Worked with commercialization and monetization teams to align proposed collaborations with the association's goals.",
      "Negotiated and maintained relationships as partnerships moved from initial outreach to ongoing collaboration.",
    ],
    outcome: "The department established and maintained collaborations with 50 or more external partners during the period reported in the CV.",
  },
  "hmif-external-affairs-staff": {
    context: "As part of the External Affairs Department, I supported the work that turned prospective contacts into collaboration opportunities.",
    contributions: [
      "Identified prospective partners, supported outreach, and coordinated opportunities across three departments.",
      "Worked with commercialization and monetization teams to align partnership activities with the student association's priorities.",
    ],
  },
  "fepora-research-lead": {
    context: "I led the research subdivision for ITERA's 2024 prototype festival, which involved coordinating exhibitors and their requirements.",
    contributions: [
      "Coordinated more than 100 exhibition tenants and checked that their needs aligned with festival requirements.",
      "Delegated work and tracked progress within the subdivision.",
      "Coordinated with event management, field operations, and security when operational issues needed resolution.",
    ],
  },
  "pplk-2024-technology": {
    context: "The technology team supported PPLK, ITERA's campus orientation program, through its 2024 website.",
    contributions: [
      "Turned interface designs into responsive web pages for the orientation program.",
      "Worked with the front-end team to keep pages consistent and usable. Tested the site, diagnosed issues, and helped maintain it.",
    ],
  },
  "pplk-2023-mentor": {
    context: "My role in ITERA’s 2023 campus orientation was mentoring. The separate PPLK 2024 entry covers my web development work for the following year’s program.",
  },
  "permikomnas-conference": {
    context: "I chaired Session 3 at the 15th PERMIKOMNAS regional conference in Lampung.",
  },
  "hmif-refreshment-2024": {
    context: "I led the team assigned to timekeeping for HMIF ITERA’s Refreshment 2024 event.",
  },
  "hmif-igt-tpb-2024": {
    context: "I served as the timekeeping lead for IGT TPB 2024, a separate event organized by HMIF ITERA.",
  },
  "hmif-mengabdi-2024": {
    context: "I joined the education-focused HMIF Mengabdi 2024 activity as volunteer staff.",
  },
  "hmif-ramah-tamah-2024": {
    context: "I served on the volunteer staff for HMIF ITERA’s Ramah Tamah 2024 event.",
  },
};

export const experienceProfileItems = experienceItems
  .filter((item) => !item.sample && Object.hasOwn(experienceRoleProfiles, item.id))
  .sort(compareExperienceDates);
