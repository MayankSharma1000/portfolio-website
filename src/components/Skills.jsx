import { useState } from "react";
import { alsoKnows, projects, skills } from "../data.js";

function Skills() {
  const [chosen, setChosen] = useState("Applied AI");
  const usedIn = (uses) => projects.filter(({ id }) => uses[id]);
  const uses = skills.find(([name]) => name === chosen)[1];

  return (
    <section className="scene lamp skills" id="skills">
      <div>
        <h2>Skills on file</h2>
        <p>Open a drawer to see the cases where I used that skill, and what I used it for.</p>
        <div className="paper" aria-live="polite">
          <h3>{chosen}</h3>
          <dl className="typed">
            {usedIn(uses).map(({ id, name }) => (
              <div key={id}>
                <dt>
                  <a href={`#${id}`}>{name}</a>
                </dt>
                <dd>{uses[id]}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p>I also work with {alsoKnows}.</p>
      </div>

      <div className="cabinet" role="group" aria-label="Skills">
        {skills.map(([name, where]) => {
          const cases = usedIn(where);
          return (
            <button key={name} type="button" aria-pressed={name === chosen} onClick={() => setChosen(name)}>
              <span className="files" aria-hidden="true">
                {cases.map(({ id }) => (
                  <i key={id} className={id} />
                ))}
              </span>
              <span className="label">
                <b>{name}</b>
                <span className="typed">{cases.length === 1 ? "1 case" : `${cases.length} cases`}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
