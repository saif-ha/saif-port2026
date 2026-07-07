export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  bullets: string[];
}

export const experiences: Experience[] = [
  {
    id: "dxc",
    role: "Software Engineering Intern",
    company: "DXC Technology",
    period: "Jan 2024 – May 2024",
    type: "Internship",
    bullets: [
      "Developed and maintained enterprise-level web applications using modern frameworks and best practices.",
      "Collaborated with cross-functional teams to deliver software solutions on schedule.",
      "Participated in Agile ceremonies, code reviews, and technical design discussions.",
      "Gained exposure to large-scale infrastructure and DevOps workflows.",
    ],
  },
  {
    id: "beecoders",
    role: "Web Development Intern",
    company: "BeeCoders",
    period: "Jul 2023",
    type: "Internship",
    bullets: [
      "Built and enhanced web features using modern frontend and backend technologies.",
      "Contributed to UI/UX improvements and REST API integrations.",
      "Worked closely with senior developers to ship production-ready code.",
    ],
  },
  {
    id: "zpa",
    role: "IT Intern",
    company: "ZPA — Zoraga Pièce Auto",
    period: "Jul 2022",
    type: "Internship",
    bullets: [
      "Supported internal IT infrastructure, network maintenance, and hardware troubleshooting.",
      "Assisted in managing Linux-based systems and documenting technical procedures.",
    ],
  },
  {
    id: "freelance",
    role: "Freelance Web Developer",
    company: "Self-Employed",
    period: "2022 – Present",
    type: "Freelance",
    bullets: [
      "Delivered full-stack web projects for clients across various industries.",
      "Handled requirements gathering, design, implementation, and deployment end-to-end.",
      "Built e-commerce platforms, business websites, and custom web applications.",
    ],
  },
];
