// src/i18n/en.ts
export type Translations = {
    name: string;
    flag: string;
    home: {
        badge: string;
        title: [string, string];
        prev: string;
        specialization: Array<string>;
        about: string;
        viewProjects: string;
        contact: string;
        downloadCv: string;
        playgroundBtn: string;
    };
    navbar: {
        home: string;
        about: string;
        skills: string;
        portfolio: string;
        playground: string;
        cv: string;
        contact: string;
        roleSubtitle: string;
    };
    about: {
        badge: string;
        title: string;
        header: string;
        columns: [
            { title: string; desc: string },
            { title: string; desc: string },
            { title: string; desc: string }
        ];
    };
    skills: {
        badge: string;
        title: string;
        description: string;
        domains: Array<{
            title: string;
            subtitle: string;
        }>;
    };
    portfolio: {
        badge: string;
        title: string;
        description: string;
        allTag: string;
        caseStudy: string;
        sourceCode: string;
        seeOnGithub: string;
        seeWebsite: string;
    };
    resume: {
        badge: string;
        title: string;
        degree: string;
        university: string;
        focus: string;
        languagesTitle: string;
        downloadButton: string;
    };
    contact: {
        title: string;
        text: string;
        email: string;
        github: string;
        linkedin: string;
    };
};

const en: Translations = {
    name: "English",
    flag: "fi-us",
    home: {
        badge: "OPEN TO INTERNSHIPS & JUNIOR ROLES",
        title: ["Engineering", "Portfolio"],
        prev: "I'm a",
        specialization: [
            "Software & Data Engineer",
            "Applied ML Practitioner",
            "Backend & Systems Builder"
        ],
        about: "Final-year Computer Science student focused on Software Engineering, Data Pipelines, and Applied Machine Learning. Experienced building end-to-end systems—from 51.4M-record forecasting pipelines and PostgreSQL schemas to distributed Go services and C++17 engines.",
        viewProjects: "View Selected Work",
        contact: "Get in Touch",
        downloadCv: "Download CV (PDF)",
        playgroundBtn: "Launch Computational Lab",
    },
    navbar: {
        home: "Home",
        about: "Profile",
        skills: "Skills",
        portfolio: "Projects",
        playground: "Playground",
        cv: "Curriculum Vitae",
        contact: "Contact",
        roleSubtitle: "Systems & Algorithms",
    },
    about: {
        badge: "FOCUS AREAS",
        title: "About Me",
        header: "Three areas I work on across my personal and university projects.",
        columns: [
            {
                title: "Data Pipelines & Tabular ML",
                desc: "Cleaning large raw datasets (Polars, SQL), preventing data leakage in time-series splits, and evaluating LightGBM, PyTorch, and SVD models."
            },
            {
                title: "Backend & Databases",
                desc: "Building REST APIs and worker services in Python, Go, and Java Spring Boot backed by PostgreSQL schemas with strict constraints."
            },
            {
                title: "Systems & Interactive Web",
                desc: "Writing multithreaded C++17 networking and GPU compute code, plus fast static dashboards in Astro and Preact."
            }
        ]
    },
    skills: {
        badge: "SKILLS",
        title: "Technologies & Tools",
        description: "Languages, frameworks, and tools I use for web development, backends, databases, and graphics.",
        domains: [
            {
                title: "Languages",
                subtitle: "Software development, scripting, and systems programming"
            },
            {
                title: "Backend & Databases",
                subtitle: "Web services, REST/GraphQL APIs, and data storage"
            },
            {
                title: "Frontend, Graphics & Tools",
                subtitle: "User interfaces, graphics libraries, and version control"
            }
        ]
    },
    portfolio: {
        badge: "PROJECTS",
        title: "Selected Projects",
        description: "A selection of projects I've built across web, machine learning, and systems.",
        allTag: "All",
        caseStudy: "Case Study →",
        sourceCode: "Source Code",
        seeOnGithub: "View on GitHub",
        seeWebsite: "Live Site",
    },
    resume: {
        badge: "EDUCATION",
        title: "Education & Background",
        degree: "B.S. in Computer Science (Final-Year Student)",
        university: "Universidad Peruana de Ciencias Aplicadas (UPC)",
        focus: "Core coursework completed; available immediately for pre-professional internships and junior engineering roles.",
        languagesTitle: "Language Proficiencies",
        downloadButton: "Download Curriculum Vitae (PDF) ↓"
    },
    contact: {
        title: "Contact Information",
        text: "I'm always open to discussing new opportunities, collaborations, or just connecting. Feel free to reach out.",
        email: "Email",
        github: "GitHub",
        linkedin: "LinkedIn"
    }
};

export default en;
