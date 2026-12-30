import { useEffect, useState } from "react";
import Case from "./components/Case.jsx";
import CommandMenu from "./components/CommandMenu.jsx";
import Credits from "./components/Credits.jsx";
import Header from "./components/Header.jsx";
import OpenCase from "./components/OpenCase.jsx";
import Opening from "./components/Opening.jsx";
import Skills from "./components/Skills.jsx";
import { projects } from "./data.js";

/* What the end of each case leads to: the next case, or the one still open. */
const nextAfter = (index) => {
  const next = projects[index + 1];
  return next
    ? { href: `#${next.id}`, title: `Case ${index + 2}: ${next.name}` }
    : { href: "#file-processing", title: "The case still open" };
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setMenuOpen(true);
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  /* A scene plays its entrance once, when it first scrolls into view. */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.classList.add("seen");
          observer.unobserve(target);
        }),
      { rootMargin: "0px 0px -20% 0px" }
    );
    document.querySelectorAll(".scene").forEach((scene) => observer.observe(scene));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header onFind={() => setMenuOpen(true)} />
      <main>
        <Opening />
        {projects.map((project, index) => (
          <Case key={project.id} number={index + 1} next={nextAfter(index)} {...project} />
        ))}
        <OpenCase />
        <Skills />
      </main>
      <Credits />
      {menuOpen && <CommandMenu onClose={() => setMenuOpen(false)} />}
    </>
  );
}

export default App;
