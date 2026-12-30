/*
 * A shorter copy of SmartMoney's quick add: the same reading rules, with fewer
 * known shops. https://github.com/MayankSharma1000/SmartMoney
 */

const METHODS = {
  UPI: ["upi", "gpay", "phonepe", "paytm"],
  Cash: ["cash"],
  "Credit card": ["credit card", "credit"],
  "Debit card": ["debit card", "debit", "card"],
};

const CATEGORIES = {
  Salary: ["salary"],
  Gift: ["birthday money", "from nani", "from dadi", "from grandma"],
  Refund: ["refund", "cashback"],
  Food: [
    "swiggy", "zomato", "blinkit", "zepto", "groceries", "lunch", "dinner", "breakfast", "snacks",
    "chai", "tea", "coffee", "pizza", "burger", "biryani", "dosa", "restaurant", "cafe", "milk",
  ],
  Transport: ["uber", "ola", "rapido", "auto", "bus", "metro", "taxi", "cab", "petrol", "fuel", "parking"],
  Travel: ["flight", "hotel", "train", "irctc", "trip"],
  Bills: ["rent", "electricity", "recharge", "wifi", "internet", "phone bill", "gas", "airtel", "jio"],
  Entertainment: ["movie", "netflix", "hotstar", "spotify", "game", "concert"],
  Health: ["medicine", "doctor", "pharmacy", "gym", "dentist"],
  Education: ["book", "books", "course", "college", "fees", "udemy"],
  Shopping: ["amazon", "flipkart", "myntra", "clothes", "shoes", "shirt"],
};

const INCOME = ["Salary", "Gift", "Refund"];
const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const AMOUNT = /(?:^|\s)(\+)?\s*(?:₹|rs\.?\s*|inr\s*)?(\d[\d,]*(?:\.\d{1,2})?)(k)?(?:\s*(?:rs|rupees))?(?=\s|$)/i;

const word = (text) => new RegExp(`(?:^|\\s)${text}(?=\\s|$)`, "i");

/* Longest words first, so "credit card" wins over "card". */
const find = (text, groups) =>
  Object.entries(groups)
    .flatMap(([name, words]) => words.map((each) => ({ name, each })))
    .sort((a, b) => b.each.length - a.each.length)
    .find(({ each }) => word(each).test(text));

/* Dates are calendar days such as "2026-12-30", in the visitor's own timezone. */
export const localToday = () => {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-");
};

const addDays = (day, count) => {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
};

/** Days left in the month, counting today. */
export const daysLeftInMonth = (today) => {
  const [year, month, day] = today.split("-").map(Number);
  return new Date(Date.UTC(year, month, 0)).getUTCDate() - day + 1;
};

export const shortDate = (day) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

const readDate = (text, today) => {
  const rules = [
    [/(?:^|\s)today(?=\s|$)/i, () => today],
    [/(?:^|\s)yesterday(?=\s|$)/i, () => addDays(today, -1)],
    [/(?:^|\s)(\d{1,2}) days? ago(?=\s|$)/i, ([, days]) => addDays(today, -Number(days))],
    [
      new RegExp(`(?:^|\\s)(?:on |last )?(${WEEKDAYS.join("|")})(?=\\s|$)`, "i"),
      ([, name]) => {
        const back = (new Date(`${today}T00:00:00Z`).getUTCDay() - WEEKDAYS.indexOf(name.toLowerCase()) + 7) % 7;
        return addDays(today, -(back || 7));
      },
    ],
  ];

  for (const [pattern, toDate] of rules) {
    const match = text.match(pattern);
    if (match) return { date: toDate(match), text: text.replace(pattern, " ") };
  }
  return { date: today, text };
};

/** `{ record }` when it can be saved, `{ hint }` when something is missing. */
export const readQuickAdd = (typed, today) => {
  if (!typed.trim()) return {};

  /* Dates go first, so the 3 in "3 days ago" is not taken as the amount. */
  const dated = readDate(` ${typed.trim()} `, today);
  const found = dated.text.match(AMOUNT);
  const amount = found ? Number(found[2].replace(/,/g, "")) * (found[3] ? 1000 : 1) : 0;
  if (!amount) return { hint: "Add the amount, like 450 lunch" };
  let text = dated.text.replace(AMOUNT, " ");

  const method = find(text, METHODS);
  if (method) text = text.replace(word(method.each), " ");

  const title = text.replace(/\s+/g, " ").trim().replace(/^(?:for|on|at) /i, "");
  if (title.length < 2) return { hint: "Say what it was for, like 450 lunch" };

  const guess = find(title, CATEGORIES)?.name ?? "Other";
  const moneyIn = Boolean(found[1]) || /^from /i.test(title) || INCOME.includes(guess);

  return {
    record: {
      title: title.charAt(0).toUpperCase() + title.slice(1),
      amount,
      moneyIn,
      category: moneyIn && !INCOME.includes(guess) ? "Other income" : guess,
      date: dated.date,
      method: method?.name ?? "Cash",
    },
  };
};
