export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  featured: boolean;
  credential?: string;
  description: string;
  badgeColor: string;
}

export const certifications: Certification[] = [
  {
    id: "rhcsa",
    name: "Red Hat Certified System Administrator",
    issuer: "Red Hat",
    year: "2024",
    featured: true,
    description:
      "Industry-recognized certification validating expertise in RHEL system administration, including storage management, security, networking, and service configuration.",
    badgeColor: "red",
  },
  {
    id: "ansible",
    name: "Ansible EX294 Cert Prep",
    issuer: "LinkedIn Learning",
    year: "2024",
    featured: false,
    description:
      "Comprehensive preparation covering Ansible automation, playbook design, roles, inventory management, and infrastructure-as-code principles.",
    badgeColor: "blue",
  },
  {
    id: "grc",
    name: "Cybersecurity GRC Foundations",
    issuer: "LinkedIn Learning",
    year: "2023",
    featured: false,
    description:
      "Foundational knowledge in Governance, Risk, and Compliance frameworks, security policy design, and risk assessment methodologies.",
    badgeColor: "green",
  },
];
