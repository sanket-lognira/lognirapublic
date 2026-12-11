import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { images } from "@/assets/images";
import { SafeImage } from "@/components/common/SafeImage";
import type { ShowcaseKey } from "@/lib/types";

const sampleNote =
  "Illustrative product view. The values on this panel are sample data, not a live system and not a customer result.";

const biData = [
  { name: "Line A", value: 42 },
  { name: "Line B", value: 36 },
  { name: "Line C", value: 28 },
  { name: "Line D", value: 21 },
];

export function ProductShowcase({ kind }: { kind: ShowcaseKey }) {
  if (kind === "ppe") return null;

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_48px_rgb(15_23_42_/_0.08)]">
      <div className="border-b border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-950">{sampleNote}</div>
      <div className="p-5 sm:p-6">
        {kind === "invoice" ? <InvoiceView /> : null}
        {kind === "copilot" ? <CopilotView /> : null}
        {kind === "tender" ? <TenderView /> : null}
        {kind === "network" ? <NetworkView /> : null}
        {kind === "maintenance" ? <MaintenanceView /> : null}
        {kind === "bi" ? <BiView /> : null}
      </div>
    </div>
  );
}

function StatusChip({ label, tone }: { label: string; tone: "ok" | "warn" | "info" }) {
  const tones = {
    ok: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    warn: "bg-amber-50 text-amber-900 ring-amber-200",
    info: "bg-sky-50 text-sky-900 ring-sky-200",
  };
  return (
    <span className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ring-1 ${tones[tone]}`}>{label}</span>
  );
}

function InvoiceView() {
  const fields = [
    { label: "Vendor", value: "Sample Vendor Pvt Ltd", confidence: "98%", tone: "ok" as const },
    { label: "GSTIN", value: "27AAAAA0000A1Z5", confidence: "96%", tone: "ok" as const },
    { label: "Invoice number", value: "INV-SAMPLE-1042", confidence: "99%", tone: "ok" as const },
    { label: "Invoice date", value: "02 March 2026", confidence: "97%", tone: "ok" as const },
    { label: "PO number", value: "PO-77821", confidence: "94%", tone: "ok" as const },
    { label: "Currency", value: "INR", confidence: "99%", tone: "ok" as const },
    { label: "Subtotal", value: "₹84,500.00", confidence: "98%", tone: "ok" as const },
    { label: "Tax (GST 18%)", value: "₹15,210.00", confidence: "95%", tone: "ok" as const },
    { label: "Grand total", value: "₹99,710.00", confidence: "98%", tone: "ok" as const },
    { label: "Tax check", value: "Needs review", confidence: "—", tone: "warn" as const },
  ];

  const lines = [
    { item: "AI consulting — discovery workshop", qty: "1", amount: "₹45,000.00" },
    { item: "Document intelligence setup", qty: "1", amount: "₹28,500.00" },
    { item: "Support retainer — March", qty: "1", amount: "₹11,000.00" },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-2xl border border-slate-200 bg-mist p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">Sample document</p>
          <StatusChip label="OCR complete" tone="ok" />
        </div>
        <div className="relative mt-4 overflow-hidden rounded-xl border border-line bg-white shadow-[0_12px_28px_rgb(15_23_42_/_0.08)]">
          <SafeImage
            src={images.sampleInvoice}
            alt="AI illustration of a sample invoice document used in the product demo"
            className="aspect-[3/4] w-full object-cover object-top"
          />
          <span className="absolute top-[18%] left-[8%] h-[7%] w-[54%] rounded border-2 border-accent/80 bg-accent/10" />
          <span className="absolute top-[28%] left-[8%] h-[5%] w-[40%] rounded border-2 border-cyan/80 bg-cyan/10" />
          <span className="absolute top-[48%] left-[8%] h-[18%] w-[84%] rounded border-2 border-emerald-500/70 bg-emerald-500/10" />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-navy/80 px-3 py-2 text-[11px] text-white">
            <span>invoice-sample-1042.pdf</span>
            <span className="text-cyan">3 fields highlighted</span>
          </div>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-navy">Extracted record</h3>
          <StatusChip label="Awaiting reviewer" tone="warn" />
        </div>

        <dl className="mt-4 overflow-hidden rounded-2xl border border-line">
          {fields.map((field) => (
            <div key={field.label} className="grid grid-cols-[1fr_auto] gap-3 border-b border-slate-100 px-4 py-3 text-sm last:border-b-0 sm:grid-cols-[0.9fr_1.1fr_auto]">
              <dt className="text-muted">{field.label}</dt>
              <dd className="font-semibold text-ink sm:text-right">{field.value}</dd>
              <dd className="col-span-2 sm:col-span-1 sm:justify-self-end">
                <StatusChip label={field.tone === "warn" ? "Review" : field.confidence} tone={field.tone} />
              </dd>
            </div>
          ))}
        </dl>

        <h4 className="mt-6 text-sm font-bold tracking-wide text-navy uppercase">Line items</h4>
        <div className="mt-3 overflow-hidden rounded-2xl border border-line">
          <div className="grid grid-cols-[1.4fr_0.4fr_0.7fr] gap-2 bg-mist px-4 py-2 text-xs font-semibold tracking-wide text-muted uppercase">
            <span>Description</span>
            <span>Qty</span>
            <span className="text-right">Amount</span>
          </div>
          {lines.map((line) => (
            <div key={line.item} className="grid grid-cols-[1.4fr_0.4fr_0.7fr] gap-2 border-t border-slate-100 px-4 py-3 text-sm">
              <span className="font-medium text-ink">{line.item}</span>
              <span className="text-muted">{line.qty}</span>
              <span className="text-right font-semibold text-ink">{line.amount}</span>
            </div>
          ))}
        </div>

        <p className="mt-4 text-sm leading-6 text-muted">
          Ready for a finance reviewer before any handover to an ERP. Sample confidence scores are illustrative only.
        </p>
      </div>
    </div>
  );
}

function CopilotView() {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-2xl border border-slate-200 bg-mist p-4">
        <p className="text-xs font-semibold tracking-wide text-muted uppercase">Source document</p>
        <SafeImage
          src={images.sampleAgreement}
          alt="AI illustration of a sample facilities agreement used in the copilot demo"
          className="mt-3 aspect-[3/4] w-full rounded-xl object-cover object-top shadow-[0_12px_28px_rgb(15_23_42_/_0.08)]"
        />
      </div>
      <div className="space-y-4">
        <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">
          What are the payment terms in the sample facilities agreement?
        </div>
        <div className="rounded-2xl border border-slate-200 px-4 py-4 text-sm leading-7 text-ink">
          The sample agreement states payment within 30 days of an accepted invoice. This answer is drawn from
          “Facilities agreement — sample document”, section 6.
          <div className="mt-4 flex flex-wrap gap-2">
            <StatusChip label="Source: §6 Payment" tone="info" />
            <StatusChip label="Needs confirmation" tone="warn" />
          </div>
        </div>
        <p className="text-xs text-muted">Sample conversation. Not connected to a document library.</p>
      </div>
    </div>
  );
}

function TenderView() {
  const items = [
    { title: "Minimum experience stated", state: "Listed for review", detail: "5+ years in similar public works." },
    { title: "Technical specification", state: "Extracted", detail: "Scope clauses 4.1–4.6 captured." },
    { title: "Eligibility condition", state: "Needs a commercial check", detail: "Turnover threshold flagged." },
    { title: "Response coverage", state: "Open", detail: "2 mandatory annexures still blank." },
  ];
  return (
    <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="rounded-2xl border border-slate-200 bg-mist p-4">
        <p className="text-xs font-semibold tracking-wide text-muted uppercase">Sample tender pack</p>
        <SafeImage
          src={images.sampleTender}
          alt="AI illustration of a sample tender document used in the product demo"
          className="mt-3 aspect-[3/4] w-full rounded-xl object-cover object-top shadow-[0_12px_28px_rgb(15_23_42_/_0.08)]"
        />
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.title} className="rounded-2xl border border-line bg-white p-4 shadow-[0_8px_20px_rgb(15_23_42_/_0.04)]">
            <p className="font-bold text-navy">{item.title}</p>
            <p className="mt-2 text-sm font-semibold text-accent">{item.state}</p>
            <p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function NetworkView() {
  const devices = [
    ["Core switch", "Online", "CPU 42%", "ok"],
    ["Branch router", "Offline", "No response", "warn"],
    ["Access switch", "Online", "Memory 61%", "ok"],
    ["Firewall edge", "Online", "Sessions 1.2k", "ok"],
  ] as const;
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <div className="grid grid-cols-[1.2fr_0.7fr_1fr] gap-3 bg-mist px-4 py-2 text-xs font-semibold tracking-wide text-muted uppercase">
        <span>Device</span>
        <span>Status</span>
        <span>Detail</span>
      </div>
      <ul>
        {devices.map(([name, state, detail]) => (
          <li key={name} className="grid grid-cols-[1.2fr_0.7fr_1fr] gap-3 border-t border-slate-100 px-4 py-3 text-sm">
            <span className="font-semibold text-navy">{name}</span>
            <span className={state === "Online" ? "font-semibold text-emerald-700" : "font-semibold text-red-700"}>{state}</span>
            <span className="text-muted">{detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MaintenanceView() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {[
        ["Compressor A", "Watch", "Unusual temperature pattern in the sample history.", "warn"],
        ["Conveyor 2", "Stable", "No sample anomaly in the selected window.", "ok"],
        ["Pump 4", "Plan", "Recommendation: inspect during the next window.", "info"],
      ].map(([name, state, note, tone]) => (
        <article key={name} className="rounded-2xl border border-line bg-white p-5 shadow-[0_10px_24px_rgb(15_23_42_/_0.05)]">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold text-navy">{name}</h3>
            <StatusChip label={state} tone={tone as "ok" | "warn" | "info"} />
          </div>
          <p className="mt-3 text-sm leading-6 text-muted">{note}</p>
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
        <p className="mt-2 text-lg font-bold text-navy">Which sample product lines led this week?</p>
        <p className="mt-3 text-sm leading-6 text-muted">
          The chart uses demonstration figures only. A production assistant would name the dataset, the filters and the
          person allowed to see them.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <StatusChip label="Dataset: sample-sales" tone="info" />
          <StatusChip label="Window: 7 days" tone="ok" />
        </div>
      </div>
      <div className="h-56 rounded-2xl border border-line bg-mist/40 p-3">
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
