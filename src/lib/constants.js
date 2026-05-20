
export const YEARS = ["2025-26", "2024-25", "2023-24", "2022-23", "2021-22", "Earlier"];

export const COURSE_TYPES = [
  "Engineering (BE / B.Tech)",
  "MBA / MMS",
  "BCS (Bachelor of Computer Science)",
  "BCA (Bachelor of Computer Applications)",
  "MCA Final Year Project",
  "BSc IT",
  "BSc Computer Science",
  "Diploma (Polytechnic)",
  "ME / M.Tech (Postgraduate Engineering)",
  "BBA",
  "BCom",
  "Other",
];

export const BRANCHES = [
  "Computer Science & Engineering (CSE)",
  "Information Technology (IT)",
  "Electronics & Telecommunication Engineering (ENTC / EXTC)",
  "Electronics & Computer Science (ECS)",
  "Mechanical Engineering",
  "Civil Engineering",
  "Electrical Engineering",
  "Chemical Engineering",
  "Instrumentation Engineering",
  "Artificial Intelligence & Data Science (AIDS)",
  "Artificial Intelligence & Machine Learning (AIML)",
  "Computer Engineering (CE)",
  "Biomedical Engineering",
  "Aerospace Engineering",
  "Automobile Engineering",
  "Production / Industrial Engineering",
  "Environmental Engineering",
  "Mining Engineering",
  "Structural Engineering (ME/Civil specialization)",
  "Other (specify)",
];

export const PROJECT_TYPES = ["Software", "Hardware", "Research", "Hardware+Software"];

export const DOMAIN_GROUPS = [
  {
    label: "Software",
    color: "from-violet-500 to-blue-500",
    items: [
      "React / Web App",
      "Machine Learning",
      "Deep Learning & Computer Vision",
      "Backend & API Development",
      "Full-Stack SaaS",
      "Mobile App (Android / Flutter / React Native)",
      "Data Science & Analytics",
      "Dashboard & Data Visualization",
      "Automation & Bots",
      "Cybersecurity & Networking",
      "Blockchain / Web3",
      "Cloud & DevOps",
      "Database Management System",
      "E-Commerce Platform",
      "ERP / CRM System",
    ],
  },
  {
    label: "Hardware & Embedded",
    color: "from-amber-500 to-orange-600",
    items: [
      "IoT & Embedded Systems (Arduino / ESP32 / Raspberry Pi)",
      "Robotics & Automation",
      "VLSI & Circuit Design",
      "Power Electronics & Drives",
      "Microcontroller Projects",
      "Sensor & Signal Processing",
      "Smart Systems (Home / Agriculture / City)",
      "Communication Systems (5G / RF / Antenna)",
      "PCB Design",
      "Drone & UAV Systems",
    ],
  },
  {
    label: "Research & Documentation",
    color: "from-emerald-500 to-teal-600",
    items: [
      "Research Paper (IEEE / ACM Format)",
      "Literature Review & Survey Paper",
      "Technical Project Report",
      "Case Study (MBA / BBA)",
      "Feasibility Study",
      "Market Research Report",
    ],
  },
  {
    label: "Course-Specific",
    color: "from-pink-500 to-rose-600",
    items: [
      "Final Year Engineering Project (BE / B.Tech)",
      "MBA / MMS Final Year Project",
      "BCS / BCA Final Year Project",
      "MCA Final Year Project",
      "BSc IT / BSc CS Project",
      "Diploma (Polytechnic) Final Year Project",
      "ME / M.Tech Dissertation",
      "Other",
    ],
  },
];

export const ALL_DOMAINS = DOMAIN_GROUPS.flatMap((g) => g.items);

export const BUDGET_RANGES = [
  "Under ₹2,000",
  "₹2,000–₹5,000",
  "₹5,000–₹10,000",
  "₹10,000–₹20,000",
  "₹20,000+",
  "Open to discussion",
];

export const NEED_BY = ["ASAP", "Within 1 week", "Within 1 month", "Flexible"];

export const STUDY_YEARS = ["1st", "2nd", "3rd", "Final"];

export function domainColor(domain) {
  for (const g of DOMAIN_GROUPS) {
    if (g.items.includes(domain)) return g.color;
  }
  return "from-violet-500 to-blue-500";
}
