import { Section } from "./components/Section";
import { resume } from "./data/resume";

export default function HomePage() {
  return (
    <main>
      <div className="page-container">
        <div className="page-content">
          <header className="hero">
            <div className="hero__header">
              <div>
                <div className="pill-row" aria-label="Availability and focus areas">
                  <span className="pill">Available for internships & full-time roles</span>
                  <span className="pill">Full-stack & AI-driven products</span>
                </div>
                <h1 className="hero__name">{resume.name}</h1>
                <p className="hero__role">{resume.headline}</p>
              </div>
              <address className="hero__contact" aria-label="Contact information">
                <span>{resume.contact.location}</span>
                <a href={`tel:${resume.contact.phone.replace(/\s+/g, "")}`}>{resume.contact.phone}</a>
                <a href={`mailto:${resume.contact.email}`}>{resume.contact.email}</a>
              </address>
            </div>
            <p className="summary">{resume.summary}</p>
          </header>

          <Section id="skills" title="Skills">
            <div className="skills-grid">
              {resume.skills.map((group) => (
                <div key={group.title} className="skills-group">
                  <span className="skills-group__title">{group.title}</span>
                  <div className="skills-group__items" role="list">
                    {group.items.map((item) => (
                      <span key={item} className="skills-group__item" role="listitem">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="projects" title="Projects">
            <div className="projects-grid">
              {resume.projects.map((project) => (
                <article key={project.name} className="card">
                  <div className="card__header">
                    <div>
                      <h3 className="card__title">{project.name}</h3>
                      <p className="card__meta">{project.timeline}</p>
                    </div>
                    <div className="pill-row">
                      {project.tech.map((tech) => (
                        <span key={tech} className="pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="card__body">
                    <p className="card__subtitle">{project.description}</p>
                    <ul className="list" role="list">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="list__item" role="listitem">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    <div className="project-links">
                      {project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="project-link"
                        >
                          Visit project
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Section>

          <Section id="education" title="Education">
            <div className="education-grid">
              {resume.education.map((item) => (
                <article key={item.program} className="card">
                  <div className="education-card">
                    <div className="education-card__header">
                      <h3 className="card__title">{item.program}</h3>
                      <span className="badge">{item.cgpa}</span>
                    </div>
                    <p className="card__subtitle">{item.institution}</p>
                    <p className="card__meta">{item.location}</p>
                    <p className="card__meta">{item.timeline}</p>
                  </div>
                </article>
              ))}
            </div>
          </Section>

          <Section id="certifications" title="Certifications">
            <div className="card-grid">
              {resume.certifications.map((cert) => (
                <article key={cert.name} className="card">
                  <div className="card__header">
                    <h3 className="card__title">{cert.name}</h3>
                    <span className="card__meta">{cert.issuer}</span>
                  </div>
                </article>
              ))}
            </div>
          </Section>

          <div className="cta-banner">
            <div>
              <h2 className="cta-banner__title">Let&apos;s build something impactful</h2>
              <p className="cta-banner__description">
                I love collaborating on resilient, user-focused platforms that leverage AI and thoughtful engineering. Reach out
                to explore opportunities or discuss upcoming challenges.
              </p>
            </div>
            <div className="cta-banner__actions">
              <a href={`mailto:${resume.contact.email}`} className="cta-button">
                Email Avdhut
              </a>
              <a
                href={`tel:${resume.contact.phone.replace(/\s+/g, "")}`}
                className="cta-button cta-button--ghost"
              >
                Schedule a call
              </a>
            </div>
          </div>

          <footer className="footer">
            © {new Date().getFullYear()} {resume.name}. Built with Next.js and crafted for opportunities that matter.
          </footer>
        </div>
      </div>
    </main>
  );
}
