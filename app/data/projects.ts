export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  techColors: Record<string, string>;
  github: string;
  demo?: string;
  image?: string; // path to screenshot in /public/projects/ — replace placeholder
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "super-control",
    title: "Super-Control",
    description:
      "Real-time classroom supervision platform with live screen monitoring, screenshot capture, and remote control capabilities.",
    longDescription:
      "A multi-client real-time supervision system built for educational environments. Features a Python/FastAPI backend with WebSocket and TCP socket communication, enabling live screen monitoring, screenshot capture on demand, and full remote-control functionality — all managed through a responsive Angular web dashboard.",
    tech: ["Python", "FastAPI", "Angular", "WebSockets", "TCP Sockets", "REST API"],
    techColors: {
      Python: "blue",
      FastAPI: "green",
      Angular: "red",
      WebSockets: "violet",
      "TCP Sockets": "amber",
      "REST API": "cyan",
    },
    github: "https://github.com/saif-ha",
    demo: undefined,
    image: undefined, // Replace with "/projects/super-control.png"
    featured: true,
  },
  {
    id: "khedmago",
    title: "KhedmaGo",
    description:
      "Service marketplace mobile app connecting customers with providers across IT, plumbing, electrical, and cybersecurity services.",
    longDescription:
      "A full-featured Flutter mobile application backed by Firebase. Supports user authentication, provider profiles, service search & filtering, favorites, real-time chat, ratings & reviews, and booking management. Designed with a focus on UX and real-time data synchronization.",
    tech: ["Flutter", "Firebase", "Dart", "Firestore", "Auth", "Cloud Storage"],
    techColors: {
      Flutter: "cyan",
      Firebase: "amber",
      Dart: "blue",
      Firestore: "orange",
      Auth: "green",
      "Cloud Storage": "violet",
    },
    github: "https://github.com/saif-ha",
    demo: undefined,
    image: undefined, // Replace with "/projects/khedmago.png"
    featured: true,
  },
  {
    id: "edu-platform",
    title: "Educational Management Platform",
    description:
      "Full-stack web platform for educational institutions with JWT auth, role-based access control, and analytics dashboards.",
    longDescription:
      "An Angular + FastAPI + PostgreSQL platform tailored for educational management. Implements JWT-based authentication, granular role-based access control (admin, teacher, student), real-time dashboards, course management, and reporting functionality.",
    tech: ["Angular", "FastAPI", "PostgreSQL", "JWT", "Python", "TypeScript"],
    techColors: {
      Angular: "red",
      FastAPI: "green",
      PostgreSQL: "blue",
      JWT: "amber",
      Python: "violet",
      TypeScript: "cyan",
    },
    github: "https://github.com/saif-ha",
    demo: undefined,
    image: undefined, // Replace with "/projects/edu-platform.png"
    featured: false,
  },
  {
    id: "ecommerce",
    title: "E-Commerce Website",
    description:
      "Freelance-built full-stack e-commerce platform with product catalog, cart, checkout, and order management.",
    longDescription:
      "A production-ready e-commerce website built for a client, featuring a PHP/MySQL backend with a dynamic product catalog, shopping cart, secure checkout flow, admin panel for order management, and a clean, responsive frontend built with HTML, CSS, and vanilla JavaScript.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    techColors: {
      HTML: "orange",
      CSS: "blue",
      JavaScript: "amber",
      PHP: "violet",
      MySQL: "cyan",
    },
    github: "https://github.com/saif-ha",
    demo: undefined,
    image: undefined, // Replace with "/projects/ecommerce.png"
    featured: false,
  },
];
