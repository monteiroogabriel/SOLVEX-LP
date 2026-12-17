import {
  ArrowUpRight,
  ArrowDown,
  Plus,
  Layers3,
  Workflow,
  LifeBuoy,
  Gauge,
  Blocks,
  ShieldCheck,
  Sparkles,
  Globe2,
  Link2,
  RefreshCw,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroScene } from "@/components/HeroScene";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import projectStyles from "@/components/ProjectExplorer.module.css";
import { ContactForm } from "@/components/ContactForm";
import {
  copy,
  services,
  processSteps,
  principles,
  pillars,
} from "@/content/es";
import { publishedProjects } from "@/content/projects";
import { contactReady, privacyUrl } from "@/lib/contact";
export const dynamic = "force-dynamic";
const serviceIcons = [Layers3, Workflow, LifeBuoy];
const principleIcons = [Gauge, Blocks, ShieldCheck, Sparkles];
const manifestoIcons = [ArrowUpRight, Plus, RefreshCw];
const pillarIcons = [Globe2, Blocks, Link2, RefreshCw];
export default function Home() {
  return (
    <>
      <Header home />
      <main id="contenido">
        <section
          className="hero container"
          id="inicio"
          aria-labelledby="hero-title"
        >
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="location-dot" />
              {copy.hero.eyebrow}
            </p>
            <h1 id="hero-title">
              <svg
                className="hero-curve"
                viewBox="0 0 600 320"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="hero-curve-fade">
                    <stop stopColor="#daff36" stopOpacity="0" />
                    <stop offset=".35" stopColor="#daff36" stopOpacity=".42" />
                    <stop offset=".75" stopColor="#daff36" stopOpacity=".32" />
                    <stop offset="1" stopColor="#daff36" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M -40 285 C 110 275 110 125 270 150 S 460 135 640 15"
                  fill="none"
                  stroke="url(#hero-curve-fade)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              {copy.hero.lines.map((line, i) => (
                <span className={i === 2 ? "accent" : ""} key={line}>
                  {line}
                </span>
              ))}
            </h1>
            <p className="hero-description">{copy.hero.description}</p>
            <div className="hero-actions">
              <a className="button" href="#contacto">
                {copy.hero.primary}
                <ArrowUpRight size={18} />
              </a>
              <a className="text-link" href="#proyectos">
                {copy.hero.secondary}
                <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <HeroScene />
          <div className="hero-baseline">
            <span>{copy.hero.footnote}</span>
            <a href="#proyectos">
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown size={16} />
            </a>
            <span className="hero-est">TECHNOLOGY WITH PURPOSE.</span>
          </div>
        </section>
        <section
          className={`work section container ${projectStyles.homeWork}`}
          id="proyectos"
          aria-labelledby="work-title"
        >
          <div className="section-topline">
            <p className="eyebrow">{copy.work.label} · NUESTROS PROYECTOS</p>
            <span className="small-note">IDEAS → REALIDAD</span>
          </div>
          <div className="section-heading">
            <h2 id="work-title">
              Las ideas
              <br />
              toman <span className="accent">forma.</span>
            </h2>
            <p>
              Proyectos reales, pensados para necesidades reales. Entra y
              descubre cómo conectamos creatividad, tecnología y propósito.
            </p>
          </div>
          <ProjectExplorer projects={publishedProjects} />
        </section>
        <section
          className="services-section"
          id="servicios"
          aria-labelledby="services-title"
        >
          <div className="container section">
            <div className="section-topline">
              <p className="eyebrow">{copy.services.label}</p>
              <span className="small-note">PENSADO PARA TU NEGOCIO</span>
            </div>
            <div className="section-heading">
              <h2 id="services-title">
                Tecnología
                <br />
                con propósito.
              </h2>
              <p>{copy.services.description}</p>
            </div>
            <div className="services-list">
              {services.map((service, i) => {
                const Icon = serviceIcons[i];
                return (
                  <details
                    key={service.id}
                    className="service"
                    name="services"
                    open={i === 0}
                  >
                    <summary>
                      <span className="service-number">0{i + 1}</span>
                      <Icon
                        className="service-icon"
                        size={27}
                        strokeWidth={1.4}
                      />
                      <h3>{service.name}</h3>
                      <span className="service-expand">
                        <Plus size={25} />
                      </span>
                    </summary>
                    <div className="service-body">
                      <p>{service.description}</p>
                      <ul>
                        {service.specialties.map((text) => (
                          <li key={text}>{text}</li>
                        ))}
                      </ul>
                      <a
                        href={`/?servicio=${encodeURIComponent(service.inquiry)}#contacto`}
                        className="service-link"
                      >
                        Hablemos de tu proyecto
                        <ArrowUpRight size={20} />
                      </a>
                    </div>
                  </details>
                );
              })}
            </div>
            <p className="services-closing">
              {copy.services.closing}
              <ArrowUpRight size={24} />
            </p>
          </div>
        </section>
        <section
          className="about-section section container"
          id="nosotros"
          aria-labelledby="about-title"
        >
          <div className="section-topline">
            <p className="eyebrow">{copy.about.label}</p>
            <span className="small-note">MADRID, ESPAÑA</span>
          </div>
          <div className="about-grid">
            <div className="about-mark" aria-hidden="true">
              <img
                src="/brand/solvex-symbol.svg"
                alt=""
                width={572}
                height={488}
              />
              <span>INDEPENDENT BY NATURE.</span>
            </div>
            <div>
              <h2 id="about-title">
                Mucho más
                <br />
                que desarrollo<span className="accent">.</span>
              </h2>
              <p className="about-intro">{copy.about.intro}</p>
              <p className="about-statement">{copy.about.statement}</p>
              <p className="muted">{copy.about.description}</p>
              <p className="about-partner">{copy.about.partner}</p>
            </div>
          </div>
          <div className="manifesto">
            {copy.about.manifesto.map((line, i) => {
              const Icon = manifestoIcons[i];
              return (
                <span key={line}>
                  <Icon className="manifesto-dot" size={23} strokeWidth={1.5} />
                  {line}
                </span>
              );
            })}
          </div>
        </section>
        <section
          className="process-section section"
          aria-labelledby="process-title"
        >
          <div className="container">
            <div className="section-topline">
              <p className="eyebrow">{copy.process.label}</p>
              <span className="small-note">CONTIGO, EN CADA PASO</span>
            </div>
            <div className="section-heading">
              <h2 id="process-title">
                De la idea
                <br />a la realidad<span className="accent">.</span>
              </h2>
              <p>{copy.process.description}</p>
            </div>
            <div className="process-track">
              {processSteps.map((step, i) => (
                <article className="process-step" key={step.phase}>
                  <div className="step-top">
                    <span className="step-number">0{i + 1}</span>
                    <span>{step.phase}</span>
                    <ArrowUpRight size={18} />
                  </div>
                  <div className="step-node" />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
            <p className="process-closing">{copy.process.closing}</p>
          </div>
        </section>
        <section
          className="technology-section section container"
          aria-labelledby="technology-title"
        >
          <div className="tech-lead">
            <p className="eyebrow">{copy.technology.label}</p>
            <h2 id="technology-title">
              Built for
              <br />
              what&apos;s <span className="accent">next.</span>
            </h2>
            <p>{copy.technology.description}</p>
            <span className="technology-closing">
              {copy.technology.closing}
            </span>
          </div>
          <div className="principles">
            {principles.map((item, i) => {
              const Icon = principleIcons[i];
              return (
                <article key={item.title}>
                  <Icon size={28} strokeWidth={1.3} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <span className="principle-index">0{i + 1}</span>
                </article>
              );
            })}
          </div>
        </section>
        <section
          className="ecosystem-section section"
          aria-labelledby="ecosystem-title"
        >
          <div className="container">
            <p className="eyebrow">{copy.ecosystem.label}</p>
            <div className="ecosystem-heading">
              <h2 id="ecosystem-title">
                Tu negocio evoluciona.
                <br />
                <span>
                  Tu tecnología también
                  <br />
                  debería hacerlo.
                </span>
              </h2>
              <p>{copy.ecosystem.description}</p>
            </div>
            <div className="ecosystem-pillars">
              {pillars.map((pillar, i) => {
                const Icon = pillarIcons[i];
                return (
                  <article key={pillar.title}>
                    <Icon size={25} strokeWidth={1.4} />
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </article>
                );
              })}
            </div>
            <div className="ecosystem-closing">
              <span>{copy.ecosystem.closing}</span>
              <a href="#contacto" className="text-link">
                Empecemos
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>
        <section
          className="contact-section section container"
          id="contacto"
          aria-labelledby="contact-title"
        >
          <div className="contact-intro">
            <p className="eyebrow">{copy.contact.label}</p>
            <h2 id="contact-title">
              Let&apos;s build
              <br />
              something
              <br />
              <span className="accent">great.</span>
              <ArrowUpRight className="contact-arrow" strokeWidth={1.2} />
            </h2>
            <p>{copy.contact.description}</p>
            <div className="contact-email">
              <span>EL PRIMER PASO: UNA CONVERSACIÓN.</span>
              <span className="example-email">
                hola@solvex.example
                <ArrowUpRight size={19} />
              </span>
              <small>Correo de ejemplo · disponible próximamente</small>
            </div>
          </div>
          <ContactForm
            enabled={contactReady(process.env)}
            privacyUrl={privacyUrl(process.env)}
          />
          <p className="contact-closing">{copy.contact.closing}</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
