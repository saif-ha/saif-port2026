import type { Locale } from "./site";
type Story = {
  summary: string;
  problem: string;
  approach: string;
  result: string;
};
export type Project = {
  slug: string;
  title: string;
  category: "security" | "development";
  tech: string[];
  flow: string[];
  github?: string;
  story: Record<Locale, Story>;
};
const tunisianProjects: Record<string, string> = {
  "super-control": "تطوير Full Stack بـ FastAPI وWebSocket وAngular.",
  khedmago: "تطوير تطبيق موبايل بـ Flutter وFirebase.",
  "educational-management":
    "منصّة إدارة تعليم بمصادقة JWT وتحكّم في الصلاحيات حسب الأدوار.",
  ecommerce: "تطوير موقع تجارة إلكترونية بـ PHP وMySQL.",
};
// TODO: owner-confirmed repository URLs for projects without a github property.
export const projects: Project[] = [
  {
    slug: "mini-siem",
    title: "Mini-SIEM / SOC",
    category: "security",
    tech: [
      "Nginx",
      "Fluent Bit",
      "OpenSearch",
      "Docker",
      "TF-IDF",
      "Linear SVM",
      "Scikit-learn",
      "Python",
      "SHAP",
    ],
    flow: ["HTTP", "Fluent Bit", "OpenSearch", "SVM / WAF"],
    story: {
      ar: {
        summary:
          "كشف ذكي لهجمات HTTP، من اللوغات لتخفيف الهجمات مع تفسير القرارات.",
        problem: "نكشف خمسة أنواع من هجمات HTTP ونفسّر قرارات الموديل.",
        approach:
          "لوغات Nginx تمرّ عبر Fluent Bit لـ OpenSearch. TF-IDF وLinear SVM يصنّفوا الطلبات وSHAP يفسّر التوقّعات. تخفيف الهجمات بالـ WAF فيه إمكانية الرجوع في اللاب.",
        result:
          "نتيجة F1 بـ 99.58% على HTTPParams. هاذي تجربة على داتا اختبار، موش قياس لدقّة الكشف في بيئة إنتاج.",
      },
      en: {
        summary:
          "Intelligent HTTP attack detection, from logs to explainable mitigation.",
        problem:
          "Detect five families of HTTP attacks and make model decisions understandable.",
        approach:
          "Nginx logs flow through Fluent Bit into OpenSearch. TF-IDF and a Linear SVM classify requests; SHAP explains predictions. WAF mitigation includes rollback in the lab.",
        result:
          "F1 of 99.58% on HTTPParams. This is a dataset evaluation, not a claim about production detection accuracy.",
      },
      fr: {
        summary:
          "Détection intelligente d'attaques HTTP, des logs à la remédiation explicable.",
        problem:
          "Détecter cinq familles d'attaques HTTP et comprendre les décisions du modèle.",
        approach:
          "Les logs Nginx passent par Fluent Bit vers OpenSearch. TF-IDF et un SVM linéaire classent les requêtes ; SHAP explique les prédictions. La mitigation WAF inclut un retour arrière en laboratoire.",
        result:
          "F1 de 99,58 % sur HTTPParams. Il s'agit d'une évaluation sur un jeu de données, pas d'une mesure de détection en production.",
      },
    },
  },
  {
    slug: "blue-team-lab",
    title: "Blue Team Lab",
    category: "security",
    tech: [
      "Suricata",
      "Zeek",
      "Wazuh",
      "Splunk (lab)",
      "VMware Workstation",
      "Log analysis",
      "Linux",
      "TCP/IP",
    ],
    flow: ["VMware", "Suricata / Zeek", "Wazuh", "Splunk"],
    story: {
      ar: {
        summary: "كشف تهديدات الشبكة والأجهزة في لاب فيه عدّة آلات افتراضية.",
        problem: "نحلّل مسح الشبكة وأحداث SSH وICMP من بيانات الأجهزة والشبكة.",
        approach:
          "بيئة VMware فيها عدّة آلات افتراضية تجمع Suricata وZeek وWazuh وSplunk. قواعد التنبيه تربط إشارات الشبكة والأجهزة للتحقيق.",
        result:
          "تحقيقات في اللاب على أحداث SSH وICMP ومسح الشبكة، بقواعد كشف. موش نتائج استجابة لحوادث في بيئة إنتاج.",
      },
      en: {
        summary:
          "Network and host detection across a multi-VM investigation lab.",
        problem:
          "Investigate network scans and SSH / ICMP events across hosts and network telemetry.",
        approach:
          "A multi-VM VMware environment combines Suricata, Zeek, Wazuh and Splunk. Alert rules connect network and host signals for investigation.",
        result:
          "Lab investigations of SSH, ICMP and scan events, supported by detection rules. No production incident-response claims.",
      },
      fr: {
        summary:
          "Détection réseau et hôte dans un laboratoire d'investigation multi-VM.",
        problem:
          "Investiguer les scans réseau et les événements SSH / ICMP à partir de plusieurs sources.",
        approach:
          "Un environnement VMware multi-VM associe Suricata, Zeek, Wazuh et Splunk. Des règles d'alerte relient les signaux réseau et hôte.",
        result:
          "Investigations en laboratoire sur les événements SSH, ICMP et scans, avec des règles de détection. Aucun résultat de réponse à incident en production n'est revendiqué.",
      },
    },
  },
  {
    slug: "lastvault",
    title: "LastVault",
    category: "security",
    tech: ["AES-256-GCM", "RSA", "TOTP", "HMAC", "GitLab CI/CD", "Kubernetes"],
    flow: ["TOTP", "AES-256-GCM", "HMAC audit", "Kubernetes"],
    story: {
      ar: {
        summary: "مدير أسرار مبني على التشفير وأمان النشر.",
        problem:
          "نحمي الأسرار ونحافظ على سجلّ قابل للتدقيق مع نشر مراقب للتحديثات.",
        approach:
          "AES-256-GCM وRSA، مصادقة ثنائية بـ TOTP وسجلّ تدقيق HMAC. Pipeline GitLab CI/CD بسبعة مراحل يدعم النشر على Kubernetes.",
        result:
          "مشروع يجمع التشفير، المصادقة، سجلّ التدقيق وpipeline للنشر باش يدير الأسرار بأمان.",
      },
      en: {
        summary:
          "A secrets manager with cryptography and delivery security at its core.",
        problem:
          "Protect secrets and retain an auditable history while delivering changes through a controlled pipeline.",
        approach:
          "AES-256-GCM, RSA, TOTP two-factor authentication and an HMAC audit log. A seven-stage GitLab CI/CD pipeline supports Kubernetes deployment.",
        result:
          "A secure secrets-management project combining encryption, authentication, audit logging and a deployment pipeline.",
      },
      fr: {
        summary:
          "Un gestionnaire de secrets fondé sur la cryptographie et la sécurité de livraison.",
        problem:
          "Protéger les secrets et conserver un historique auditable avec une livraison contrôlée.",
        approach:
          "AES-256-GCM, RSA, authentification TOTP à deux facteurs et journal d'audit HMAC. Pipeline GitLab CI/CD en sept étapes et déploiement Kubernetes.",
        result:
          "Un projet de gestion des secrets associant chiffrement, authentification, audit et pipeline de déploiement.",
      },
    },
  },
  {
    slug: "searescue",
    title: "SeaRescue",
    category: "security",
    tech: ["AWS", "IAM", "EC2", "S3", "RDS", "CloudTrail", "CloudWatch"],
    flow: ["AWS assets", "10 tests", "Findings", "Remediation"],
    story: {
      ar: {
        summary: "تدقيق أمان AWS بالاعتماد على ISO 27001 وNIS2 كمراجع.",
        problem: "نقيّم ضوابط أمان AWS ونحوّل النقائص لخطّة إصلاح واضحة.",
        approach:
          "مراجعة IAM وEC2 وS3 وRDS وCloudTrail وCloudWatch عبر عشرة اختبارات، بالرجوع لـ ISO 27001 وNIS2.",
        result:
          "ثمانية اختبارات مغطّاة وزوز مغطّين جزئياً، مع خطّة إصلاح. هذا مشروع تدقيق، موش شهادة مطابقة.",
      },
      en: {
        summary: "An AWS cloud security audit informed by ISO 27001 and NIS2.",
        problem:
          "Assess AWS security controls and turn gaps into actionable remediation.",
        approach:
          "Review IAM, EC2, S3, RDS, CloudTrail and CloudWatch against ten audit tests, with ISO 27001 / NIS2 as reference frameworks.",
        result:
          "Eight tests covered, two partially covered, and a remediation plan. This is an audit project, not a compliance certification.",
      },
      fr: {
        summary:
          "Audit de sécurité AWS avec ISO 27001 et NIS2 comme référentiels.",
        problem:
          "Évaluer les contrôles de sécurité AWS et proposer des actions de remédiation.",
        approach:
          "Revue d'IAM, EC2, S3, RDS, CloudTrail et CloudWatch au travers de dix tests, en référence à ISO 27001 / NIS2.",
        result:
          "Huit tests couverts, deux partiellement couverts et un plan de remédiation. Il s'agit d'un projet d'audit, pas d'une certification de conformité.",
      },
    },
  },
  ...(
    [
      [
        "super-control",
        "Super-Control",
        ["FastAPI", "WebSocket", "Angular"],
        "Full-stack work with FastAPI, WebSocket and Angular.",
        "Développement full-stack avec FastAPI, WebSocket et Angular.",
      ],
      [
        "khedmago",
        "KhedmaGo",
        ["Flutter", "Firebase"],
        "Mobile development with Flutter and Firebase.",
        "Développement mobile avec Flutter et Firebase.",
      ],
      [
        "educational-management",
        "Educational Management Platform",
        ["Angular", "FastAPI", "PostgreSQL", "JWT", "RBAC"],
        "An educational management platform with JWT authentication and role-based access control.",
        "Une plateforme de gestion éducative avec authentification JWT et contrôle d'accès par rôles.",
      ],
      [
        "ecommerce",
        "E-commerce",
        ["PHP", "MySQL"],
        "Full-stack e-commerce development with PHP and MySQL.",
        "Développement e-commerce full-stack avec PHP et MySQL.",
      ],
    ] as [string, string, string[], string, string][]
  ).map(([slug, title, tech, en, fr]): Project => ({
    slug,
    title,
    tech,
    category: "development",
    flow: tech,
    story: {
      ar: {
        summary: tunisianProjects[slug],
        problem: tunisianProjects[slug],
        approach: tech.join(" + "),
        result: "مشروع Full Stack. نجم نقدّم التفاصيل والوثائق كي نحكيو مباشرة.",
      },
      en: {
        summary: en,
        problem: en,
        approach: tech.join(" + "),
        result:
          "Full-stack project. A detailed case study and supporting assets can be discussed directly.",
      },
      fr: {
        summary: fr,
        problem: fr,
        approach: tech.join(" + "),
        result:
          "Projet full-stack. Les détails et les supports peuvent être présentés lors d'un échange.",
      },
    },
  })),
];
