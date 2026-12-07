import {
  Braces,
  Cloud,
  Code2,
  Database,
  FileJson,
  Film,
  GraduationCap,
  HardDrive,
  Network,
  Radar,
  Search,
  ShieldCheck,
  Terminal,
  Wifi,
} from "lucide-react";

export const profile = {
  name: "Pablo López",
  title: "Data Labeling Specialist en Outlier",
  subtitle: "Full Stack AI Engineer",
  location: "Corrientes, Argentina",
  email: "pabloexelopezh@gmail.com",
  github: "https://github.com/PabloLopez23",
  linkedin: "https://www.linkedin.com/in/pablo-l%C3%B3pez-39226a275/",
  resume: "/cv.pdf",
  summary:
    "Desarrollo sitios web, bots de WhatsApp e Instagram y automatizaciones para comercios y pymes. En Workada evalué imágenes y videos generados por IA y documenté los errores con ejemplos concretos.",
  direction:
    "Busco oportunidades remotas en desarrollo full stack, automatización con IA, etiquetado de datos y evaluación de modelos.",
};

export const navItems = [
  { label: "Inicio", href: "#home", icon: Radar },
  { label: "Experiencia", href: "#experience", icon: HardDrive },
  { label: "Proyectos", href: "#projects", icon: Braces },
  { label: "Contacto", href: "#contact", icon: Wifi },
];

export const stack = [
  { name: "JavaScript", label: "JS", icon: FileJson },
  { name: "TypeScript", label: "TS", icon: Code2 },
  { name: "React.js", label: "Re", icon: Braces },
  { name: "Next.js", label: "Nx", icon: Terminal },
  { name: "Node.js", label: "Nd", icon: Database },
  { name: "APIs REST", label: "API", icon: Network },
  { name: "n8n", label: "n8n", icon: HardDrive },
  { name: "Integración IA", label: "IA", icon: Cloud },
  { name: "AWS", label: "AWS", icon: Cloud },
  { name: "Docker", label: "Dk", icon: HardDrive },
];

export const focusAreas = [
  "Etiquetado de datos",
  "Evaluación de modelos",
  "Comparación por pares",
  "Ingeniería de prompts",
  "Agentes de IA",
  "Automatización de flujos",
  "Desarrollo full stack",
  "Integración de APIs",
];

