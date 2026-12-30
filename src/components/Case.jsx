import { FiArrowDown, FiArrowUpRight, FiGithub } from "react-icons/fi";
import MailRules from "../demos/MailRules.jsx";
import RankedFeed from "../demos/RankedFeed.jsx";
import SafeToSpend from "../demos/SafeToSpend.jsx";
import Board from "./Board.jsx";
import Folder from "./Folder.jsx";
import Screens from "./Screens.jsx";

const DEMOS = { "tech-crunch": RankedFeed, "mail-support": MailRules, smartmoney: SafeToSpend };

function Case({ id, number, next, name, line, summary, live, liveNote, code, tryIt, story, board, results, resultsNote, stack, screens }) {
  const Demo = DEMOS[id];

  return (
    <section className={`case ${id}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="scene lamp title-card">
        <div>
          <p>
            Case {number}: {name}
          </p>
          <h2 id={`${id}-title`}>{story.title}</h2>
        </div>
        <Folder tab={name}>
          <img src={screens[0][1]} alt="" width="1600" height="911" />
          <span className="stamp">{story.stamp}</span>
        </Folder>
        <p className="caption">{story.caption}</p>
      </div>

      <div className="scene lamp">
        <div className="file">
          <span className="tab">{name}</span>
          <div className="paper">
            <h3>{story.title}</h3>
            <dl className="typed">
              {story.report.map(([label, text]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            <span className="stamp solved">Solved</span>
          </div>
          <div className="paper">
            <h3>The project</h3>
            <p className="typed lead">{line}</p>
            <p>{summary}</p>
            <p className="links">
              <a className="button" href={live} target="_blank" rel="noreferrer">
                Open the live app <FiArrowUpRight aria-hidden="true" />
              </a>
              <a href={code} target="_blank" rel="noreferrer">
                <FiGithub aria-hidden="true" /> Code
              </a>
            </p>
            <p className="note">{liveNote}</p>
            <dl className="typed">
              <dt>Built with</dt>
              <dd>{stack.join(", ")}</dd>
            </dl>
          </div>
        </div>
      </div>

      <Board name={name} cards={board} />

      <div className="scene lamp">
        <h3 className="heading">Try it yourself</h3>
        <p>{tryIt}</p>
        <Demo />
      </div>

      <div className="scene lamp">
        <h3 className="heading">The proof</h3>
        <dl className="results">
          {results.map(([figure, meaning]) => (
            <div key={figure}>
              <dt>{figure}</dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
        {resultsNote && <p className="note">{resultsNote}</p>}

        <Screens id={id} screens={screens} />
      </div>

      <div className="scene closing">
        <p>
          Case {number}: {name}
        </p>
        <h3 className="heading">Case closed</h3>
        <a href={next.href}>
          <span>Next</span>
          <b>{next.title}</b>
          <FiArrowDown aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export default Case;
