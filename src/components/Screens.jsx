import { useState } from "react";

function Screens({ id, screens }) {
  const [shown, setShown] = useState(0);
  const [, image, alt] = screens[shown];

  return (
    <figure className="screens">
      {screens.length > 1 && (
        <figcaption className="chips" role="group" aria-label="Choose a screen">
          {screens.map(([label], index) => (
            <button key={label} type="button" aria-pressed={index === shown} aria-controls={`${id}-screen`} onClick={() => setShown(index)}>
              {label}
            </button>
          ))}
        </figcaption>
      )}
      <a href={image} target="_blank" rel="noreferrer" aria-label={`${alt}. Open full size`}>
        <img id={`${id}-screen`} src={image} alt={alt} width="1600" height="911" loading="lazy" />
      </a>
    </figure>
  );
}

export default Screens;
