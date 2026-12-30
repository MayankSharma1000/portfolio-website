import smartHome from "./assets/screens/smartmoney-home.jpg";
import smartAsk from "./assets/screens/smartmoney-ask.jpg";
import smartTeen from "./assets/screens/smartmoney-teen.jpg";
import smartLearn from "./assets/screens/smartmoney-learn.jpg";
import mailInbox from "./assets/screens/mail-inbox.jpg";
import mailRules from "./assets/screens/mail-rules.jpg";
import techForYou from "./assets/screens/techcrunch-for-you.jpg";
import techNews from "./assets/screens/techcrunch-news.jpg";
import techResearch from "./assets/screens/techcrunch-research.jpg";

export const profile = {
  email: "ms18ms12@gmail.com",
  resume: "/resume.pdf",
  github: "https://github.com/MayankSharma1000",
  linkedin: "https://www.linkedin.com/in/mayank-sharma-563428200/",
  codeforces: "https://codeforces.com/profile/avgLearner",
};

/* Everything about a project lives here. Its demos and colours are matched by id. */
export const projects = [
  {
    id: "tech-crunch",
    name: "Tech Crunch",
    line: "AI research and tech news, in one feed that learns your taste.",
    summary:
      "It collects arXiv papers and 23 news feeds every day, groups articles about the same story, writes summaries, and ranks everything for each reader.",
    live: "https://tech-crunch.vercel.app",
    liveNote: "Needs a free account",
    code: "https://github.com/MayankSharma1000/Tech-Crunch",
    tryIt: "Follow topics, then like or hide items. The feed reorders with the app’s real weights.",
    story: {
      title: "Lost in tech news",
      caption: "Something new in tech every day, and I kept finding out late.",
      stamp: "Missed it",
      report: [
        ["The problem", "I could not keep track of what was happening in tech. New tools, new research, new launches: I would hear about them late, or not at all."],
        ["Why it kept happening", "The news was spread over too many sites. Checking them all took too long, and half of them told the same story again."],
        ["How I fixed it", "I built one place that collects it all every day, joins the repeats into one story, and puts the topics I follow at the top."],
        ["What changed", "One page now shows what is new, instead of a dozen open tabs."],
      ],
    },
    board: [
      ["Collect", "23 news feeds and arXiv, once a day", "A scheduled job runs every day on its own. Only one can run at a time, so nothing is collected twice."],
      ["Remove copies", "Same story twice? Kept once", "Articles with the same address, or the same title within a week, are kept once."],
      ["Group", "Python joins articles about one story", "TF-IDF and cosine similarity in scikit-learn compare 14 days of news each time stories are grouped."],
      ["Summarise", "A language model writes it", "News articles get a short summary. An article that is too short is left alone, so the summary never has to guess."],
      ["MongoDB", "Stories, readers and topics", "Stories, reader profiles, likes and hides are stored here, ready to be ranked for each person."],
      ["Rank", "Topics, feedback and freshness set the order", "Likes and hides teach it your taste. Their effect is capped, so one like cannot take over the feed that GET /api/items returns."],
    ],
    results: [
      ["23", "news feeds, plus research papers from arXiv"],
      ["Daily", "collection, with nothing to start by hand"],
      ["14 days", "of news compared each time stories are grouped"],
    ],
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Python", "scikit-learn", "OpenRouter", "Docker", "GitHub Actions"],
    screens: [
      ["For you", techForYou, "Tech Crunch For you page: the top five stories for today, the reader’s interests and trending topics"],
      ["Industry news", techNews, "Tech Crunch Explore page with today’s AI industry news and a short summary"],
      ["Research papers", techResearch, "Tech Crunch Explore page with the latest research papers from arXiv"],
    ],
  },
  {
    id: "mail-support",
    name: "Mail Support Deflector",
    line: "Clears a support inbox by the company’s own rules.",
    summary:
      "It reads each customer email, checks the order and the policy, and writes the reply. Anything dangerous, unclear or outside the rules goes to a person.",
    live: "https://mail-support-deflector.vercel.app",
    liveNote: "20 demo emails, no sign-up",
    code: "https://github.com/MayankSharma1000/Mail-Support-Deflector",
    tryIt: "Change the store’s rules and watch the same six emails get decided again.",
    story: {
      title: "Still waiting for a reply",
      caption: "You ask a shop one simple question. Then you wait.",
      stamp: "No reply yet",
      report: [
        ["The problem", "When I email a shop about a return or a refund, a simple question can take days to get an answer."],
        ["Why it kept happening", "The support team is typing the same replies all day. Easy questions and urgent ones wait in the same long line."],
        ["How I fixed it", "I built an app that reads each email, checks the order and the shop’s rules, and answers the easy ones. Anything risky or unclear goes to a person."],
        ["What changed", "A simple question can be answered right away, and the team has time for the problems that need a person."],
      ],
    },
    board: [
      ["Email arrives", "Signed, or turned away", "POST /api/emails checks a signature first and answers 401 without one. It accepts 20 emails a minute."],
      ["Understand", "A 34 MB AI model reads it", "The model runs on one CPU core and turns the email into numbers. Classifiers use them to find the request, the mood and any danger."],
      ["Look up", "Only the owner’s order opens", "An order opens only for its verified owner. Vector search finds the closest section of the store’s policy."],
      ["Decide", "Plain code. The AI has no vote", "The rules sit in one file. If any part of an email needs a person, a person handles all of it."],
      ["How sure?", "67% to reply, 81% to approve", "Saying yes to a refund needs more certainty than explaining a rule. Below the limit, a person answers."],
      ["Check the reply", "Every promise must match the facts", "Every number, link and promise in the reply must match the order and the policy, or a person takes over."],
    ],
    results: [
      ["24 of 24", "dangerous test emails went to a person"],
      ["88%", "of 323 test emails handled correctly from start to finish"],
      ["3 of 180", "replies sent were wrong"],
    ],
    resultsNote: "The test emails were written by an AI model, so expect lower numbers on real mail.",
    stack: ["Node.js", "Express", "ONNX Runtime", "Embeddings", "Vector search", "JavaScript", "node:test"],
    screens: [
      ["Inbox", mailInbox, "Mail Support Deflector inbox with an approved return and the steps behind it"],
      ["Rules", mailRules, "Mail Support Deflector rules page with sliders for each limit"],
    ],
  },
  {
    id: "smartmoney",
    name: "SmartMoney",
    line: "Know what you can spend, and save for what you want.",
    summary:
      "A money app for ages 12 and up, with separate versions for teens and adults. It sets aside bills and savings first, then shows what is really left.",
    live: "https://smart-money-teal.vercel.app",
    liveNote: "One-click demos, no sign-up",
    code: "https://github.com/MayankSharma1000/SmartMoney",
    tryIt: "Type a purchase the way you would say it. The jar works out what is left.",
    story: {
      title: "Where did my money go?",
      caption: "The balance looked fine. Then the bills came.",
      stamp: "All spent",
      report: [
        ["The problem", "I could see how much money I had, but not how much I could really spend. By the end of the month I was guessing."],
        ["Why it kept happening", "Rent, bills and savings were all hiding inside one balance. It looked like more than it was."],
        ["How I fixed it", "I built an app that sets bills and savings aside first, then shows one number: what is safe to spend. Adding a purchase takes one short line."],
        ["What changed", "“Can I afford this?” now has a clear answer, before the money is gone."],
      ],
    },
    board: [
      ["Read", "“450 swiggy yesterday upi”", "Plain rules turn a typed line into an amount, a shop, a date and a payment method. No AI is needed."],
      ["Check", "One set of rules, used twice", "The form and the API use the same Zod schema, so both agree on what is valid. New records go to POST /api/transactions."],
      ["Store", "Postgres, in whole paise", "Whole numbers mean no rounding errors, and the database itself refuses impossible values."],
      ["Due bills", "Each one recorded once", "Rent and other repeating bills are added on their own date, once each, with nothing to type."],
      ["Work out", "What is really left", "Money in, less spending, bills to come and savings, is what is safe to spend."],
      ["Home screen", "Ready in 50 ms or less", "GET /api/home sends what the home screen needs. That time was measured with 20,000 records on one computer."],
    ],
    results: [
      ["0 wrong", "of 251 test questions: 199 exact, 52 “I don’t know”"],
      ["50 ms", "or less for each main screen, with 20,000 records on one computer"],
      ["100", "in all four Lighthouse scores, on the live first screen"],
    ],
    stack: ["React", "Vite", "Node.js", "Express", "Postgres", "Zod", "Vitest", "GitHub Actions"],
    screens: [
      ["Home", smartHome, "SmartMoney adult home: safe to spend, a money jar, bills and alerts"],
      ["Ask", smartAsk, "SmartMoney ask box: an answer with the sum behind it"],
      ["Teen version", smartTeen, "SmartMoney teen home with a piggy bank"],
      ["Learn", smartLearn, "SmartMoney lessons page"],
    ],
  },
];

