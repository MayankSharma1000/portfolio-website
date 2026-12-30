import { useId, useState } from "react";

const WIDTH = 1200;
const CARD = 250;

/* Cards run left to right, then back along a second row. */
const pinsFor = (count) => {
  const top = Math.ceil(count / 2);
  const bottom = count - top;
  const across = (index, total) => CARD / 2 + (index * (WIDTH - CARD)) / (total - 1);

  return Array.from({ length: count }, (_, index) =>
    index < top
      ? { x: across(index, top), y: index % 2 ? 12 : 52 }
      : { x: across(count - 1 - index, bottom), y: index % 2 ? 330 : 306 }
  );
};

const stringThrough = (pins) =>
  pins
    .map(({ x, y }, index) => {
      if (index === 0) return `M${x} ${y}`;
      const last = pins[index - 1];
      const turns = y - last.y > 200;
      return `Q${(x + last.x) / 2 + (turns ? 270 : 0)} ${(y + last.y) / 2 + 26} ${x} ${y}`;
    })
    .join("");

/** The parts of a system pinned to a cork board. Each card holds `[title, short, detail]`. */
function Board({ name, cards }) {
  const [chosen, setChosen] = useState(0);
  const more = useId();
  const pins = pinsFor(cards.length);

  return (
    <div className="scene cork">
      <h3 className="heading">How {name} works</h3>
      <p>Follow the red string. Pick a card to read more.</p>
      <div className="board">
        <svg viewBox={`0 0 ${WIDTH} 520`} aria-hidden="true">
          <path d={stringThrough(pins)} pathLength="1" />
        </svg>
        <ol>
        {cards.map(([title, short, detail], index) => (
          <li key={title} style={{ left: `${((pins[index].x - CARD / 2) / WIDTH) * 100}%`, top: `${(pins[index].y / 520) * 100}%` }}>
            <button type="button" aria-pressed={index === chosen} aria-controls={more} onClick={() => setChosen(index)}>
              <b>{title}</b>
              <span className="typed">{short}</span>
              {/* On a phone the detail opens inside its card. */}
              {index === chosen && <span className="typed inside">{detail}</span>}
            </button>
          </li>
        ))}
        </ol>
      </div>
      <div className="paper board-more" id={more} aria-live="polite">
        <h4>{cards[chosen][0]}</h4>
        <p className="typed">{cards[chosen][2]}</p>
      </div>
    </div>
  );
}

export default Board;
