import { useState } from "react";
import { FiThumbsUp, FiX } from "react-icons/fi";
import { ITEMS, rank, TOPICS } from "./ranking.js";

function RankedFeed() {
  const [followed, setFollowed] = useState(["Language models"]);
  const [feedback, setFeedback] = useState({});

  const feed = rank(followed, feedback);
  const best = Math.max(1, feed[0]?.score ?? 1);
  const changed = Object.values(feedback).some(Boolean);

  const toggleTopic = (name) =>
    setFollowed(followed.includes(name) ? followed.filter((each) => each !== name) : [...followed, name]);
  const react = (id, value) => setFeedback({ ...feedback, [id]: feedback[id] === value ? undefined : value });

  return (
    <div className="demo feed">
      <div className="feed-bar">
        <div className="chips" role="group" aria-label="Topics to follow">
          {Object.keys(TOPICS).map((name) => (
            <button key={name} type="button" aria-pressed={followed.includes(name)} onClick={() => toggleTopic(name)}>
              {name}
            </button>
          ))}
        </div>
        {changed && (
          <button type="button" className="plain" onClick={() => setFeedback({})}>
            Undo likes and hides
          </button>
        )}
      </div>

      {/* Rows keep their place in the page and only move on screen, so they can slide. */}
      <ol className="feed-list" style={{ "--rows": Math.max(1, feed.length) }}>
        {ITEMS.map(({ id, type, title }) => {
          const place = feed.findIndex((item) => item.id === id);
          if (place === -1) return null;
          const { score, reasons } = feed[place];
          const liked = feedback[id] === "liked";
          return (
            <li key={id} style={{ "--place": place }} aria-label={`Place ${place + 1}: ${title}`}>
              <span className="feed-score">
                {score.toFixed(1)}
                <i style={{ height: `${Math.max(0, score / best) * 100}%` }} />
              </span>
              <div>
                <b>{title}</b>
                <span>
                  {type}: {reasons.length ? reasons.map(({ label, points }) => `${label} ${points > 0 ? "+" : ""}${points}`).join(", ") : "no match yet"}
                </span>
              </div>
              <p>
                <button type="button" aria-pressed={liked} aria-label={`Like ${title}`} onClick={() => react(id, "liked")}>
                  <FiThumbsUp />
                </button>
                <button type="button" aria-label={`Hide ${title}`} onClick={() => react(id, "dismissed")}>
                  <FiX />
                </button>
              </p>
            </li>
          );
        })}
      </ol>
      {feed.length === 0 && <p className="empty">You hid everything. Undo to bring it back.</p>}
      <p className="note">Sample items, made up for this page.</p>
    </div>
  );
}

export default RankedFeed;
