import { allPages } from "./content";
const UPDATED = "2026-12-23";
export const routes = () => [
  { path: "/", updated: UPDATED }, { path: "/landed-cost-calculator", updated: UPDATED }, { path: "/get-quote", updated: UPDATED }, { path: "/request-samples", updated: UPDATED },
  { path: "/faq", updated: UPDATED }, { path: "/about", updated: UPDATED }, { path: "/contact", updated: UPDATED }, { path: "/privacy", updated: UPDATED },
  ...allPages().map((p) => ({ path: p.path, updated: p.updated })),
];
