// To add a project: append one object below. The list page and detail page are generated automatically.
export type Project = {
  slug: string; title: string; status: "Planned" | "In progress" | "Shipped"; featured: boolean;
  summary: string; problem: string; approach: string; stack: string[]; repo?: string; demo?: string;
  highlights?: string[]; interactive?: "ledger"; results?: { title: string; items: string[]; caveat: string; link?: string };
};
export const projects: Project[] = [
  { slug: "payment-ledger-api", title: "Payment ledger API", status: "In progress", featured: true,
    summary: "Double-entry ledger and payment API built for correctness under retries and failures. Try the rules live in your browser.",
    problem: "Payment systems must never lose, duplicate or misstate money, even when clients retry and services fail.",
    approach: "Double-entry postings, mandatory idempotency keys backed by a unique constraint, row locking in id order, and a reconciliation endpoint. Webhooks use a transactional outbox with signed payloads and exponential-backoff retries. Load-tested with k6, including a hot-account bottleneck analysis.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Docker", "GitHub Actions"],
    repo: "https://github.com/RollandSteven/payment-ledger-api",
    interactive: "ledger",
    results: {
      title: "Measured results (k6 load test)",
      items: [
        "Spread across 20 source accounts at 500 requests/s: p95 transfer latency 2.1 ms, no dropped iterations.",
        "The same 500/s load from a single source account: p95 124 ms, 6.8% of iterations dropped. The same laptop handled the spread load easily, so the limit is most likely the row lock that serializes transfers from one account, not CPU.",
        "In every run: 0% failed requests, every replay returned the original transfer, and the ledger reconciled to zero afterwards.",
        "The first run after a cold start was slower (up to 598 ms p95) than an identical run right after (18 ms), consistent with JVM warm-up.",
      ],
      caveat: "Intel Core i3-8130U laptop (2 cores, 8 GB), H2 in memory, load generator and server on the same machine, each configuration run once. Not representative of Postgres or production hardware.",
      link: "https://github.com/RollandSteven/payment-ledger-api#load-test-k6",
    },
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
