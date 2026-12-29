import type { Content } from "./en";
import { en } from "./en";
import { toolGroups } from "./tools";

const [aiTools, cloudTools] = toolGroups;

export const es: Content = {
  ...en,
  links: [
    { label: "Inicio", url: "/" },
    { label: "CV", url: "/resume" },
    { label: "Contacto", url: "#contact" },
  ],
  jobTitle: "Ingeniero Senior de React Native y Frontend",
  statement: (
    <>
      Soy ingeniero de software con más de 8 años de experiencia en aplicaciones
      móviles y plataformas web. Trabajo principalmente con React Native y
      TypeScript, y escribo código nativo para iOS y Android cuando el producto
      lo necesita.
      <br />
      <br />
      Actualmente trabajo de forma remota en las apps móviles de Spin
      (Digital@Femsa), donde impulsé un servicio propio de actualizaciones OTA
      que entrega correcciones sin esperar una publicación en las tiendas.
      También uso agentes de IA como Claude y Cursor en mi trabajo de
      desarrollo.
    </>
  ),
  resumeStatement:
    "Ingeniero senior de React Native y frontend con más de 8 años de experiencia en plataformas móviles y web. Me enfoco en la arquitectura moderna, la estabilidad del producto y el rendimiento, y domino el trabajo con agentes de IA como Claude y Cursor.",
  location: "Querétaro, México",
  jobExperiences: [
    {
      ...en.jobExperiences[0],
      jobTitle: "Ingeniero de Software Senior",
      startDate: "Jul 2023",
      endDate: "Actualidad",
      location: "Monterrey, México (Remoto)",
      children:
        "Desarrollo soluciones transversales para el ecosistema móvil de Spin con React Native y TypeScript, junto con código nativo en iOS y Android. También trabajo en servicios del lado del servidor y en plataformas web internas con Next.js y TypeScript.\n\nImpulsé el desarrollo de un servicio propio de actualizaciones OTA que entrega correcciones y mejoras sin publicar en las tiendas, lo que redujo el tiempo de respuesta a incidentes y los costos operativos. También mejoré procesos de desarrollo y liberación.\n\nContribuí a un framework interno de seguridad para aplicaciones móviles y desarrollé una librería compartida de skills para agentes de IA, que da a los equipos de la empresa una estructura y un formato comunes.\n\nEn la parte nativa, apoyé la migración a TurboModules para modernizar la arquitectura y adapté las aplicaciones al ecosistema Huawei, resolviendo la ausencia de los servicios de Google.",
    },
    {
      ...en.jobExperiences[1],
      jobTitle: "Ingeniero de Software",
      startDate: "Nov 2020",
      endDate: "Jun 2023",
      location: "Querétaro, México",
      children:
        "En Grupo Códice contribuí al desarrollo de plataformas digitales a la medida para su red editorial. Construí soluciones web con WordPress y frameworks modernos como Next.js y Astro, y lideré el desarrollo de una app móvil multiplataforma de noticias con React Native. También diseñé e integré APIs internas para conectar portales web, aplicaciones móviles y sistemas administrativos, lo que ayudó a mejorar el rendimiento y la eficiencia operativa.",
    },
    {
      ...en.jobExperiences[2],
      jobTitle: "Ingeniero de Software Full Stack",
      startDate: "Ene 2019",
      endDate: "Oct 2020",
      location: "Celaya, México",
      children:
        "En Grupo Condumex desarrollé sistemas internos para optimizar las líneas de producción. Trabajé en frontend y backend, con soluciones que mejoraron la trazabilidad de los procesos y la eficiencia operativa. Colaboré con equipos de distintas plantas para asegurar la integración de los sistemas, su mantenibilidad y la mejora continua de las plataformas existentes.",
    },
    {
      ...en.jobExperiences[3],
      jobTitle: "Ingeniero de Software Jr.",
      companyName: "Mazda de México",
      startDate: "Ago 2018",
      endDate: "Ene 2019",
      location: "Salamanca, México",
      children:
        "En Mazda de México apoyé el mantenimiento y la mejora del sitio web de la empresa. Desarrollé módulos clave como el selector de modelos de vehículos y las páginas de contacto, en colaboración con el equipo de diseño para mejorar la experiencia de usuario y el rendimiento del sitio.",
    },
  ],
  education: {
    ...en.education,
    jobTitle: "Ingeniero de Software",
    location: "Guanajuato, México",
  },
  certifications: [
    "React Native Accelerator Program",
    "React Native",
    "Cumplimiento de las WCAG: Buenas prácticas de accesibilidad web",
  ],
  socialLinks: en.socialLinks.map((link) =>
    link.title === "Resume"
      ? { ...link, title: "CV en PDF", subtitle: "Descárgalo aquí" }
      : link,
  ),
  skills: {
    ...en.skills,
    mobileArchitecture: "Arquitectura móvil",
    nativeModules: "Módulos nativos (iOS / Android)",
    aiAgents: "Agentes de IA (Claude, Cursor)",
    frontendArchitecture: "Arquitectura frontend",
    performance: "Optimización de rendimiento",
    restApi: "Integración de APIs REST",
    apiDesign: "Diseño de APIs",
    ota: "Actualizaciones OTA",
    ciCd: "CI/CD y gestión de versiones",
    accessibility: "Accesibilidad web (WCAG)",
    security: "Seguridad de aplicaciones",
  },
  services: [
    {
      title: "Aplicaciones móviles",
      description:
        "Apps multiplataforma para iOS y Android con React Native y TypeScript, desde un producto nuevo hasta una app que ya está en producción.",
    },
    {
      title: "Módulos nativos y migraciones",
      description:
        "Código nativo para iOS y Android, migración a TurboModules y soporte para dispositivos Huawei sin servicios de Google.",
    },
    {
      title: "Plataformas web",
      description:
        "Sitios y herramientas internas con Next.js, Astro o WordPress, pensados para ser rápidos y fáciles de mantener.",
    },
    {
      title: "APIs e integraciones",
      description:
        "APIs que conectan tu sitio web, tu app móvil y tus sistemas administrativos.",
    },
  ],
  toolGroups: [
    {
      ...aiTools,
      title: "IA",
      note: "También trabajo con agentes de IA, skills reutilizables y flujos.",
    },
    { ...cloudTools, title: "Nube y automatización" },
  ],
  ui: {
    statement: "Perfil",
    skills: "Habilidades",
    links: "Enlaces",
    experience: "Experiencia",
    aiTools: "Herramientas",
    education: "Educación",
    certificates: "Certificados",
    toolsHeading: "Herramientas de IA y automatización",
    servicesHeading: "Cómo puedo ayudarte",
    contactPrompt: "¿Tienes un puesto remoto o un proyecto en mente?",
    contactButton: "Contáctame",
    contactGreeting: "Hola 👋🏻",
    contactEmail: "Envíame un correo",
    close: "cerrar",
    switchLanguage: "Switch to English",
  },
  seo: {
    title: "Cristhian Valadez | Ingeniero Senior de React Native y Frontend",
    description:
      "Ingeniero de software con más de 8 años de experiencia en aplicaciones móviles y plataformas web con React Native, TypeScript, React y Next.js.",
    ogLocale: "es_MX",
  },
};
