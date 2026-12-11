import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ShowcaseKey } from "@/lib/types";

const sampleNote = "Illustrative product view. The values on this panel are sample data, not a live system and not a customer result.";

const biData = [
  { name: "Line A", value: 42 },
  { name: "Line B", value: 36 },
  { name: "Line C", value: 28 },
  { name: "Line D", value: 21 },
];

export function ProductShowcase({ kind }: { kind: ShowcaseKey }) {
  if (kind === "ppe") return null;

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-950">{sampleNote}</div>
      <div className="p-5 sm:p-6">
        {kind === "invoice" ? <InvoiceView /> : null}
        {kind === "copilot" ? <CopilotView /> : null}
        {kind === "traffic" ? <TrafficView /> : null}
        {kind === "tender" ? <TenderView /> : null}
        {kind === "network" ? <NetworkView /> : null}
        {kind === "maintenance" ? <MaintenanceView /> : null}
        {kind === "bi" ? <BiView /> : null}
      </div>
    </div>
  );
}

function InvoiceView() {
  const fields = [
    ["Vendor", "Sample Vendor Pvt Ltd"],
    ["GSTIN", "27AAAAA0000A1Z5"],
    ["Invoice number", "INV-SAMPLE-1042"],
    ["Invoice date", "02 March 2026"],
    ["Tax check", "Needs review"],
  ];
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 bg-mist p-5">
        <p className="text-xs font-semibold tracking-wide text-muted uppercase">Sample document</p>
        <div className="mt-4 space-y-3">
          <div className="h-3 w-1/2 rounded bg-slate-300" />
          <div className="h-2 w-full rounded bg-slate-200" />
          <div className="h-2 w-5/6 rounded bg-slate-200" />
          <div className="mt-6 space-y-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="grid grid-cols-4 gap-2">
                <div className="col-span-2 h-2 rounded bg-slate-200" />
                <div className="h-2 rounded bg-slate-200" />
                <div className="h-2 rounded bg-slate-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-navy">Extracted record</h3>
        <dl className="mt-4 divide-y divide-slate-100">
          {fields.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-4 py-3 text-sm">
              <dt className="text-muted">{label}</dt>
              <dd className="font-medium text-ink">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted">Ready for a finance reviewer before any handover to an ERP.</p>
      </div>
    </div>
  );
}

function CopilotView() {
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">What are the payment terms in the sample facilities agreement?</div>
      <div className="rounded-2xl border border-slate-200 px-4 py-3 text-sm leading-6 text-ink">
        The sample agreement states payment within 30 days of an accepted invoice. This answer is drawn from “Facilities agreement — sample document”, section 6. A person should confirm the clause before relying on it.
      </div>
      <p className="text-xs text-muted">Sample conversation. Not connected to a document library.</p>
    </div>
  );
}

function TrafficView() {
  const rows = [
    ["ANPR read", "SAMPLE 0001", "Review"],
    ["Class", "Car", "Counted"],
    ["Wrong-way", "Lane 2", "Alert"],
    ["Stalled vehicle", "None in sample", "Clear"],
  ];
  return (
    <div>
      <h3 className="text-lg font-semibold text-navy">Sample control-room list</h3>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-muted">
              <th className="py-2 font-medium">Signal</th>
              <th className="py-2 font-medium">Sample value</th>
              <th className="py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-b border-slate-100">
                {row.map((cell) => (
                  <td key={cell} className="py-3 text-ink">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TenderView() {
  const items = [
    ["Minimum experience stated", "Listed for review"],
    ["Technical specification", "Extracted"],
    ["Eligibility condition", "Needs a commercial check"],
    ["Response coverage", "Open"],
  ];
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {items.map(([title, state]) => (
        <li key={title} className="rounded-2xl border border-slate-200 p-4">
          <p className="font-medium text-navy">{title}</p>
          <p className="mt-1 text-sm text-muted">{state} · sample tender</p>
        </li>
      ))}
    </ul>
  );
}

function NetworkView() {
  const devices = [
    ["Core switch", "Online", "CPU 42%"],
    ["Branch router", "Offline", "No response"],
    ["Access switch", "Online", "Memory 61%"],
  ];
  return (
    <ul className="divide-y divide-slate-100">
      {devices.map(([name, state, detail]) => (
        <li key={name} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
          <span className="font-medium text-navy">{name}</span>
          <span className={state === "Online" ? "text-emerald-700" : "text-red-700"}>{state}</span>
          <span className="text-muted">{detail}</span>
        </li>
      ))}
    </ul>
  );
}

function MaintenanceView() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {[
        ["Compressor A", "Watch", "Unusual temperature pattern in the sample history."],
        ["Conveyor 2", "Stable", "No sample anomaly in the selected window."],
        ["Pump 4", "Plan", "Recommendation: inspect during the next window."],
      ].map(([name, state, note]) => (
        <article key={name} className="rounded-2xl border border-slate-200 p-4">
          <h3 className="font-semibold text-navy">{name}</h3>
          <p className="mt-1 text-sm font-medium text-accent">{state}</p>
          <p className="mt-2 text-sm text-muted">{note}</p>
        </article>
      ))}
    </div>
  );
}

function BiView() {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="text-sm text-muted">Sample question</p>
        <p className="mt-2 text-lg font-semibold text-navy">Which sample product lines led this week?</p>
        <p className="mt-3 text-sm leading-6 text-muted">
          The chart uses demonstration figures only. A production assistant would name the dataset, the filters and the person allowed to see them.
        </p>
      </div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={biData}>
            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 12 }} />
            <YAxis tick={{ fill: "#64748b", fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="value" fill="#2563eb" radius={[6, 6, 0, 0]} name="Sample index" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
