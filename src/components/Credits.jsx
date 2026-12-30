import { useState } from "react";
import { background, profile } from "../data.js";

function Credits() {
  const [copied, setCopied] = useState("");

  const copy = () =>
    navigator.clipboard.writeText(profile.email).then(
      () => setCopied("Copied"),
      () => setCopied("Could not copy. Please select the address instead.")
    );

  return (
    <footer className="scene lamp credits" id="contact">
      <dl id="about">
        <div>
          <dt className="typed">Designed, built and tested by</dt>
          <dd>Mayank Sharma</dd>
        </div>
        {background.map(([title, items]) => (
          <div key={title}>
            <dt className="typed">{title}</dt>
            {items.map((item) => (
              <dd key={item}>{item}</dd>
            ))}
          </div>
        ))}
        <div>
          <dt className="typed">Looking for</dt>
          <dd>A full-stack, backend, frontend or software developer role</dd>
          <dd>Remote, hybrid or on-site, from Ludhiana, Punjab</dd>
        </div>
      </dl>

      <h2>Got a case for me?</h2>
      <a className="email" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <p className="links">
        <button type="button" className="button" onClick={copy}>
          Copy email
        </button>
        <span role="status">{copied}</span>
      </p>
      <nav aria-label="Profiles">
        <a href={profile.resume} target="_blank" rel="noreferrer">Résumé</a>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={profile.codeforces} target="_blank" rel="noreferrer">Codeforces</a>
        <a href="#home">Back to top</a>
      </nav>
    </footer>
  );
}

export default Credits;
