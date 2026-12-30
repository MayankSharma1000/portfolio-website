import { profile, projects } from "../data.js";
import Folder from "./Folder.jsx";

function Opening() {
  return (
    <section className="scene lamp opening" id="home">
      <h1>Real problems, solved</h1>
      <div className="opening-text">
        <p>
          I’m Mayank Sharma, a software engineer in full-stack and applied AI. Here are three everyday
          problems, and the apps I built to fix them.
        </p>
        <p className="links">
          <a className="button" href={profile.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
          <a href="#contact">Open to work: get in touch</a>
        </p>
      </div>

      <div className="folders" id="work">
        {projects.map(({ id, name, line, story, screens }, index) => (
          <a key={id} href={`#${id}`} className={id}>
            <Folder tab={name}>
              <h2>{story.title}</h2>
              <p className="typed">
                Case {index + 1}. {line}
              </p>
              <img src={screens[0][1]} alt="" width="1600" height="911" />
              <span className="stamp solved">Solved</span>
            </Folder>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Opening;
