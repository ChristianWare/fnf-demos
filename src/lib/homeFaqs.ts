// The five questions riders ask most, for the home page FAQ (and other
// pages' defaults). Numbers come from the booking rules and wording from
// the market. Safe in client components.

import {
  AIRPORT_FREE_WAIT_MINUTES,
  BOOKING_LEAD_HOURS,
  CANCELLATION_FREE_HOURS,
} from "@/lib/booking/rules";
import type { Market } from "@/markets";

export type FaqQuestion = {
  id: number | string;
  question: string;
  answer: string;
};

export const homeFaqsFor = (market: Market): FaqQuestion[] => [
  {
    id: "book-ahead",
    question: "How far ahead should I book?",
    answer: `Book at least ${BOOKING_LEAD_HOURS} hours ahead online. For ${market.copy.bookEarlyFor}, book as early as you can; cars run out first on the biggest weekends.`,
  },
  {
    id: "delays",
    question: "What happens if my flight is delayed?",
    answer: `We track your flight and adjust your pickup time automatically. You get ${AIRPORT_FREE_WAIT_MINUTES} minutes of free wait after landing.`,
  },
  {
    id: "meet",
    question: "Where do I meet my chauffeur at the airport?",
    answer:
      "Inside baggage claim, holding a sign with your name. They'll help with your bags and walk you to the car.",
  },
  {
    id: "price",
    question: "Is the price really the price?",
    answer:
      "Yes. The booking tool shows your total before you pay. There's no surge pricing. Gratuity is your choice.",
  },
  {
    id: "cancel",
    question: "Can I cancel?",
    answer: `Yes. Cancel up to ${CANCELLATION_FREE_HOURS} hours before pickup for a full refund.`,
  },
];
