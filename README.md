# Mayank Sharma: portfolio

A one-page portfolio told as case files. Each project starts with an everyday problem, then shows the app that fixes it, how it works and a working piece to try.

1. **Tech Crunch, "Lost in tech news":** follow topics and watch the feed reorder
2. **Mail Support Deflector, "Still waiting for a reply":** change the shop's rules and see emails decided again
3. **SmartMoney, "Where did my money go?":** type a purchase and see what is safe to spend

Press Cmd+K or Ctrl+K to find any project, skill or link.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes the production version and `npm run lint` checks the code.

## Where things are

```
src/data.js       All the words: cases, skills, education, links
src/demos/        The working pieces, with their logic in plain .js files
src/components/   The scenes of the page. Case.jsx holds the order each case is told in
src/styles.css    All the styles. Each case's colours are set once, by its id
```

To add a case, add it to `src/data.js`, a demo in `src/components/Case.jsx`, and colours in `src/styles.css`.
