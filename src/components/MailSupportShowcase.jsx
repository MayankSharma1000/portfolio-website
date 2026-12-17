import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../data/portfolioData";

const mailSupport = projects.find(
  (project) => project.title === "Mail Support Deflector"
);

function MailSupportShowcase() {
  if (!mailSupport) return null;

  return (
    <section className="section mail-support-showcase" id="mail-support">
      <motion.div
        className="mail-support-intro"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
      >
        <div className="mail-support-kicker">
          <span>03</span>
          <span>{mailSupport.type}</span>
          <span>{mailSupport.year}</span>
        </div>

        <div className="mail-support-heading">
          <h2>{mailSupport.title}</h2>
          <h3>{mailSupport.subtitle}</h3>
        </div>

        <div className="mail-support-summary">
          <p>{mailSupport.description}</p>

          <div className="mail-support-actions">
            <a
              href={mailSupport.github}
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
        className="mail-support-preview"
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="mail-support-preview-bar">
          <div className="mail-support-dots">
            <span />
            <span />
            <span />
          </div>
          <span>MAIL SUPPORT DEFLECTOR — DASHBOARD</span>
          <span className="mail-support-live">PROJECT PREVIEW</span>
        </div>

        <div className="mail-support-image">
          <img
            src={mailSupport.image}
            alt="Mail Support Deflector application dashboard"
          />
        </div>
      </motion.div>

      <div className="mail-support-tech">
        {mailSupport.tech.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}

export default MailSupportShowcase;
