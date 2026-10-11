export const dict = {
  en: {
    nav: { about: "about", experience: "experience", education: "education", projects: "projects", skills: "skills", contact: "contact", cv: "resume" },
    hero: {
      boot: [
        "> identify",
        "Imane Zouine — cybersecurity engineering student",
        "> status",
        "3rd year, Cybersécurité & Confiance Numérique — ENSAJ",
        "seeking a PFE internship, starting 2027",
      ],
      name: "Imane Zouine",
      tagline:
        "I build and break web applications — from secure Laravel platforms to the penetration tests that try to take them down. Currently finishing a cycle d'ingénieur in cybersecurity at ENSAJ, El Jadida.",
      viewProjects: "view projects",
      getInTouch: "get in touch",
    },
    about: {
      label: "transmission // about",
      p1: "I'm a third-year engineering student in Cybersecurity and Digital Trust at ENSAJ (École Nationale des Sciences Appliquées d'El Jadida), Université Chouaib Doukkali. My work sits at the intersection of building things and testing whether they hold up — I write application code, then put on the attacker's hat to see where it breaks.",
      p2: "Most recently I designed, built, and security-tested SBI Audit, a QHSE audit platform for an industrial company in Casablanca, following a three-wave S-SDLC process from architecture through a full penetration testing campaign. Outside coursework, I've explored zero-click prompt injection in LLM agents, built AI-driven tools for small retail businesses, and I follow Formula 1 closely enough that I've started thinking about race-strategy AI as my next red-teaming target.",
    },
    experience: {
      label: "trajectory // experience",
      jobs: [
        {
          role: "Stagiaire PFA — Full-stack development & security",
          org: "Société Boudenib Industrie (SBI), Casablanca",
          date: "Jul 2026 — Aug 2026",
          points: [
            "Designed and built SBI Audit, a QHSE audit management platform, with Laravel and PostgreSQL.",
            "Secured the application through an S-SDLC process and a penetration testing campaign (OWASP, PTES).",
            "Deployed to Azure with a CI/CD pipeline (GitHub Actions) and set up application monitoring.",
          ],
        },
        {
          role: "Développeuse Web (Stage)",
          org: "Prozy Digital Solutions SARL — remote",
          date: "Apr 2025 — Jun 2025",
          points: [
            "Built dynamic interfaces with Next.js and secure back-end APIs with NestJS for a POS SaaS platform.",
            "Integrated order, user, and inventory management modules in an agile team.",
          ],
        },
      ],
    },
    education: {
      label: "foundation // education",
      items: [
        {
          degree: "Engineering Cycle in Cybersecurity and Digital Trust",
          school: "ENSAJ (École Nationale des Sciences Appliquées d'El Jadida)",
          university: "Université Chouaib Doukkali",
          year: "3rd year",
          date: "2024 — 2027",
        },
      ],
    },
    projects: {
      label: "payload // projects",
      items: [
        {
          title: "SBI Audit",
          tag: "web · security",
          date: "2026",
          desc: "QHSE audit management platform for an industrial company. Laravel + PostgreSQL, OTP authentication, role-based access control, and a full OWASP/PTES penetration test before production.",
          stack: ["Laravel", "PostgreSQL", "Azure", "OWASP", "PTES"],
          link: "https://github.com/imaneTech/audit-app",
        },
        {
          title: "EchoLeak — Zero-Click Prompt Injection Analysis",
          tag: "research · CS50",
          date: "2026",
          desc: "Final project for Harvard's CS50 Introduction to Cybersecurity: a video presentation analyzing CVE-2025-32711, the first zero-click prompt injection vulnerability found in Microsoft 365 Copilot.",
          stack: ["LaTeX/Beamer", "LLM security"],
          link: null,
        },
        {
          title: "Small Business AI Assistant",
          tag: "hackathon · RLC Hacks 2026",
          date: "2026",
          desc: "Solo build for the Small Business AI track: an AI-driven analytics web app for Moroccan retail shop owners, built on Laravel with role-based permissions.",
          stack: ["Laravel", "Spatie Permission", "AI"],
          link: null,
        },
        {
          title: "Intrusion Detection System",
          tag: "security · ML",
          date: "Feb — May 2026",
          desc: "Attack detection system (brute force, port scans) combining machine learning with automated system and network log analysis.",
          stack: ["Python", "ML", "Log analysis"],
          link: null,
        },
        {
          title: "CI/CD Deployment Pipeline",
          tag: "devops",
          date: "Apr 2026",
          desc: "Automated CI/CD pipeline with Jenkins, containerized environments with Docker, and continuous GitOps deployment via Argo CD.",
          stack: ["Jenkins", "Docker", "Argo CD"],
          link: null,
        },
      ],
      viewRepo: "view repo",
    },
    skills: {
      label: "telemetry // skills",
      groups: [
        { label: "Offensive security", items: ["Burp Suite", "sqlmap", "OWASP ZAP", "Nikto", "Nmap", "MobSF", "APKTool", "JADX"] },
        { label: "DFIR & analysis", items: ["Wireshark", "Volatility", "Suricata"] },
        { label: "Frameworks & standards", items: ["OWASP Top 10", "ISO 27005", "EBIOS-RM", "STRIDE", "S-SDLC", "PTES"] },
        { label: "Development", items: ["Laravel", "Next.js", "NestJS", "PostgreSQL", "React", "Spring Boot"] },
        { label: "DevOps & cloud", items: ["Docker", "Jenkins", "Argo CD", "GitHub Actions", "Azure"] },
      ],
    },
    certifications: {
      label: "log // certifications",
      items: [
        { name: "Ethical Hacker — Cisco Networking Academy", date: "Sep 2026", org: "CISCO", image: "/certs/cybersecurity-cisco.png", pdf: "/certs/cybersecurity-cisco.pdf" },
        { name: "AWS Academy Graduate — Engineering Operations Technicians", date: "Sep 2026", org: "AWS", image: "/certs/aws-academy.png", pdf: "/certs/aws-academy.pdf" },
        { name: "CS50: Introduction to Cybersecurity — Harvard", date: "2026", org: "CS50", image: "/certs/cs50-cybersecurity.png", pdf: "/certs/cs50-cybersecurity.pdf" },
        { name: "AWS Academy Graduate — Microservices and CI/CD Pipeline Builder", date: "Apr 2026", org: "AWS", image: "/certs/aws-academy.png", pdf: "/certs/aws-academy.pdf" },
        { name: "DevOps Pre-Requisite Course (KodeKloud) — freeCodeCamp Labs", date: "Feb 2026", org: "KODE", image: "/certs/devops-kodekloud.png", pdf: "/certs/devops-kodekloud.pdf" },
        { name: "Back End Development and APIs — freeCodeCamp", date: "Apr 2025", org: "FCC", image: "/certs/backend-freecodecamp.png", pdf: "/certs/backend-freecodecamp.pdf" },
        { name: "SQL (Advanced) — HackerRank", date: "Dec 2024", org: "HR", image: "/certs/sql-advanced-hackerrank.png", pdf: "/certs/sql-advanced-hackerrank.pdf" },
        { name: "Introduction to Cybersecurity — Cisco Networking Academy", date: "Jul 2024", org: "CISCO", image: "/certs/cybersecurity-cisco.png", pdf: "/certs/cybersecurity-cisco.pdf" },
      ],
    },
    contact: {
      label: "uplink // contact",
      p1: "I'm looking for a PFE internship starting in 2027. If a cybersecurity or full-stack role at your organization could use someone who's equally comfortable writing the code and trying to break it, I'd like to hear from you.",
      email: "zn.imane0@gmail.com",
      github: "https://github.com/ImaneTech",
      linkedin: "https://linkedin.com/in/REPLACE_ME",
      downloadCv: "download CV",
    },
    footer: "built by Imane Zouine",
  },
  fr: {
    nav: { about: "profil", experience: "expérience", education: "formation", projects: "projets", skills: "compétences", contact: "contact", cv: "cv" },
    hero: {
      boot: [
        "> identifier",
        "Imane Zouine — étudiante ingénieure en cybersécurité",
        "> statut",
        "3ème année, Cybersécurité & Confiance Numérique — ENSAJ",
        "recherche un stage PFE, à partir de 2027",
      ],
      name: "Imane Zouine",
      tagline:
        "Je construis et je teste des applications web — des plateformes Laravel sécurisées aux tests d'intrusion qui essaient de les faire tomber. Actuellement en cycle d'ingénieur en cybersécurité à l'ENSAJ, El Jadida.",
      viewProjects: "voir les projets",
      getInTouch: "me contacter",
    },
    about: {
      label: "transmission // profil",
      p1: "Je suis étudiante en 3ème année du cycle d'ingénieur en Cybersécurité et Confiance Numérique à l'ENSAJ (École Nationale des Sciences Appliquées d'El Jadida), Université Chouaib Doukkali. Mon travail se situe à la croisée du développement et des tests de robustesse — j'écris du code applicatif, puis j'endosse le rôle de l'attaquant pour voir où il cède.",
      p2: "Récemment, j'ai conçu, développé et sécurisé SBI Audit, une plateforme d'audits QHSE pour une entreprise industrielle à Casablanca, suivant une démarche S-SDLC en trois vagues, de l'architecture jusqu'à une campagne complète de tests d'intrusion. En dehors des cours, j'ai exploré l'injection de prompt zero-click dans les agents LLM, construit des outils IA pour les petits commerces, et je suis la Formule 1 d'assez près pour envisager une IA de stratégie de course comme prochaine cible de red-teaming.",
    },
    experience: {
      label: "trajectoire // expérience",
      jobs: [
        {
          role: "Stagiaire PFA — Développement full-stack & sécurité",
          org: "Société Boudenib Industrie (SBI), Casablanca",
          date: "Juil 2026 — Août 2026",
          points: [
            "Conception et développement de SBI Audit, plateforme de gestion des audits QHSE, avec Laravel et PostgreSQL.",
            "Sécurisation de l'application via une démarche S-SDLC et une campagne de tests d'intrusion (OWASP, PTES).",
            "Déploiement sur Azure avec pipeline CI/CD (GitHub Actions) et mise en place d'une supervision applicative.",
          ],
        },
        {
          role: "Développeuse Web (Stage)",
          org: "Prozy Digital Solutions SARL — à distance",
          date: "Avr 2025 — Juin 2025",
          points: [
            "Interfaces dynamiques avec Next.js et API back-end sécurisées avec NestJS pour une plateforme SaaS de point de vente.",
            "Intégration de modules de gestion des commandes, utilisateurs et inventaire en équipe agile.",
          ],
        },
      ],
    },
    education: {
      label: "fondation // formation",
      items: [
        {
          degree: "Cycle d'ingénieur en Cybersécurité et Confiance Numérique",
          school: "ENSAJ (École Nationale des Sciences Appliquées d'El Jadida)",
          university: "Université Chouaib Doukkali",
          year: "3ème année",
          date: "2024 — 2027",
        },
      ],
    },
    projects: {
      label: "charge utile // projets",
      items: [
        {
          title: "SBI Audit",
          tag: "web · sécurité",
          date: "2026",
          desc: "Plateforme de gestion des audits QHSE pour une entreprise industrielle. Laravel + PostgreSQL, authentification OTP, contrôle d'accès par rôles, et un test d'intrusion complet (OWASP/PTES) avant mise en production.",
          stack: ["Laravel", "PostgreSQL", "Azure", "OWASP", "PTES"],
          link: "https://github.com/imaneTech/audit-app",
        },
        {
          title: "EchoLeak — Analyse d'injection de prompt zero-click",
          tag: "recherche · CS50",
          date: "2026",
          desc: "Projet final du cours CS50 Introduction to Cybersecurity de Harvard : une présentation vidéo analysant CVE-2025-32711, la première vulnérabilité d'injection de prompt zero-click découverte dans Microsoft 365 Copilot.",
          stack: ["LaTeX/Beamer", "Sécurité LLM"],
          link: null,
        },
        {
          title: "Assistant IA pour petits commerces",
          tag: "hackathon · RLC Hacks 2026",
          date: "2026",
          desc: "Projet solo pour le track Small Business AI : une application web d'analytique pilotée par IA pour les commerçants marocains, construite sur Laravel avec gestion des permissions par rôles.",
          stack: ["Laravel", "Spatie Permission", "IA"],
          link: null,
        },
        {
          title: "Système de détection d'intrusion",
          tag: "sécurité · ML",
          date: "Fév — Mai 2026",
          desc: "Système de détection d'attaques (brute force, scan de ports) combinant machine learning et analyse automatisée des logs système et réseau.",
          stack: ["Python", "ML", "Analyse de logs"],
          link: null,
        },
        {
          title: "Pipeline de déploiement CI/CD",
          tag: "devops",
          date: "Avr 2026",
          desc: "Pipeline CI/CD automatisée avec Jenkins, conteneurisation des environnements avec Docker, et déploiement continu GitOps via Argo CD.",
          stack: ["Jenkins", "Docker", "Argo CD"],
          link: null,
        },
      ],
      viewRepo: "voir le dépôt",
    },
    skills: {
      label: "télémétrie // compétences",
      groups: [
        { label: "Sécurité offensive", items: ["Burp Suite", "sqlmap", "OWASP ZAP", "Nikto", "Nmap", "MobSF", "APKTool", "JADX"] },
        { label: "DFIR & analyse", items: ["Wireshark", "Volatility", "Suricata"] },
        { label: "Référentiels & normes", items: ["OWASP Top 10", "ISO 27005", "EBIOS-RM", "STRIDE", "S-SDLC", "PTES"] },
        { label: "Développement", items: ["Laravel", "Next.js", "NestJS", "PostgreSQL", "React", "Spring Boot"] },
        { label: "DevOps & cloud", items: ["Docker", "Jenkins", "Argo CD", "GitHub Actions", "Azure"] },
      ],
    },
    certifications: {
      label: "journal // certifications",
      items: [
        { name: "Ethical Hacker — Cisco Networking Academy", date: "Sep 2026", org: "CISCO", image: "/certs/cybersecurity-cisco.png", pdf: "/certs/cybersecurity-cisco.pdf" },
        { name: "AWS Academy Graduate — Engineering Operations Technicians", date: "Sep 2026", org: "AWS", image: "/certs/aws-academy.png", pdf: "/certs/aws-academy.pdf" },
        { name: "CS50 : Introduction to Cybersecurity — Harvard", date: "2026", org: "CS50", image: "/certs/cs50-cybersecurity.png", pdf: "/certs/cs50-cybersecurity.pdf" },
        { name: "AWS Academy Graduate — Microservices and CI/CD Pipeline Builder", date: "Avr 2026", org: "AWS", image: "/certs/aws-academy.png", pdf: "/certs/aws-academy.pdf" },
        { name: "DevOps Pre-Requisite Course (KodeKloud) — freeCodeCamp Labs", date: "Fév 2026", org: "KODE", image: "/certs/devops-kodekloud.png", pdf: "/certs/devops-kodekloud.pdf" },
        { name: "Back End Development and APIs — freeCodeCamp", date: "Avr 2025", org: "FCC", image: "/certs/backend-freecodecamp.png", pdf: "/certs/backend-freecodecamp.pdf" },
        { name: "SQL (Advanced) — HackerRank", date: "Déc 2024", org: "HR", image: "/certs/sql-advanced-hackerrank.png", pdf: "/certs/sql-advanced-hackerrank.pdf" },
        { name: "Introduction to Cybersecurity — Cisco Networking Academy", date: "Juil 2024", org: "CISCO", image: "/certs/cybersecurity-cisco.png", pdf: "/certs/cybersecurity-cisco.pdf" },
      ],
    },
    contact: {
      label: "liaison // contact",
      p1: "Je recherche un stage PFE à partir de 2027. Si un poste en cybersécurité ou en full-stack dans votre organisation a besoin de quelqu'un à l'aise aussi bien pour écrire le code que pour essayer de le casser, n'hésitez pas à me contacter.",
      email: "zn.imane0@gmail.com",
      github: "https://github.com/ImaneTech",
      linkedin: "https://linkedin.com/in/REPLACE_ME",
      downloadCv: "télécharger le CV",
    },
    footer: "créé par Imane Zouine",
  },
} as const;

export type Lang = keyof typeof dict;