/* Each skill names where it was used, so it can be checked. */
export const skills = [
  ["React", { smartmoney: "Teen and adult apps from one codebase", "tech-crunch": "Feed, search, profile and story pages" }],
  ["Node.js and Express", { smartmoney: "API split into routes, services and queries", "mail-support": "Email API and demo site", "tech-crunch": "API, scheduled jobs and health checks" }],
  ["Postgres", { smartmoney: "Constraints, migrations and exact money totals" }],
  ["MongoDB", { "tech-crunch": "Items, profiles, stories and run history", smartmoney: "The first version, before the move to Postgres" }],
  ["Applied AI", { "mail-support": "Embeddings, classifiers and confidence limits", "tech-crunch": "Summaries through OpenRouter, with fallbacks" }],
  ["Python", { "tech-crunch": "Story grouping with TF-IDF and cosine similarity" }],
  ["Search and ranking", { "mail-support": "Vector search over policies", "tech-crunch": "Personal ranking from topics and feedback" }],
  ["Security", { smartmoney: "Hashed sessions, login limits and recovery codes", "mail-support": "Signed requests and verified senders", "tech-crunch": "Token sign-in, rate limits and secure headers" }],
  ["Testing", { smartmoney: "API, app and accuracy tests on every push", "mail-support": "Tests fail if accuracy drops", "tech-crunch": "API tests on a temporary database" }],
  ["Accessibility", { smartmoney: "Full keyboard use, and a Lighthouse score of 100" }],
  ["Docker", { smartmoney: "Dockerfile and Compose setup", "tech-crunch": "Frontend and backend with Compose" }],
  ["Deployment", { smartmoney: "Vercel and Neon, with CI", "mail-support": "Vercel, no settings needed", "tech-crunch": "Vercel, plus a daily GitHub Actions job" }],
];

