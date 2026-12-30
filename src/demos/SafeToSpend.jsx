import { useState } from "react";
import Jar from "./Jar.jsx";
import { daysLeftInMonth, localToday, readQuickAdd, shortDate } from "./quickAdd.js";
import { rupees } from "./rupees.js";

const START = { moneyIn: 60000, spent: 21500, bills: 9000, savings: 10000 };
const EXAMPLES = ["450 swiggy yesterday upi", "1.2k shoes credit card", "80 auto today", "+2000 from nani"];

function SafeToSpend() {
  const [typed, setTyped] = useState("");
  const [hint, setHint] = useState("");
  const [records, setRecords] = useState([]);
  const today = localToday();

  const add = (text) => {
    const { record, hint: problem = "Type something like 450 lunch" } = readQuickAdd(text, today);
    if (!record) return setHint(problem);
    setRecords([{ ...record, id: crypto.randomUUID() }, ...records]);
    setTyped("");
    setHint("");
  };

  /* Only this month's records change this month's jar. */
  const total = (moneyIn) =>
    records
      .filter((record) => record.moneyIn === moneyIn && record.date.slice(0, 7) === today.slice(0, 7))
      .reduce((sum, { amount }) => sum + amount, 0);

  const moneyIn = START.moneyIn + total(true);
  const spent = START.spent + total(false);
  const safe = moneyIn - spent - START.bills - START.savings;
  const perDay = Math.floor(Math.max(0, safe) / daysLeftInMonth(today));

  const full = Math.max(moneyIn, moneyIn - safe);
  const parts = [
    ["Safe to spend", Math.max(0, safe), "#ffc42e"],
    ["Savings", START.savings, "#57d0c4"],
    ["Bills to come", START.bills, "#ff5f8f"],
    ["Spent so far", spent, "#c9b3d0"],
  ];

  return (
    <div className="demo spend">
      <div className="spend-jar">
        <Jar layers={parts.map(([, amount, colour]) => [colour, amount / full])} />
        <div>
          <p>Safe to spend</p>
          <p className="spend-total" aria-live="polite">
            {safe < 0 ? "-" : ""}
            {rupees(Math.abs(safe))}
          </p>
          <p>{safe < 0 ? "More is promised than you have" : `about ${rupees(perDay)} a day this month`}</p>
          <ul className="spend-parts">
            {parts.slice(1).map(([label, amount, colour]) => (
              <li key={label}>
                <i style={{ background: colour }} />
                {label}
                <b>{rupees(amount)}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="spend-add">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            add(typed);
          }}
        >
          <label htmlFor="quick-add">Add a purchase</label>
          <div className="field">
            <input
              id="quick-add"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              placeholder="450 swiggy yesterday upi"
              autoComplete="off"
              maxLength={80}
              aria-describedby="quick-add-hint"
            />
            <button type="submit">Add</button>
          </div>
          <p id="quick-add-hint" className="hint" role="status">
            {hint}
          </p>
        </form>

        <div className="chips">
          {EXAMPLES.map((example) => (
            <button key={example} type="button" onClick={() => add(example)}>
              {example}
            </button>
          ))}
        </div>

        {records.length === 0 ? (
          <p className="empty">Pick an example, or type your own. The sample month starts with {rupees(START.moneyIn)}.</p>
        ) : (
          <ul className="records">
            {records.slice(0, 3).map(({ id, title, category, date, method, amount, moneyIn: isIn }) => (
              <li key={id}>
                <div>
                  <b>{title}</b>
                  <span>
                    {category}, {shortDate(date)}, {method}
                  </span>
                </div>
                <b>
                  {isIn ? "+" : "-"}
                  {rupees(amount)}
                </b>
                <button
                  type="button"
                  aria-label={`Undo ${title}`}
                  onClick={() => setRecords(records.filter((record) => record.id !== id))}
                >
                  Undo
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default SafeToSpend;
