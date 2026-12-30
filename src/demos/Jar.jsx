import { useId } from "react";

const TOP = 62;
const HEIGHT = 216;

/** A jar of money. `layers` go from the top down, each `[colour, share of the jar]`. */
function Jar({ layers }) {
  const clip = useId();
  /* Each layer starts where everything from it downwards would fill the jar. */
  const topOf = (index) => TOP + HEIGHT * (1 - layers.slice(index).reduce((sum, [, share]) => sum + share, 0));

  return (
    <svg className="jar" viewBox="0 0 220 300" aria-hidden="true">
      <clipPath id={clip}>
        <path d="M52 50h116c22 14 32 34 32 58v122c0 34-16 50-50 50H70c-34 0-50-16-50-50V108c0-24 10-44 32-58z" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect width="220" height="300" fill="#4a2752" />
        {layers.map(([colour], index) => (
          <rect
            key={colour}
            className="jar-layer"
            width="220"
            height="300"
            fill={colour}
            stroke="#2d1133"
            strokeWidth="3"
            style={{ transform: `translateY(${topOf(index)}px)` }}
          />
        ))}
      </g>
      <path
        d="M52 50h116c22 14 32 34 32 58v122c0 34-16 50-50 50H70c-34 0-50-16-50-50V108c0-24 10-44 32-58z"
        fill="none"
        stroke="#f5eaf7"
        strokeWidth="7"
      />
      <rect x="40" y="14" width="140" height="38" rx="10" fill="#f5eaf7" />
      <rect x="40" y="38" width="140" height="14" rx="7" fill="#d9c6de" />
      <rect x="38" y="96" width="11" height="128" rx="5.5" fill="#fff" opacity=".45" />
    </svg>
  );
}

export default Jar;
