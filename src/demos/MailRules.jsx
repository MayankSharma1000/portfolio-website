import { useRef, useState } from "react";
import { decide, DEFAULT_RULES, EMAILS } from "./mailRules.js";
import { rupees } from "./rupees.js";

const LABELS = { answered: "Answered", person: "Needs a person" };

function MailRules() {
  const [rules, setRules] = useState(DEFAULT_RULES);
  const [openId, setOpenId] = useState(EMAILS[0].id);
  const reader = useRef(null);

  /* On a phone the open email sits below the list, so bring it into view. */
  const openEmail = (id) => {
    setOpenId(id);
    reader.current.scrollIntoView({ block: "nearest" });
  };

  const results = EMAILS.map((email) => ({ ...email, ...decide(email, rules) }));
  const open = results.find(({ id }) => id === openId);
  const answered = results.filter(({ status }) => status === "answered").length;
  const refunds = results.reduce((sum, { refund }) => sum + refund, 0);

  const slider = (id, label, max, step, show) => (
    <label htmlFor={`rule-${id}`}>
      {label}
      <output htmlFor={`rule-${id}`}>{show(rules[id])}</output>
      <input
        id={`rule-${id}`}
        type="range"
        min="0"
        max={max}
        step={step}
        value={rules[id]}
        aria-valuetext={show(rules[id])}
        onChange={(event) => setRules({ ...rules, [id]: Number(event.target.value) })}
      />
    </label>
  );

  return (
    <div className="demo mail">
      <div className="mail-rules">
        {slider("limit", "Largest automatic approval", 20000, 500, rupees)}
        {slider("windowDays", "Return window, except phones", 30, 1, (days) => `${days} days`)}
        <p role="status">
          <b>{answered} of {results.length}</b> answered alone, <b>{rupees(refunds)}</b> refunded
        </p>
      </div>

      <div className="mail-desk">
        <ul className="mail-list">
          {results.map(({ id, from, subject, status }) => (
            <li key={id}>
              <button type="button" aria-pressed={id === openId} onClick={() => openEmail(id)}>
                <span>{from}</span>
                <b>{subject}</b>
                <em className={status}>{LABELS[status]}</em>
              </button>
            </li>
          ))}
        </ul>

        <article className="mail-open" ref={reader}>
          <h4>{open.subject}</h4>
          <p>{open.text}</p>
          <dl>
            <dt>Read</dt>
            <dd>{open.read}</dd>
            <dt>Order</dt>
            <dd>
              {open.order.name}, {rupees(open.order.amount)}
            </dd>
            <dt>Decided</dt>
            <dd>
              <b>{open.why}</b>
            </dd>
          </dl>
          <blockquote className={open.status}>{open.reply}</blockquote>
        </article>
      </div>
    </div>
  );
}

export default MailRules;