export const experience = [
  {
    role: "Data Labeling Specialist",
    company: "Outlier",
    date: "Mar 2026 – actualidad",
    title: "Etiquetado de datos",
    link: "https://www.linkedin.com/company/92583550/",
    description: "Trabajo a jornada completa y en remoto desde Corrientes para un puesto vinculado a Filipinas.",
    highlights: ["Etiquetado de datos", "Trabajo remoto"],
  },
  {
    role: "Data Labeling Specialist",
    company: "Workada",
    date: "Feb 2025 – jul 2026",
    title: "Evaluación de imágenes y videos generados por IA",
    link: "https://www.linkedin.com/company/118304214/",
    description: "Comparé imágenes y videos de avatares por pares. Evalué si seguían las instrucciones y si los personajes y sus movimientos eran coherentes. Justifiqué cada puntuación con observaciones concretas, incluso en casos ambiguos.",
    highlights: ["Anotación de datos", "Rúbricas de evaluación", "Comparación por pares"],
  },
  {
    role: "Full Stack AI Engineer",
    company: "Tito Agencia de IA",
    date: "Jun 2025 – dic 2025",
    title: "Sitios, bots y automatización para pymes",
    link: "https://titoagenciaia.netlify.app/",
    description: "Relevé necesidades de comercios y pymes, desarrollé sitios y bots para WhatsApp e Instagram y acompañé su puesta en marcha. Capacité a profesionales en diseño de prompts, gestión del contexto, agentes de IA y automatización.",
    highlights: ["Desarrollo web", "Automatización", "Agentes de IA"],
  },
  {
    role: "Backend Developer",
    company: "Zelcar Games LLC",
    date: "Ene 2025 – jun 2025",
    title: "Desarrollo y mantenimiento de funcionalidades",
    link: "https://www.linkedin.com/company/95691633/",
    description: "Implementé y mantuve funcionalidades backend con un equipo remoto en México. Investigué fallas y coordiné cambios con el equipo de producto.",
    highlights: ["Backend", "Resolución de problemas", "Trabajo remoto"],
  },
  {
    role: "Frontend Developer",
    company: "No Country",
    date: "Mar 2024 – ago 2024",
    title: "Reservas y servicios de barbería",
    link: "https://www.linkedin.com/company/76982013/",
    description: "En una simulación laboral remota desarrollé vistas de una aplicación de turnos, las conecté con las APIs del equipo backend y participé en pruebas funcionales.",
    highlights: ["React", "TypeScript", "Integración de APIs", "Git"],
  },
  {
    role: "Instructor de desarrollo web",
    company: "Kodland",
    date: "Sep 2023 – feb 2024",
    title: "Clases en línea para adolescentes",
    link: "https://www.linkedin.com/company/53458822/",
    description: "Enseñé HTML, CSS y JavaScript a estudiantes de 13 a 17 años. Los acompañé desde el prototipo en Figma hasta la publicación de sus proyectos con Git y GitHub.",
    highlights: ["Docencia", "Diseño responsive", "Figma", "GitHub"],
  },
  {
    role: "Full Stack Developer en formación",
    company: "Henry",
    date: "Mar 2023 – ago 2023",
    title: "Bootcamp de desarrollo web",
    link: "https://www.linkedin.com/school/49645929/",
    description: "Desarrollé aplicaciones en equipo durante el programa intensivo. Trabajé en componentes de interfaz, modelado de datos, integración de APIs y despliegue.",
    highlights: ["JavaScript", "React", "Node.js", "Bases de datos"],
  },
];

