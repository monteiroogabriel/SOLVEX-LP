import {
  ArrowUpRight,
  ArrowDown,
  MessageCircle,
  Plus,
  RefreshCw,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroScene } from "@/components/HeroScene";
import { AboutManifesto, AboutMark } from "@/components/AboutMark";
import { ProcessTrack } from "@/components/ProcessTrack";
import { TechnologyShowcase } from "@/components/TechnologyShowcase";
import { EcosystemNetwork } from "@/components/EcosystemNetwork";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import projectStyles from "@/components/ProjectExplorer.module.css";
import { ContactForm } from "@/components/ContactForm";
import { copy, processSteps } from "@/content/es";
import { publishedProjects } from "@/content/projects";
import { contactReady, privacyUrl } from "@/lib/contact";
export const dynamic = "force-dynamic";
const manifestoIcons = [ArrowUpRight, Plus, RefreshCw];
function SectionLabel({ label, extra }: { label: string; extra?: string }) {
  return (
    <p className="eyebrow">
      <span className="section-index marker-number">{label.slice(0, 2)}</span>
      <span>
        {label.slice(2).trim()}
        {extra && ` · ${extra}`}
      </span>
    </p>
  );
}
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
            <SectionLabel label={copy.work.label} extra="NUESTROS PROYECTOS" />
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
              <SectionLabel label={copy.services.label} />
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
            <ServicesShowcase />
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
            <SectionLabel label={copy.about.label} />
            <span className="small-note">MADRID, ESPAÑA</span>
          </div>
          <div className="about-grid">
            <AboutMark />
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
          <AboutManifesto>
            {copy.about.manifesto.map((line, i) => {
              const Icon = manifestoIcons[i];
              return (
                <span key={line}>
                  <Icon className="manifesto-dot" size={23} strokeWidth={1.5} />
                  <span className="manifesto-phrase" lang="en">
                    {line}
                    <span className="manifesto-glow" aria-hidden="true">
                      {line}
                    </span>
                  </span>
                </span>
              );
            })}
          </AboutManifesto>
        </section>
        <section
          className="process-section section"
          aria-labelledby="process-title"
        >
          <div className="container">
            <div className="section-topline">
              <SectionLabel label={copy.process.label} />
              <span className="small-note">CONTIGO, EN CADA PASO</span>
            </div>
            <div className="section-heading">
              <h2 id="process-title">
                De la idea
                <br />a la realidad<span className="accent">.</span>
              </h2>
              <p>{copy.process.description}</p>
            </div>
            <ProcessTrack>
              {processSteps.map((step, i) => (
                <article className="process-step" key={step.phase}>
                  <div className="step-top">
                    <span className="step-number">0{i + 1}</span>
                    <span>{step.phase}</span>
                    <ArrowUpRight size={18} />
                  </div>
                  <div className="step-node" aria-hidden="true">
                    <span className="step-signal" />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </ProcessTrack>
            <p className="process-closing">{copy.process.closing}</p>
          </div>
        </section>
        <section
          className="technology-section section container"
          aria-labelledby="technology-title"
        >
          <div className="tech-lead">
            <SectionLabel label={copy.technology.label} />
            <h2 id="technology-title">
              Built for
              <br />
              what&apos;s <span className="accent">next.</span>
            </h2>
            <div className="technology-intro">
              <p>{copy.technology.description}</p>
              <span className="technology-closing">
                {copy.technology.closing}
              </span>
            </div>
          </div>
          <TechnologyShowcase />
        </section>
        <section
          className="ecosystem-section section"
          aria-labelledby="ecosystem-title"
        >
          <div className="container">
            <SectionLabel label={copy.ecosystem.label} />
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
            <EcosystemNetwork />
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
            <SectionLabel label={copy.contact.label} />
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
                support.solvexlabs@gmail.com
                <ArrowUpRight size={19} />
              </span>
              <a className="whatsapp-contact button" href="https://wa.me/351910035263" target="_blank" rel="noreferrer" aria-label="Contactar a Solvex pelo WhatsApp">
                <MessageCircle size={18} /> Falar pelo WhatsApp
              </a>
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
      <a className="whatsapp-float" href="https://wa.me/351910035263" target="_blank" rel="noreferrer" aria-label="Abrir conversa no WhatsApp">
        <MessageCircle size={26} />
      </a>
    </>
  );
}
