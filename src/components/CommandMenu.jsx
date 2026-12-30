import { useEffect, useRef, useState } from "react";
import { profile, projects, skills } from "../data.js";

/* `words` are extra search terms, so "postgres" finds SmartMoney. */
const ACTIONS = [
  ...projects.map(({ id, name, stack }) => ({ label: name, note: "Case", href: `#${id}`, words: stack.join(" ") })),
  ...projects.map(({ name, live }) => ({ label: `Open ${name}`, note: "Live app", href: live })),
  ...projects.map(({ name, code }) => ({ label: `${name} code`, note: "GitHub", href: code })),
  { label: "File Processing System", note: "In progress", href: "#file-processing", words: "csv queue worker mongodb" },
  { label: "Skills", note: "Section", href: "#skills", words: skills.map(([name]) => name).join(" ") },
  { label: "Education and certifications", note: "Section", href: "#about", words: "about degree university football location" },
  { label: "Résumé", note: "PDF", href: profile.resume, words: "resume cv" },
  { label: "Send an email", note: "Contact", href: `mailto:${profile.email}`, words: "contact hire" },
  { label: "GitHub", note: "Profile", href: profile.github },
  { label: "LinkedIn", note: "Profile", href: profile.linkedin },
];

function CommandMenu({ onClose }) {
  const dialog = useRef(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  const found = ACTIONS.filter(({ label, note, words = "" }) =>
    query
      .toLowerCase()
      .split(/\s+/)
      .every((part) => `${label} ${note} ${words}`.toLowerCase().includes(part))
  );

  const go = ({ href }) => {
    dialog.current.close();
    if (href.startsWith("http") || href.endsWith(".pdf")) window.open(href, "_blank", "noopener");
    else window.location.assign(href);
  };

  const onKeyDown = (event) => {
    if (!found.length) return;
    if (event.key === "ArrowDown") setActive((active + 1) % found.length);
    else if (event.key === "ArrowUp") setActive((active - 1 + found.length) % found.length);
    else if (event.key === "Enter") go(found[active]);
    else return;
    event.preventDefault();
  };

  return (
    <dialog
      ref={dialog}
      className="menu"
      aria-label="Find anything on this site"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      <div>
        <input
          role="combobox"
          aria-expanded="true"
          aria-controls="menu-list"
          aria-activedescendant={found.length ? `menu-${active}` : undefined}
          aria-label="Find a project, skill or link"
          placeholder="Find a project, skill or link"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
        />
        <ul id="menu-list" role="listbox" aria-label="Results">
          {found.map((action, index) => (
            <li
              key={action.label}
              id={`menu-${index}`}
              ref={index === active ? (item) => item?.scrollIntoView({ block: "nearest" }) : null}
              role="option"
              aria-selected={index === active}
              onPointerMove={() => setActive(index)}
              onClick={() => go(action)}
            >
              {action.label}
              <span>{action.note}</span>
            </li>
          ))}
        </ul>
        {!found.length && <p>Nothing matches. Try “Postgres” or “résumé”.</p>}
      </div>
    </dialog>
  );
}

export default CommandMenu;
