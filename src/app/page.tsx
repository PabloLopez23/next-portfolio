import Image from "next/image";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  ExternalLink,
  GitFork,
  GraduationCap,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  certifications,
  education,
  experience,
  focusAreas,
  navItems,
  profile,
  projects,
  stack,
} from "./data";

function SectionHeading({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-heading">
      <p>{kicker}</p>
      <h2>{title}</h2>
      <span>{description}</span>
    </div>
  );
}

function ActionLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <a
      className={`action-link ${variant === "secondary" ? "action-link-secondary" : ""}`}
      href={href}
      target={href.startsWith("#") || href.startsWith("mailto:") ? undefined : "_blank"}
      rel={href.startsWith("#") || href.startsWith("mailto:") ? undefined : "noreferrer"}
    >
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <main className="min-h-dvh bg-[#18191b] text-[#f4f1ea]">
      <aside className="site-sidebar">
        <a className="brand-mark" href="#home" aria-label={`Inicio de ${profile.name}`}>
          PL
        </a>

        <span className="language-pill">
          <Code2 size={17} aria-hidden="true" />
          Datos e IA
        </span>

        <nav aria-label="Navegación principal">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <a key={item.href} href={item.href}>
                <Icon size={19} aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <p className="sidebar-footer">© 2026 {profile.name}</p>
      </aside>

      <div className="social-rail" aria-label="Redes y contacto">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Perfil de GitHub">
          <GitFork size={20} />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Perfil de LinkedIn">
          <BriefcaseBusiness size={20} />
        </a>
        <a href={`mailto:${profile.email}`} aria-label={`Correo de ${profile.name}`}>
          <Mail size={20} />
        </a>
      </div>

      <div className="page-shell">
        <section id="home" className="hero-section">
          <div className="hero-copy">
            <div className="status-row">
              <span>Disponible para trabajo remoto</span>
              <span className="location-chip">
                <MapPin size={15} />
                {profile.location}
              </span>
            </div>

            <h1>{profile.name}</h1>
            <p className="hero-title">{profile.title}</p>
            <p className="hero-subtitle">{profile.subtitle}</p>
            <p className="hero-summary">{profile.summary}</p>

            <div className="hero-actions">
              <ActionLink href={profile.resume}>
                <Download size={18} />
                Ver CV
              </ActionLink>
              <ActionLink href="#contact" variant="secondary">
                <Send size={18} />
                Contacto
              </ActionLink>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-wrap">
              <Image
                src="/profile.avif"
                alt={`Retrato de ${profile.name}`}
                width={420}
                height={420}
                priority
              />
            </div>

            <div className="stack-grid" aria-label="Stack técnico principal">
              {stack.map((tech) => {
                const Icon = tech.icon;

                return (
                  <div className="stack-item" key={tech.name}>
                    <Icon size={24} aria-hidden="true" />
                    <strong>{tech.label}</strong>
                    <span>{tech.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="intro-band" aria-label="Objetivo profesional">
          <ShieldCheck size={28} aria-hidden="true" />
          <p>{profile.direction}</p>
        </section>

        <section id="experience" className="content-section">
          <SectionHeading
            kicker="Experiencia"
            title="Experiencia profesional"
            description="Etiquetado de datos, evaluación de IA, desarrollo de software y docencia."
          />

          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-card" key={`${item.company}-${item.date}`}>
                <div className="experience-date">{item.date}</div>
                <div className="experience-body">
                  <div>
                    <p>{item.role}</p>
                    <h3>{item.title}</h3>
                    <a href={item.link} target="_blank" rel="noreferrer">
                      {item.company}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                  <p>{item.description}</p>
                  <ul>
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className="previous-experience">
            Antes de dedicarme a la tecnología trabajé en ventas y atención al cliente,
            y fui gerente regional en Telecom Personal Argentina.{" "}
            <a href={`${profile.linkedin}details/experience/`} target="_blank" rel="noreferrer">
              Ver trayectoria completa en LinkedIn
            </a>
          </p>
        </section>

        <section id="projects" className="content-section">
          <SectionHeading
            kicker="Proyectos"
            title="Soluciones web que diseñé y desarrollé"
            description="Una selección de productos propios, proyectos colaborativos y sitios responsive publicados."
          />

          <div className="project-grid">
            {projects.map((project) => {
              const ProjectIcon = project.icon;

              return (
                <article className="project-card" key={project.title}>
                  <div className="project-image">
                    <Image
                      src={project.image}
                      alt={`Vista responsive de ${project.title}`}
                      fill
                      sizes="(min-width: 1180px) 520px, (min-width: 768px) 50vw, 100vw"
                    />
                  </div>
                  <div className="project-content">
                    <div className="project-title-row">
                      <ProjectIcon size={24} aria-hidden="true" />
                      <h3>{project.title}</h3>
                    </div>
                    <p>{project.description}</p>
                    <ul className="tag-list">
                      {project.skills.map((skill) => (
                        <li key={`${project.title}-${skill}`}>{skill}</li>
                      ))}
                    </ul>
                    <div className="project-actions">
                      <a href={project.repository} target="_blank" rel="noreferrer">
                        <GitFork size={17} />
                        Repositorio
                      </a>
                      <a href={project.live} target="_blank" rel="noreferrer">
                        <ExternalLink size={17} />
                        {project.liveLabel}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="content-section">
          <SectionHeading
            kicker="Formación"
            title="Estudios y certificaciones"
            description="Formación en desarrollo de software, agentes de IA y seguridad informática."
          />

          <div className="education-focus-grid">
            <div className="education-list">
              <h3>Educación</h3>
              {education.map((item) => {
                const Icon = item.icon;

                return (
                  <a className="education-card" href={item.link} target="_blank" rel="noreferrer" key={item.title}>
                    <Icon size={23} aria-hidden="true" />
                    <div>
                      <p>{item.school} · {item.date}</p>
                      <h3>{item.title}</h3>
                    </div>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                );
              })}
              <article className="education-card">
                <GraduationCap size={23} aria-hidden="true" />
                <div>
                  <p>Universidad Tecnológica Nacional · 2002 – 2004</p>
                  <h3>Materias iniciales de Ingeniería en Sistemas de Información</h3>
                  <p>Análisis Matemático, Álgebra y Dibujo Técnico.</p>
                </div>
              </article>
              <p>Inglés · Competencia básica profesional</p>
            </div>

            <div className="education-list">
              <h3>Certificaciones destacadas</h3>
              {certifications.map((item) => (
                <a className="education-card" key={item.link} href={item.link} target="_blank" rel="noreferrer">
                  <ShieldCheck size={23} aria-hidden="true" />
                  <div>
                    <p>{item.issuer} · {item.date}</p>
                    <h3>{item.title}</h3>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              ))}
              <a className="profile-detail-link" href={`${profile.linkedin}details/certifications/`} target="_blank" rel="noreferrer">
                Ver todas las certificaciones en LinkedIn
              </a>
            </div>
            <div className="focus-panel">
              <h3>Enfoque actual</h3>
              <ul className="tag-list">
                {focusAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div>
            <p>Contacto</p>
            <h2>Hablemos de tu proyecto o vacante</h2>
            <span>
              Podés escribirme por correo o LinkedIn para conversar sobre desarrollo web,
              automatización o evaluación de modelos de IA.
            </span>
          </div>

          <div className="contact-actions">
            <ActionLink href={`mailto:${profile.email}`}>
              <Mail size={18} />
              Correo
            </ActionLink>
            <ActionLink href={profile.linkedin} variant="secondary">
              <BriefcaseBusiness size={18} />
              LinkedIn
            </ActionLink>
            <ActionLink href={profile.github} variant="secondary">
              <GitFork size={18} />
              GitHub
            </ActionLink>
          </div>
        </section>
      </div>
    </main>
  );
}
