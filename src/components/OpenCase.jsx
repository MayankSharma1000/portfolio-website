import { FiGithub } from "react-icons/fi";
import { benchProject, earlierProject } from "../data.js";
import Folder from "./Folder.jsx";

function OpenCase() {
  return (
    <section className="scene lamp open-case" id="file-processing">
      <Folder tab={benchProject.name}>
        <h3>Many files, one total</h3>
        <dl className="typed">
          {benchProject.stages.map(([stage, items]) => (
            <div key={stage}>
              <dt>{stage}</dt>
              {items.map((item) => (
                <dd key={item}>{item}</dd>
              ))}
            </div>
          ))}
        </dl>
        <span className="stamp">Still open</span>
      </Folder>
      <div>
        <h2>Case still open</h2>
        <p>{benchProject.text} I’m working on it now.</p>
        <p>
          <b>An earlier case: {earlierProject.name}.</b> {earlierProject.text}{" "}
          <a href={earlierProject.code} target="_blank" rel="noreferrer">
            <FiGithub aria-hidden="true" /> Code
          </a>
        </p>
      </div>
    </section>
  );
}

export default OpenCase;