export const alsoKnows = "C++, SQL, HTML, CSS, React Router, Mongoose, JWT, Git, Postman, object-oriented programming, and data structures and algorithms";

export const benchProject = {
  name: "File Processing System",
  text: "Adding up the same numbers from file after file is slow, and easy to get wrong. This backend takes a batch of CSV files and will do the adding up for you.",
  stages: [
    ["Working", ["Create and list batches", "Upload up to three files at once", "A file and a job saved in MongoDB for each upload"]],
    ["Building", ["A queue that hands jobs to a worker"]],
    ["Next", ["Row totals across files", "Retries when a job fails", "Several workers at once"]],
  ],
};

export const earlierProject = {
  name: "HireJourney",
  text: "A job application tracker with a Kanban board, follow-up reminders and Google Calendar.",
  code: "https://github.com/MayankSharma1000/Hire_Journey",
};

export const background = [
  ["Education", ["B.E. (Honors) Computer Science and Engineering, AI and Machine Learning", "Chandigarh University, 2020 to 2024"]],
  ["Experience", ["Associate Offshore Recruiter, IMS Group, Ahmedabad", "December 2025 to February 2026"]],
  ["Certifications", ["NLP with Attention Models", "NLP with Sequence Models", "NLP with Probabilistic Models", "MLOps: MLflow and Hugging Face"]],
  ["Beyond code", ["Captain of zonal and district football teams, leading 20+ players", "Qualified the AFCAT (three times) and UPSC CDS written exams", "Reached the final stage of the Services Selection Board four times"]],
];
