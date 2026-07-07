export interface SkillGroup {
  category: string;
  icon: string;
  color: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    icon: "code",
    color: "blue",
    skills: ["Python", "JavaScript", "TypeScript", "PHP", "Dart", "Java"],
  },
  {
    category: "Backend",
    icon: "server",
    color: "violet",
    skills: ["FastAPI", "Node.js", "Express", "Django", "Symfony"],
  },
  {
    category: "Frontend",
    icon: "monitor",
    color: "cyan",
    skills: ["Angular", "Tailwind CSS", "Bootstrap", "HTML5", "CSS3"],
  },
  {
    category: "Mobile",
    icon: "smartphone",
    color: "green",
    skills: ["Flutter", "Firebase", "Dart"],
  },
  {
    category: "Databases",
    icon: "database",
    color: "orange",
    skills: ["PostgreSQL", "MySQL", "MariaDB", "SQLite"],
  },
  {
    category: "DevOps & CI/CD",
    icon: "container",
    color: "rose",
    skills: ["Docker", "Docker Compose", "GitHub Actions", "CI/CD"],
  },
  {
    category: "Linux & Security",
    icon: "shield",
    color: "amber",
    skills: [
      "RHEL",
      "Ubuntu",
      "Rocky Linux",
      "Zabbix",
      "OWASP Top 10",
      "Networking",
    ],
  },
];
