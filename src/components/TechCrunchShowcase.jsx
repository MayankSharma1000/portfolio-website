import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiExternalLink } from "react-icons/fi";
import { techCrunch } from "../data/portfolioData";

function TechCrunchShowcase() {
  return (
    <section className="section techcrunch-showcase" id="tech-crunch">
      <motion.div
        className="tc-intro"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
      >
        <div className="tc-kicker">
          <span>02</span>
          <span>{techCrunch.type}</span>
          <span>{techCrunch.year}</span>
        </div>

        <div className="tc-heading">
          <h2>{techCrunch.title}</h2>
          <h3>{techCrunch.subtitle}</h3>
        </div>

        <div className="tc-summary">
          <p>{techCrunch.description}</p>

          <div className="tc-actions">
            <a
              href={techCrunch.live}
              target="_blank"
              rel="noreferrer"
              className="btn primary"
            >
              <FiExternalLink />
              Live Application
              <FiArrowUpRight />
            </a>

            <a
              href={techCrunch.github}
              target="_blank"
              rel="noreferrer"
              className="btn primary"
            >
              <FiGithub />
              View Repository
              <FiArrowUpRight />
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="tc-system"
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="tc-system-header">
          <div>
            <span className="tc-live-dot" />
            SYSTEM OVERVIEW
          </div>
          <span>RESEARCH INTELLIGENCE PIPELINE</span>
        </div>

        <div className="tc-flow">
          {techCrunch.flow.map((item, index) => (
            <motion.article
              key={item.number}
              className="tc-flow-step"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <span className="tc-step-number">{item.number}</span>
              <div>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
              {index < techCrunch.flow.length - 1 && (
                <span className="tc-flow-arrow">→</span>
              )}
            </motion.article>
          ))}
        </div>

        <div className="tc-output">
          <span>OUTPUT</span>
          <div>
            <strong>Personalized Intelligence Feed</strong>
            <p>Relevant research, connected topics and AI-assisted summaries.</p>
          </div>
        </div>
      </motion.div>

      <div className="tc-capabilities">
        <div className="tc-section-label">
          <span>ENGINEERING</span>
          <span>WHAT POWERS THE SYSTEM</span>
        </div>

        <div className="tc-engineering">
          {techCrunch.engineering.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <span>{item.number}</span>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>

      <div className="tc-tech">
        {techCrunch.tech.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}

export default TechCrunchShowcase;