export const projects = [
  {
    title: "Tito Agencia de IA",
    image: "/tito-agencia-ia-responsive.avif",
    description:
      "Diseñé y publiqué el sitio de mi agencia, activo desde enero de 2026. Presenta los servicios de desarrollo web, bots de mensajería, automatización y creación de contenido con IA para comercios y pymes.",
    skills: ["Next.js", "TypeScript", "IA", "Automatización", "SEO", "Netlify"],
    repository: "https://github.com/PabloLopez23/agencia-ia",
    live: "https://titoagenciaia.netlify.app/",
    liveLabel: "Ver proyecto",
    icon: Cloud,
  },
  {
    title: "Clínica Dental",
    image: "/clinica-dental.avif",
    description:
      "Diseñé una página en Next.js que organiza los tratamientos y permite pedir turnos por WhatsApp. Optimicé las imágenes y publiqué la demo en Netlify con datos e imágenes ficticios.",
    skills: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Responsive", "Netlify"],
    repository: "https://github.com/PabloLopez23/policonsultorio-quintana",
    live: "https://web-clinica-prototipo.netlify.app/",
    liveLabel: "Ver proyecto",
    icon: ShieldCheck,
  },
  {
    title: "Estética Médica",
    image: "/estetica-medica-responsive.avif",
    description:
      "Creé la identidad visual y una página en Next.js para consultar tratamientos, conocer la experiencia de pacientes y pedir turnos. Optimicé los recursos WebP para la demo, que usa datos e imágenes ficticios.",
    skills: ["Next.js", "TypeScript", "React", "CSS", "SEO", "Responsive"],
    repository: "https://github.com/PabloLopez23/estetica-medica",
    live: "https://web-estetica-medica-prototipo.netlify.app/",
    liveLabel: "Ver proyecto",
    icon: Code2,
  },
  {
    title: "GYM",
    image: "/gym-responsive.avif",
    description:
      "Desarrollé componentes en Next.js para mostrar entrenamientos, seguimiento del progreso, planes y horarios. La demo incluye contacto por WhatsApp y usa datos, estadísticas e imágenes ficticios.",
    skills: ["Next.js", "TypeScript", "React", "CSS", "Optimización", "Responsive"],
    repository: "https://github.com/PabloLopez23/gym-web",
    live: "https://web-gym-prototipo.netlify.app/",
    liveLabel: "Ver proyecto",
    icon: HardDrive,
  },
  {
    title: "Best Movie Trailers",
    image: "/best-movie-trailers-responsive.avif",
    description:
      "Integré la API de The Movie Database en una aplicación Next.js para explorar estrenos, películas populares y sus tráileres. Gestioné el estado de la interfaz para mostrar los resultados de cada consulta.",
    skills: ["Next.js", "TypeScript", "React", "Axios", "TMDB API"],
    repository: "https://github.com/PabloLopez23/Best-Movie-Trailers",
    live: "https://pablolopezmovies.vercel.app/",
    liveLabel: "Ver proyecto",
    icon: Film,
  },
  {
    title: "App de barbería",
    image: "/app-barberia-responsive.avif",
    description:
      "En la simulación de No Country desarrollé las vistas para consultar servicios y perfiles de barberos y reservar turnos. Integré los datos del backend con la interfaz.",
    skills: ["React", "TypeScript", "Node.js", "Redux", "Tailwind CSS", "APIs"],
    repository: "https://github.com/PabloLopez23/barbershop",
    live: "https://youtu.be/Hx8DrkWHM2k?si=fHqUbEp9GpfWCVsW",
    liveLabel: "Ver presentación",
    icon: Braces,
  },
  {
    title: "Searcher GitHub",
    image: "/searcher-github-responsive.avif",
    description:
      "Desarrollé un buscador de perfiles en React. Usé la API de GitHub para gestionar los estados de búsqueda y mostrar repositorios, seguidores y actividad pública.",
    skills: ["React", "TypeScript", "CSS", "Axios", "GitHub API", "Responsive"],
    repository: "https://github.com/PabloLopez23/Searcher_GitHub",
    live: "https://searcher-git-hub.vercel.app/",
    liveLabel: "Ver proyecto",
    icon: Search,
  },
];

export const education = [
  {
    title: "Desarrollo Full Stack",
    school: "Platzi",
    date: "Sep 2022 – sep 2023",
    link: "https://platzi.com/p/pabloexelh22/ruta/100-javascript-full-stack/diploma/detalle/",
    icon: GraduationCap,
  },
  {
    title: "Formación en Ciberseguridad",
    school: "Platzi",
    date: "Sep 2022 – sep 2023",
    link: "https://platzi.com/p/pabloexelh22/ruta/38-seguridad-informatica-old/diploma/detalle/",
    icon: ShieldCheck,
  },
  {
    title: "Inglés",
    school: "Platzi",
    date: "2023",
    link: "https://platzi.com/p/pabloexelh22/ruta/12050-beginner-core2/diploma/detalle/",
    icon: Wifi,
  },
];

export const certifications = [
  {
    title: "Seguridad ofensiva: Bash para pentesting",
    issuer: "LinkedIn Learning",
    date: "Dic 2026",
    link: "https://www.linkedin.com/learning/certificates/e8522bba34b0e1450619ad61be333964a14be8f41cfb64aad782a07d8b1452d8/",
  },
  {
    title: "Skills para agentes de IA: Qué son, cómo usarlos y cómo crear skills",
    issuer: "LinkedIn Learning",
    date: "Nov 2026",
    link: "https://www.linkedin.com/learning/certificates/6747b9f106121320d5372e3b224a43070d18ac20725e9270840d514acfa8763f/",
  },
  {
    title: "Claude Academy: Claude Code 101",
    issuer: "Anthropic",
    date: "Nov 2026",
    link: "https://academy.claude.com/verify/4396ff57e233036cfeebe1b23390e0ad",
  },
];
