// To add a project: append one object below. The list page and detail page are generated automatically.
export type Project = {
  slug: string; title: string; status: "Planned" | "In progress" | "Shipped"; featured: boolean;
  summary: string; problem: string; approach: string; stack: string[]; repo?: string; demo?: string;
  highlights?: string[]; interactive?: "ledger";
};
export const projects: Project[] = [
  { slug: "payment-ledger-api", title: "Payment ledger API", status: "In progress", featured: true,
    summary: "Double-entry ledger and payment API built for correctness under retries and failures. Try the rules live in your browser.",
    problem: "Payment systems must never lose, duplicate or misstate money, even when clients retry and services fail.",
    approach: "Double-entry postings, mandatory idempotency keys backed by a unique constraint, row locking in id order, and a reconciliation endpoint. Webhooks use a transactional outbox with signed payloads and exponential-backoff retries. Next: k6 load results.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Docker", "GitHub Actions"],
    repo: "https://github.com/RollandSteven/payment-ledger-api",
    interactive: "ledger",
    highlights: [
      "Every transfer writes two signed entries that sum to zero. Money is stored as integer minor units, never floats.",
      "The Idempotency-Key header is required. Same key and same request returns the original result; same key with a different request is rejected with 422. A unique database constraint covers concurrent races.",
      "Balances are derived from entries and never stored, so they cannot drift. Accounts are row-locked in id order to avoid deadlocks.",
      "A reconciliation endpoint verifies that every transfer and the whole ledger sum to zero.",
      "Webhooks use a transactional outbox: events are written in the same transaction as the transfer, signed with HMAC-SHA256, and retried with exponential backoff. Delivery is at-least-once, and every attempt carries the same event id so receivers can dedupe.",
      "Automated tests run on every push in GitHub Actions.",
    ] },
  { slug: "treasury-position-system", title: "Treasury position system", status: "Planned", featured: true,
    summary: "Simulated FX and money-market position, mark-to-market and limit monitoring.",
    problem: "Dealers need current positions, P&L and limit usage across trades.",
    approach: "Built on synthetic data only. Trade capture, position aggregation, MTM from a simulated price feed, and limit alerts with an audit trail.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "React"] },
  { slug: "api-reliability-lab", title: "API reliability lab", status: "Planned", featured: false,
    summary: "Small experiments on rate limiting, caching and retries, each with measured results.",
    problem: "Many APIs look fine until traffic or failures arrive.",
    approach: "One short experiment at a time, with a benchmark before and after and an honest write-up.",
    stack: ["Java", "k6", "Docker"] },
];
