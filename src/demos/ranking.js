/*
 * Tech Crunch's ranking, with its real weights, on made-up items. The app also
 * scores a project description, which this leaves out.
 * https://github.com/MayankSharma1000/TechCrunch
 */

const WEIGHTS = { primaryCategory: 5, secondaryCategory: 3, topicTag: 5, title: 4, text: 2, affinityMax: 4, liked: 8 };
/* This category is on most papers, so it says little about taste. */
const BROAD_TAG = "cs.AI";
const FEEDBACK = { liked: 1, dismissed: -0.75 };

export const TOPICS = {
  "Language models": { categories: ["cs.CL"], words: /language model|llm/i },
  "AI agents": { categories: ["cs.MA"], words: /agentic|\b(ai|llm|language|autonomous|coding) agents?\b/i },
  "Computer vision": { categories: ["cs.CV"], words: /computer vision|object detection|image recognition/i },
  Robotics: { categories: ["cs.RO"], words: /\brobots?\b|robotics?|humanoid/i },
  Cybersecurity: { categories: ["cs.CR"], words: /cybersecurity|malware|phishing|vulnerabilit/i },
};

export const ITEMS = [
  { id: 1, type: "Paper", title: "Small language models that know when to stop", text: "A small LLM learns to say it is unsure.", tags: ["cs.CL", "cs.AI"], age: 1 },
  { id: 2, type: "News", title: "Phishing emails now copy your writing style", text: "Security teams blame cheap language models.", tags: ["cybersecurity"], age: 0 },
  { id: 3, type: "Paper", title: "Coding agents that check each other's work", text: "Two LLM agents review one answer.", tags: ["cs.MA", "cs.CL"], age: 3 },
  { id: 4, type: "Paper", title: "Object detection on a five-dollar camera", text: "Real-time image recognition on tiny chips.", tags: ["cs.CV"], age: 2 },
  { id: 5, type: "News", title: "Warehouse robots learn to ask for help", text: "Computer vision flags the boxes they cannot lift.", tags: ["robotics"], age: 1 },
  { id: 6, type: "Paper", title: "Finding vulnerabilities before release", text: "A coding agent reads changes and reports risks.", tags: ["cs.CR", "cs.SE"], age: 6 },
];

const affinityOf = (feedback) => {
  const affinity = {};
  for (const item of ITEMS) {
    const weight = FEEDBACK[feedback[item.id]];
    if (weight) for (const tag of item.tags) affinity[tag] = (affinity[tag] ?? 0) + weight;
  }
  return affinity;
};

const round = (value) => Math.round(value * 10) / 10;

/** Items by score, each with the reasons behind it. Dismissed items are left out. */
export const rank = (followed, feedback) => {
  const affinity = affinityOf(feedback);

  return ITEMS.filter(({ id }) => feedback[id] !== "dismissed")
    .map((item) => {
      const reasons = [];
      const add = (label, points) => points && reasons.push({ label, points: round(points) });

      for (const name of followed) {
        const { categories, words } = TOPICS[name];
        if (categories.includes(item.tags[0])) add("main category", WEIGHTS.primaryCategory);
        else if (item.tags.some((tag) => categories.includes(tag))) add("second category", WEIGHTS.secondaryCategory);
        else if (item.tags.some((tag) => words.test(tag))) add("topic tag", WEIGHTS.topicTag);
        if (words.test(item.title)) add("title", WEIGHTS.title);
        if (words.test(item.text)) add("text", WEIGHTS.text);
      }

      if (feedback[item.id] === "liked") add("you liked it", WEIGHTS.liked);

      /* tanh stops one heavily liked tag from taking over the feed. */
      const taste = item.tags.reduce(
        (sum, tag) => sum + 3 * Math.tanh((affinity[tag] ?? 0) / 2) * (tag === BROAD_TAG ? 0.25 : 1),
        0
      );
      add("your taste", Math.max(-WEIGHTS.affinityMax, Math.min(WEIGHTS.affinityMax, taste)));
      add("fresh", Math.max(0, 0.5 - item.age * 0.025));

      return { ...item, reasons, score: round(reasons.reduce((sum, { points }) => sum + points, 0)) };
    })
    .sort((a, b) => b.score - a.score || a.age - b.age);
};
