import { translator } from "@/content/translator";
import { pageLocale, type LocalePageProps } from "@/lib/page-locale";
import { languageAlternates } from "@/lib/locale";
import Image from "next/image";
import Link from "next/link";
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
import { featuredProjectsFor } from "@/content/projects";
import { contactReady, privacyUrl, projectWhatsAppHref } from "@/lib/contact";
export async function generateMetadata({ params }: LocalePageProps) {
  const locale = await pageLocale(params);
  return {
    alternates: { canonical: `/${locale}`, languages: languageAlternates },
  };
}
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
function Headline({ title }: { title: string }) {
  const lastSpace = title.lastIndexOf(" ");
  return (
    <>
      {title.slice(0, lastSpace + 1)}
      <span className="accent">{title.slice(lastSpace + 1)}</span>
    </>
  );
}
export default async function Home({ params }: LocalePageProps) {
  const locale = await pageLocale(params);
  const t = translator(locale);
  const steps = processSteps.map((step) => ({
    phase: t(step.phase),
    title: t(step.title),
    description: t(step.description),
  }));
  const whatsappHref = projectWhatsAppHref(
    t("Hola, he visto la web de Solvex y quiero hablar sobre un proyecto."),
  );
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
              {t(copy.hero.eyebrow)}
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
                <span className={i === 2 ? "accent" : ""} key={t(line)}>
                  {t(line)}
                </span>
              ))}
            </h1>
            <p className="hero-description">{t(copy.hero.description)}</p>
            <div className="hero-actions">
              <a className="button" href="#contacto">
                {t(copy.hero.primary)}
                <ArrowUpRight size={18} />
              </a>
              <a className="text-link" href="#proyectos">
                {t(copy.hero.secondary)}
                <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <HeroScene />
          <div className="hero-baseline">
            <span>{t(copy.hero.footnote)}</span>
            <a href="#proyectos">
              <span>{t("SCROLL TO EXPLORE")}</span>
              <ArrowDown size={16} />
            </a>
            <span className="hero-est">{t("TECHNOLOGY WITH PURPOSE.")}</span>
          </div>
        </section>
        <section
          className={`work section container ${projectStyles.homeWork}`}
          id="proyectos"
          aria-labelledby="work-title"
        >
          <div className="section-topline">
            <SectionLabel
              label={t(copy.work.label)}
              extra={t("NUESTROS PROYECTOS")}
            />
          </div>
          <div className="section-heading">
            <h2 id="work-title">
              <Headline title={t(copy.work.title)} />
            </h2>
            <p>
              {t(
                "Proyectos reales, pensados para necesidades reales. Entra y descubre cómo conectamos creatividad, tecnología y propósito.",
              )}
            </p>
          </div>
          <ProjectExplorer projects={featuredProjectsFor(locale)} />
          <div className={projectStyles.homeAction}>
            <Link className="button" href={`/${locale}/proyectos`}>
              {t("Ver todos los proyectos")}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
        <section
          className="services-section"
          id="servicios"
          aria-labelledby="services-title"
        >
          <div className="container section">
            <div className="section-topline">
              <SectionLabel label={t(copy.services.label)} />
              <span className="small-note">{t("PENSADO PARA TU NEGOCIO")}</span>
            </div>
            <div className="section-heading">
              <h2 id="services-title">
                <Headline title={t(copy.services.title)} />
              </h2>
              <p>{t(copy.services.description)}</p>
            </div>
            <ServicesShowcase />
            <p className="services-closing">
              {t(copy.services.closing)}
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
            <SectionLabel label={t(copy.about.label)} />
            <span className="small-note">{t("MADRID, ESPAÑA")}</span>
          </div>
          <div className="about-grid">
            <AboutMark />
            <div>
              <h2 id="about-title">
                <Headline title={t(copy.about.title)} />
              </h2>
              <p className="about-intro">{t(copy.about.intro)}</p>
              <p className="about-statement">{t(copy.about.statement)}</p>
              <p className="muted">{t(copy.about.description)}</p>
              <p className="about-partner">{t(copy.about.partner)}</p>
            </div>
          </div>
          <AboutManifesto>
            {copy.about.manifesto.map((line, i) => {
              const Icon = manifestoIcons[i];
              return (
                <span key={t(line)}>
                  <Icon className="manifesto-dot" size={23} strokeWidth={1.5} />
                  <span className="manifesto-phrase">
                    {t(line)}
                    <span className="manifesto-glow" aria-hidden="true">
                      {t(line)}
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
              <SectionLabel label={t(copy.process.label)} />
              <span className="small-note">{t("CONTIGO, EN CADA PASO")}</span>
            </div>
            <div className="section-heading">
              <h2 id="process-title">
                <Headline title={t(copy.process.title)} />
              </h2>
              <p>{t(copy.process.description)}</p>
            </div>
            <ProcessTrack>
              {steps.map((step, i) => (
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
            <p className="process-closing">{t(copy.process.closing)}</p>
          </div>
        </section>
        <section
          className="technology-section section container"
          aria-labelledby="technology-title"
        >
          <div className="tech-lead">
            <SectionLabel label={t(copy.technology.label)} />
            <h2 id="technology-title">
              <Headline title={t(copy.technology.title)} />
            </h2>
            <div className="technology-intro">
              <p>{t(copy.technology.description)}</p>
              <span className="technology-closing">
                {t(copy.technology.closing)}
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
            <SectionLabel label={t(copy.ecosystem.label)} />
            <div className="ecosystem-heading">
              <h2 id="ecosystem-title">
                <Headline title={t(copy.ecosystem.title)} />
              </h2>
              <p>{t(copy.ecosystem.description)}</p>
            </div>
            <EcosystemNetwork />
            <div className="ecosystem-closing">
              <span>{t(copy.ecosystem.closing)}</span>
              <a href="#contacto" className="text-link">
                {t("Empecemos")}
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
            <SectionLabel label={t(copy.contact.label)} />
            <h2 id="contact-title">
              <Headline title={t(copy.contact.title)} />
              <ArrowUpRight className="contact-arrow" strokeWidth={1.2} />
            </h2>
            <p>{t(copy.contact.description)}</p>
            <div className="contact-email">
              <span>{t("EL PRIMER PASO: UNA CONVERSACIÓN.")}</span>
              <a
                className="example-email"
                href="mailto:support.solvexlabs@gmail.com"
              >
                support.solvexlabs@gmail.com
                <ArrowUpRight size={19} />
              </a>
              <a
                className="whatsapp-contact button"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                aria-label={t("Contactar a Solvex pelo WhatsApp")}
              >
                <MessageCircle size={18} /> {t("Falar pelo WhatsApp")}
              </a>
            </div>
          </div>
          <ContactForm
            enabled={contactReady(process.env)}
            privacyUrl={privacyUrl(process.env)}
          />
          <p className="contact-closing">{t(copy.contact.closing)}</p>
        </section>
      </main>
      <Footer locale={locale} />
      <a
        className="whatsapp-float"
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label={t("Falar pelo WhatsApp")}
      >
        <MessageCircle size={26} />
        <span className="whatsapp-float-label">
          <span className="whatsapp-float-mark" aria-hidden="true">
            <Image
              src="/brand/solvex-symbol.svg"
              alt=""
              width={17}
              height={15}
              className="whatsapp-float-mark-image"
            />
          </span>
          {t("Falar pelo WhatsApp")}
        </span>
      </a>
    </>
  );
}
