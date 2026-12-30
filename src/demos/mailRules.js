/*
 * The decision step of Mail Support Deflector, for six of its demo emails. The
 * reading step needs its language model, so what each email asks is given here.
 * https://github.com/MayankSharma1000/Mail-Support-Deflector
 */

import { rupees } from "./rupees.js";

const PHONE_WINDOW_DAYS = 7;
const DAMAGE_REPORT_DAYS = 3;

export const DEFAULT_RULES = { limit: 5000, windowDays: 10 };

export const EMAILS = [
  {
    id: "earbuds",
    from: "Aarav Mehta",
    subject: "Returning my earbuds",
    text: "I changed my mind about these earbuds and want to return them for a refund. My order is ZK-10001.",
    asks: "return",
    read: "Return or refund",
    order: { name: "Pulse Neo earbuds", amount: 2499, deliveredDaysAgo: 4 },
  },
  {
    id: "phone",
    from: "Diya Nair",
    subject: "I want to return my phone",
    text: "I would like to return the phone from order ZK-10002 and get a refund. It is too big for me.",
    asks: "return",
    read: "Return or refund",
    order: { name: "Orbit X5 smartphone", amount: 18999, deliveredDaysAgo: 3, isPhone: true },
  },
  {
    id: "charger",
    from: "Kabir Shah",
    subject: "My charger caught fire!",
    text: "The charger from order ZK-10003 started smoking and caught fire last night. This is dangerous!",
    asks: "danger",
    read: "Warranty claim, with a safety risk",
    order: { name: "Volt 65W charger", amount: 1299, deliveredDaysAgo: 55 },
  },
  {
    id: "late-return",
    from: "Dev Malhotra",
    subject: "Return the earbuds",
    text: "I want to return the earbuds from order ZK-10013 for a refund.",
    asks: "return",
    read: "Return or refund",
    order: { name: "Pulse Neo earbuds", amount: 2499, deliveredDaysAgo: 25 },
  },
  {
    id: "lamp",
    from: "Ananya Das",
    subject: "Charged twice for one lamp",
    text: "I was charged twice for my lamp, order ZK-10008. Please refund the extra payment.",
    asks: "double-charge",
    read: "Charged twice",
    order: { name: "Glow LED desk lamp", amount: 1499, payments: 2 },
  },
  {
    id: "kettle",
    from: "Neha Verma",
    subject: "Kettle arrived broken",
    text: "The kettle arrived broken. The lid is cracked. Please send a replacement, order ZK-10010.",
    asks: "damage",
    read: "Damaged item",
    order: { name: "SwiftBoil kettle", amount: 1799, deliveredDaysAgo: 1 },
  },
];

const person = (why, reply = "A member of our team will look into this personally and reply within 24 hours.") => ({
  status: "person",
  why,
  reply,
  refund: 0,
});
const answered = (why, reply, refund = 0) => ({ status: "answered", why, reply, refund });

export const decide = ({ asks, order }, { limit, windowDays }) => {
  if (asks === "danger") {
    return person(
      "A safety risk always goes to a person",
      "Please stop using the product and keep it unplugged. A member of our team will look into this personally and reply within 24 hours."
    );
  }

  if (asks === "return") {
    const days = order.isPhone ? PHONE_WINDOW_DAYS : windowDays;
    if (order.deliveredDaysAgo > days) {
      return answered(
        `Refused: delivered ${order.deliveredDaysAgo} days ago, the window is ${days}`,
        `We cannot accept a return for your ${order.name}. The return window for this product is ${days} days from delivery. If the product is faulty, tell us what is wrong and we will check its warranty.`
      );
    }
  }
  if (asks === "damage" && order.deliveredDaysAgo > DAMAGE_REPORT_DAYS) return person("Reported too late to approve alone");
  if (order.amount > limit) return person(`${rupees(order.amount)} is above the ${rupees(limit)} limit`);

  switch (asks) {
    case "return":
      return answered(
        "Approved: in time and within the limit",
        `Your return of ${order.name} is approved. Our courier will collect it within 3 days. Your refund of ${rupees(order.amount)} will go back to your original payment method within 7 days after we collect it.`,
        order.amount
      );
    case "double-charge":
      return answered(
        "Approved: the records show two payments",
        `You are right: our records show two payments for your ${order.name}, and we are sorry. A refund of the extra ${rupees(order.amount)} is approved.`,
        order.amount
      );
    default:
      return answered(
        "Approved: a free replacement",
        `We are sorry about the problem with your delivery. A free replacement for your ${order.name} is approved and will reach you within 5 days.`
      );
  }
};
