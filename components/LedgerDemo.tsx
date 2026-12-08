"use client";
import { useState } from "react";

type Entry = { transferId: string; account: string; amount: number };
type Tr = { key: string; hash: string; id: string };
const ACCOUNTS = ["world", "alice", "bob"];

export default function LedgerDemo() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [transfers, setTransfers] = useState<Tr[]>([]);
  const [log, setLog] = useState<string[]>([]);
  const [from, setFrom] = useState("world");
  const [to, setTo] = useState("alice");
  const [amount, setAmount] = useState(1000);
  const [key, setKey] = useState("k1");

  const bal = (a: string) => entries.filter((e) => e.account === a).reduce((s, e) => s + e.amount, 0);
  const say = (m: string) => setLog((l) => [m, ...l].slice(0, 8));

  function send() {
    if (amount <= 0 || from === to) return say("400 amount must be > 0 and accounts must differ");
    const hash = `${from}|${to}|${amount}`;
    const hit = transfers.find((t) => t.key === key);
    if (hit) {
      return hit.hash === hash
        ? say(`200 replay of key "${key}": original result returned, no money moved`)
        : say(`422 key "${key}" was already used with a different request`);
    }
    if (from !== "world" && bal(from) < amount) return say(`409 insufficient funds in ${from}`);
    const id = `tx${transfers.length + 1}`;
    setTransfers([...transfers, { key, hash, id }]);
    setEntries([...entries, { transferId: id, account: from, amount: -amount }, { transferId: id, account: to, amount }]);
    say(`200 ${id}: ${from} -${amount}, ${to} +${amount}`);
  }
  const reconcile = () => {
    const total = entries.reduce((s, e) => s + e.amount, 0);
    say(total === 0 ? "reconciliation OK: ledger total is 0" : `reconciliation FAILED: total ${total}`);
  };
  const reset = () => { setEntries([]); setTransfers([]); setLog([]); setKey("k1"); };

  const field = "border border-rule bg-white px-2 py-1 text-sm w-full";
  return (
    <section className="mt-12">
      <h2 className="font-serif text-2xl border-b border-ink pb-2">Try it</h2>
      <p className="mt-3 text-sm text-muted max-w-prose">
        This runs the same rules in your browser so you can test them without a server. The real implementation is the Java service in the repository.
        Click Send twice with the same key, then change the amount and send again.
      </p>
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
        <label>From<select className={field} value={from} onChange={(e) => setFrom(e.target.value)}>{ACCOUNTS.map((a) => <option key={a}>{a}</option>)}</select></label>
        <label>To<select className={field} value={to} onChange={(e) => setTo(e.target.value)}>{ACCOUNTS.map((a) => <option key={a}>{a}</option>)}</select></label>
        <label>Amount<input className={field} type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} /></label>
        <label>Idempotency-Key<input className={field} value={key} onChange={(e) => setKey(e.target.value)} /></label>
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-sm">
        <button onClick={send} className="bg-ink text-paper px-4 py-2 hover:bg-teal">Send</button>
        <button onClick={() => setKey("k" + (transfers.length + 2))} className="border border-ink px-4 py-2 hover:border-teal hover:text-teal">New key</button>
        <button onClick={reconcile} className="border border-ink px-4 py-2 hover:border-teal hover:text-teal">Reconcile</button>
        <button onClick={reset} className="px-4 py-2 text-muted hover:text-ink">Reset</button>
      </div>
      <dl className="mt-5 grid grid-cols-3 gap-3 text-sm">
        {ACCOUNTS.map((a) => (
          <div key={a} className="border border-rule bg-white p-3">
            <dt className="text-muted">{a}</dt><dd className="font-serif text-xl tabular-nums">{bal(a)}</dd>
          </div>
        ))}
      </dl>
      <ul aria-live="polite" className="mt-4 font-mono text-xs space-y-1 min-h-[6rem]">
        {log.map((l, i) => <li key={i + l} className={i === 0 ? "text-ink" : "text-muted"}>{l}</li>)}
      </ul>
    </section>
  );
}
