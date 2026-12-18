// src/i18n/es.ts
import type { Translations } from "./en";

const es: Translations = {
    name: "Español",
    flag: "fi-es",
    home: {
        badge: "DISPONIBLE PARA PRÁCTICAS Y ROLES JUNIOR",
        title: ["Portafolio de", "Ingeniería"],
        prev: "Soy",
        specialization: [
            "Ingeniero de Software y Datos",
            "Practicante de ML Aplicado",
            "Desarrollador Backend y Sistemas"
        ],
        about: "Estudiante de últimos ciclos de Ciencias de la Computación enfocado en Ingeniería de Software, Pipelines de Datos y Machine Learning Aplicado. Experiencia construyendo sistemas completos: desde pipelines sobre +51.4M de registros y PostgreSQL hasta servicios en Go y motores en C++17.",
        viewProjects: "Ver Proyectos",
        contact: "Contactar",
        downloadCv: "Descargar CV (PDF)",
        playgroundBtn: "Laboratorio Computacional",
    },
    navbar: {
        home: "Inicio",
        about: "Perfil",
        skills: "Habilidades",
        portfolio: "Proyectos",
        playground: "Laboratorio",
        cv: "Curriculum Vitae",
        contact: "Contacto",
        roleSubtitle: "Sistemas y Algoritmos",
    },
    about: {
        badge: "ÁREAS DE ENFOQUE",
        title: "Acerca de mí",
        header: "Tres áreas en las que trabajo dentro de mis proyectos personales y universitarios.",
        columns: [
            {
                title: "Pipelines de Datos y ML Tabular",
                desc: "Limpieza de grandes volúmenes de datos (Polars, SQL), validación temporal sin fugas de datos y evaluación con LightGBM, PyTorch y SVD."
            },
            {
                title: "Backend y Bases de Datos",
                desc: "Desarrollo de APIs REST y servicios worker en Python, Go y Java Spring Boot sobre esquemas PostgreSQL con restricciones estrictas."
            },
            {
                title: "Sistemas y Web Interactiva",
                desc: "Programación multihilo en C++17 para redes y cómputo en GPU, junto con dashboards estáticos rápidos en Astro y Preact."
            }
        ]
    },
    skills: {
        badge: "HABILIDADES",
        title: "Tecnologías y Herramientas",
        description: "Herramientas y lenguajes con los que trabajo para desarrollo web, backend, bases de datos y gráficos.",
        domains: [
            {
                title: "Lenguajes",
                subtitle: "Desarrollo de software, scripting y lógica de bajo nivel"
            },
            {
                title: "Backend y Bases de Datos",
                subtitle: "Servicios web, APIs REST/GraphQL y almacenamiento de datos"
            },
            {
                title: "Frontend, Gráficos y Herramientas",
                subtitle: "Interfaces de usuario, librerías gráficas y control de versiones"
            }
        ]
    },
    portfolio: {
        badge: "PROYECTOS",
        title: "Proyectos Seleccionados",
        description: "Algunos de los proyectos que he desarrollado recientemente.",
        allTag: "Todos",
        caseStudy: "Ver Detalles →",
        sourceCode: "Código Fuente",
        seeOnGithub: "Ver en GitHub",
        seeWebsite: "Sitio Web",
    },
    resume: {
        badge: "EDUCACIÓN",
        title: "Educación y Trayectoria",
        degree: "Ciencias de la Computación (Últimos ciclos)",
        university: "Universidad Peruana de Ciencias Aplicadas (UPC)",
        focus: "Cursos de carrera completados; disponibilidad inmediata para prácticas preprofesionales y roles junior.",
        languagesTitle: "Dominio de Idiomas",
        downloadButton: "Descargar Currículum Vitae (PDF) ↓"
    },
    contact: {
        title: "Información de Contacto",
        text: "Siempre estoy abierto a nuevas oportunidades, colaboraciones o simplemente conversar. No dudes en escribirme.",
        email: "Correo",
        github: "GitHub",
        linkedin: "LinkedIn"
    }
};

export default es;
