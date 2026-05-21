import type { ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";

import styles from "./index.module.css";

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx("hero", styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className={styles.title}>
          {siteConfig.title}
        </Heading>
        <p className={styles.subtitle}>{siteConfig.tagline}</p>
        <p className={styles.description}>
          Welcome to my documentation hub for my open-source projects. Here, you
          will find guides, examples and full references.
        </p>
      </div>
    </header>
  );
}

function ProjectCard({ title, description, link, icon }) {
  return (
    <div className={styles.projectCard}>
      <div className={styles.projectIcon}>{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <Link className={styles.projectLink} to={link}>
        See documentation →
      </Link>
    </div>
  );
}

function ContactSection() {
  return (
    <section className={styles.contactSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Get in touch
        </Heading>
        <div className={styles.contactLinks}>
          <a
            href="https://github.com/raulcabralc"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactCard}
          >
            <svg
              className={styles.contactIcon}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span>GitHub</span>
          </a>
          <a
            href="https://raulc.dev"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactCard}
          >
            <svg
              className={styles.contactIcon}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
            </svg>
            <span>Portfolio</span>
          </a>
          <a
            href="https://linkedin.com/in/raul-cabral-caxeta"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactCard}
          >
            <svg
              className={styles.contactIcon}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Home"
      description="Central de documentação dos projetos de Raul Cabral"
    >
      <HomepageHeader />
      <main className={styles.main}>
        <section className={styles.projectsSection}>
          <div className="container">
            <Heading as="h2" className={styles.sectionTitle}>
              Documented Projects
            </Heading>
            <div className={styles.projectsGrid}>
              <ProjectCard
                title="Rebound TS"
                description="TypeScript decorator to better error handling and resilience patterns"
                link="/docs/rebound/"
                icon={
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
                  </svg>
                }
              />

              <ProjectCard
                title="Financial Calc BR"
                description="Financial calculations engine for brazilian economy"
                link="/docs/financial/"
                icon={
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
                  </svg>
                }
              />

              <ProjectCard
                title="PG Dashboard"
                description="Plug-and-play PostgreSQL dashboard middleware for Express apps"
                link="/docs/pg-dashboard/"
                icon={
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3C7.58 3 4 4.34 4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6c0-1.66-3.58-3-8-3Zm0 2c3.87 0 6 .99 6 1s-2.13 1-6 1-6-.99-6-1 2.13-1 6-1Zm6 13c-.28.34-2.39 1-6 1s-5.72-.66-6-1v-2.29C7.45 16.5 9.65 17 12 17s4.55-.5 6-1.29V18Zm0-5c-.28.34-2.39 1-6 1s-5.72-.66-6-1v-2.29C7.45 11.5 9.65 12 12 12s4.55-.5 6-1.29V13Zm-6-3c-3.61 0-5.72-.66-6-1V8.71C7.45 9.5 9.65 10 12 10s4.55-.5 6-1.29V9c-.28.34-2.39 1-6 1Z" />
                  </svg>
                }
              />
            </div>
          </div>
        </section>
        <ContactSection />
      </main>
    </Layout>
  );
}
