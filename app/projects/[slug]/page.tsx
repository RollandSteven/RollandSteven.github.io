import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import LedgerDemo from "@/components/LedgerDemo";

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="grid sm:grid-cols-[9rem_1fr] gap-x-6 py-4 border-b border-rule">
    <dt className="text-sm text-muted">{label}</dt><dd className="max-w-prose leading-relaxed">{children}</dd>
  </div>
);

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) notFound();
  return (
    <main className="mx-auto max-w-3xl px-5 py-10 pb-24">
      <Link href="/" className="text-sm text-muted hover:text-ink">Back to portfolio</Link>
      <h1 className="font-serif text-4xl mt-6">{p.title}</h1>
      <p className="mt-3 text-muted max-w-prose">{p.summary}</p>
      <dl className="mt-8 border-t border-ink">
        <Row label="Status">{p.status}</Row>
        <Row label="Problem">{p.problem}</Row>
        <Row label="Approach">{p.approach}</Row>
        <Row label="Stack">{p.stack.join(", ")}</Row>
        {(p.repo || p.demo) && (
          <Row label="Links">
            {p.repo && <a className="underline underline-offset-4 hover:text-teal mr-4" href={p.repo}>Source on GitHub</a>}
            {p.demo && <a className="underline underline-offset-4 hover:text-teal" href={p.demo}>Live demo</a>}
          </Row>)}
      </dl>
      {p.highlights && (
        <section className="mt-12">
          <h2 className="font-serif text-2xl border-b border-ink pb-2">What it guarantees</h2>
          <ul className="mt-4 space-y-3 list-disc pl-5 max-w-prose leading-relaxed">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        </section>)}
      {p.results && (
        <section className="mt-12">
          <h2 className="font-serif text-2xl border-b border-ink pb-2">{p.results.title}</h2>
          <ul className="mt-4 space-y-3 list-disc pl-5 max-w-prose leading-relaxed">{p.results.items.map((r) => <li key={r}>{r}</li>)}</ul>
          <p className="mt-4 text-sm text-muted max-w-prose">{p.results.caveat}</p>
          {p.results.link && <a className="mt-2 inline-block text-sm underline underline-offset-4 hover:text-teal" href={p.results.link}>Full results table and method</a>}
        </section>)}
      {p.interactive === "ledger" && <LedgerDemo />}
    </main>
  );
}
