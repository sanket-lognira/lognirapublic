import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { images } from "@/assets/images";
import { SafeImage } from "@/components/common/SafeImage";
import type { ShowcaseKey } from "@/lib/types";

const sampleNote =
  "Illustrative product view. The values on this panel are sample data, not a live system and not a customer result.";

const biData = [
  { name: "Line A", value: 128 },
  { name: "Line B", value: 96 },
  { name: "Line C", value: 74 },
  { name: "Line D", value: 51 },
];

export function ProductShowcase({ kind }: { kind: ShowcaseKey }) {
  if (kind === "ppe" || kind === "assets") return null;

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

function StatusChip({ label, tone }: { label: string; tone: "ok" | "warn" | "info" | "bad" }) {
  const tones = {
    ok: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    warn: "bg-amber-50 text-amber-900 ring-amber-200",
    info: "bg-sky-50 text-sky-900 ring-sky-200",
    bad: "bg-red-50 text-red-800 ring-red-200",
  };
  return (
    <span className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ring-1 ${tones[tone]}`}>{label}</span>
  );
}

function Metric({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-xl border border-line bg-mist/60 px-4 py-3">
      <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">{label}</p>
      <p className="mt-1 text-xl font-bold text-navy">{value}</p>
      {note ? <p className="mt-1 text-xs text-muted">{note}</p> : null}
    </div>
  );
}

function InvoiceView() {
  const fields = [
    { label: "Vendor", value: "Sample Vendor Pvt Ltd", confidence: "98%", tone: "ok" as const },
    { label: "Vendor address", value: "Andheri East, Mumbai 400069", confidence: "93%", tone: "ok" as const },
    { label: "GSTIN", value: "27AAAAA0000A1Z5", confidence: "96%", tone: "ok" as const },
    { label: "Buyer", value: "Sample Client Pvt Ltd", confidence: "97%", tone: "ok" as const },
    { label: "Invoice number", value: "INV-SAMPLE-1042", confidence: "99%", tone: "ok" as const },
    { label: "Invoice date", value: "02 March 2026", confidence: "97%", tone: "ok" as const },
    { label: "Due date", value: "01 April 2026", confidence: "95%", tone: "ok" as const },
    { label: "PO number", value: "PO-77821", confidence: "94%", tone: "ok" as const },
    { label: "Currency", value: "INR", confidence: "99%", tone: "ok" as const },
    { label: "Payment terms", value: "Net 30", confidence: "91%", tone: "ok" as const },
    { label: "Subtotal", value: "₹84,500.00", confidence: "98%", tone: "ok" as const },
    { label: "CGST (9%)", value: "₹7,605.00", confidence: "95%", tone: "ok" as const },
    { label: "SGST (9%)", value: "₹7,605.00", confidence: "95%", tone: "ok" as const },
    { label: "Grand total", value: "₹99,710.00", confidence: "98%", tone: "ok" as const },
    { label: "Bank account", value: "XXXXXX4821 · HDFC", confidence: "88%", tone: "warn" as const },
    { label: "Tax check", value: "GST split needs reviewer confirmation", confidence: "—", tone: "warn" as const },
  ];

  const lines = [
    { item: "AI consulting — discovery workshop", hsn: "9983", qty: "1", rate: "₹45,000.00", amount: "₹45,000.00" },
    { item: "Document intelligence setup", hsn: "9983", qty: "1", rate: "₹28,500.00", amount: "₹28,500.00" },
    { item: "Support retainer — March", hsn: "9983", qty: "1", rate: "₹11,000.00", amount: "₹11,000.00" },
  ];

  const checks = [
    { title: "Duplicate invoice", detail: "No matching invoice number in the sample ledger.", tone: "ok" as const },
    { title: "PO match", detail: "PO-77821 found. Amount within approved tolerance.", tone: "ok" as const },
    { title: "GST arithmetic", detail: "Line tax totals match header tax within ₹0.00.", tone: "ok" as const },
    { title: "Vendor bank detail", detail: "Account digits partially obscured — confirm before payment.", tone: "warn" as const },
  ];

  const timeline = [
    { time: "10:14", text: "PDF uploaded · invoice-sample-1042.pdf" },
    { time: "10:14", text: "OCR completed · 16 fields proposed" },
    { time: "10:15", text: "Validation rules run · 1 item needs review" },
    { time: "—", text: "Waiting for finance reviewer approval" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Document type" value="Tax invoice" note="Detected from layout" />
        <Metric label="Fields extracted" value="16" note="Header + tax + bank" />
        <Metric label="Line items" value="3" note="HSN captured" />
        <Metric label="Review status" value="1 open" note="Bank detail check" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-2xl border border-slate-200 bg-mist p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold tracking-wide text-muted uppercase">Sample document</p>
            <StatusChip label="OCR complete" tone="ok" />
          </div>
          <div className="relative mt-4 overflow-hidden rounded-xl border border-line bg-white shadow-[0_12px_28px_rgb(15_23_42_/_0.08)]">
            <SafeImage
              src={images.sampleInvoice}
              alt="A sample invoice document used in the product demo"
              className="aspect-[3/4] w-full object-cover object-top"
            />
            <span className="absolute top-[14%] left-[10%] h-[6%] w-[48%] rounded-sm border-2 border-accent/70 bg-accent/10" />
            <span className="absolute top-[22%] right-[12%] h-[5%] w-[28%] rounded-sm border-2 border-cyan/70 bg-cyan/10" />
            <span className="absolute top-[52%] left-[10%] h-[16%] w-[80%] rounded-sm border-2 border-emerald-500/60 bg-emerald-500/10" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-navy/80 px-3 py-2 text-[11px] text-white">
              <span>invoice-sample-1042.pdf · 2 pages</span>
              <span className="text-cyan">Vendor · totals · lines</span>
            </div>
          </div>
          <div className="mt-4">
            <h4 className="text-sm font-bold text-navy">Processing timeline</h4>
            <ol className="mt-3 space-y-2">
              {timeline.map((item) => (
                <li key={item.text} className="flex gap-3 text-sm">
                  <span className="w-12 shrink-0 font-semibold text-muted">{item.time}</span>
                  <span className="text-ink">{item.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-navy">Extracted record</h3>
            <StatusChip label="Awaiting reviewer" tone="warn" />
          </div>

          <dl className="mt-4 max-h-[28rem] overflow-auto rounded-2xl border border-line">
            {fields.map((field) => (
              <div
                key={field.label}
                className="grid grid-cols-[1fr_auto] gap-3 border-b border-slate-100 px-4 py-3 text-sm last:border-b-0 sm:grid-cols-[0.95fr_1.05fr_auto]"
              >
                <dt className="text-muted">{field.label}</dt>
                <dd className="font-semibold text-ink sm:text-right">{field.value}</dd>
                <dd className="col-span-2 sm:col-span-1 sm:justify-self-end">
                  <StatusChip label={field.tone === "warn" ? "Review" : field.confidence} tone={field.tone} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-bold tracking-wide text-navy uppercase">Line items</h4>
        <div className="mt-3 overflow-x-auto rounded-2xl border border-line">
          <div className="min-w-[640px]">
            <div className="grid grid-cols-[1.6fr_0.5fr_0.4fr_0.7fr_0.7fr] gap-2 bg-mist px-4 py-2 text-xs font-semibold tracking-wide text-muted uppercase">
              <span>Description</span>
              <span>HSN</span>
              <span>Qty</span>
              <span className="text-right">Rate</span>
              <span className="text-right">Amount</span>
            </div>
            {lines.map((line) => (
              <div
                key={line.item}
                className="grid grid-cols-[1.6fr_0.5fr_0.4fr_0.7fr_0.7fr] gap-2 border-t border-slate-100 px-4 py-3 text-sm"
              >
                <span className="font-medium text-ink">{line.item}</span>
                <span className="text-muted">{line.hsn}</span>
                <span className="text-muted">{line.qty}</span>
                <span className="text-right text-ink">{line.rate}</span>
                <span className="text-right font-semibold text-ink">{line.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-bold tracking-wide text-navy uppercase">Validation checks</h4>
        <ul className="mt-3 grid gap-3 md:grid-cols-2">
          {checks.map((check) => (
            <li key={check.title} className="rounded-2xl border border-line px-4 py-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-bold text-navy">{check.title}</p>
                <StatusChip label={check.tone === "ok" ? "Passed" : "Review"} tone={check.tone} />
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">{check.detail}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-6 text-muted">
          After approval, the record can be exported as a structured payload for ERP posting. Confidence scores and
          checks shown here are sample demonstration values only.
        </p>
      </div>
    </div>
  );
}

function CopilotView() {
  const sources = [
    { doc: "Facilities agreement — sample", section: "§6 Payment", relevance: "High" },
    { doc: "Facilities agreement — sample", section: "§2 Definitions", relevance: "Medium" },
    { doc: "Vendor onboarding checklist", section: "Payment controls", relevance: "Low" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <Metric label="Connected sources" value="3 docs" note="Sample library" />
        <Metric label="Answer grounding" value="Cited" note="Section-level refs" />
        <Metric label="Human review" value="Required" note="Before acting" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-slate-200 bg-mist p-4">
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">Source document</p>
          <SafeImage
            src={images.sampleAgreement}
            alt="A sample facilities agreement used in the copilot demo"
            className="mt-3 aspect-[3/4] w-full rounded-xl object-cover object-top shadow-[0_12px_28px_rgb(15_23_42_/_0.08)]"
          />
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">
            What are the payment terms in the sample facilities agreement?
          </div>
          <div className="rounded-2xl border border-slate-200 px-4 py-4 text-sm leading-7 text-ink">
            Payment is due within <strong>30 days</strong> of an accepted invoice. Late payment interest is described as
            1.5% per month on overdue balances. The answer is grounded in the sample facilities agreement, section 6.
            <div className="mt-4 flex flex-wrap gap-2">
              <StatusChip label="Source: §6 Payment" tone="info" />
              <StatusChip label="Needs confirmation" tone="warn" />
            </div>
          </div>
          <div className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">
            Who can approve an exception to those terms?
          </div>
          <div className="rounded-2xl border border-slate-200 px-4 py-4 text-sm leading-7 text-ink">
            The sample agreement assigns exception approval to the named commercial manager for that site. The copilot
            surfaces the clause; a person still decides whether an exception is granted.
          </div>
          <div>
            <h4 className="text-sm font-bold text-navy">Retrieved sources</h4>
            <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-line">
              {sources.map((source) => (
                <li key={`${source.doc}-${source.section}`} className="grid gap-1 px-4 py-3 text-sm sm:grid-cols-[1.4fr_0.8fr_0.5fr]">
                  <span className="font-medium text-ink">{source.doc}</span>
                  <span className="text-muted">{source.section}</span>
                  <span className="sm:text-right">
                    <StatusChip label={source.relevance} tone={source.relevance === "High" ? "ok" : source.relevance === "Medium" ? "info" : "warn"} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-muted">Sample conversation. Not connected to a live document library.</p>
        </div>
      </div>
    </div>
  );
}

function TenderView() {
  const summary = [
    { label: "Tender ID", value: "RFP-SAMPLE-2026-14" },
    { label: "Closing date", value: "28 March 2026" },
    { label: "Estimated value", value: "₹2.4 Cr (sample)" },
    { label: "Submission mode", value: "Online portal" },
  ];

  const items = [
    { title: "Minimum experience", state: "Listed for review", detail: "5+ years in similar public works stated in eligibility.", tone: "info" as const },
    { title: "Technical specification", state: "Extracted", detail: "Scope clauses 4.1–4.6 captured into the working matrix.", tone: "ok" as const },
    { title: "Turnover threshold", state: "Needs commercial check", detail: "Average annual turnover requirement flagged for finance.", tone: "warn" as const },
    { title: "EMD / bid security", state: "Extracted", detail: "Sample EMD amount and payment mode noted.", tone: "ok" as const },
    { title: "Mandatory annexures", state: "Open", detail: "2 annexures still unmarked in the response checklist.", tone: "warn" as const },
    { title: "Evaluation criteria", state: "Mapped", detail: "Technical 70 / commercial 30 weighting captured.", tone: "ok" as const },
  ];

  const matrix = [
    { req: "ISO certification evidence", status: "Attached", owner: "Quality" },
    { req: "Similar work certificates", status: "Pending", owner: "Commercial" },
    { req: "Technical compliance sheet", status: "In draft", owner: "Engineering" },
    { req: "Financial statements", status: "Attached", owner: "Finance" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {summary.map((item) => (
          <Metric key={item.label} label={item.label} value={item.value} />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-2xl border border-slate-200 bg-mist p-4">
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">Sample tender pack</p>
          <SafeImage
            src={images.sampleTender}
            alt="A sample tender document used in the product demo"
            className="mt-3 aspect-[3/4] w-full rounded-xl object-cover object-top shadow-[0_12px_28px_rgb(15_23_42_/_0.08)]"
          />
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.title} className="rounded-2xl border border-line bg-white p-4 shadow-[0_8px_20px_rgb(15_23_42_/_0.04)]">
              <div className="flex items-start justify-between gap-2">
                <p className="font-bold text-navy">{item.title}</p>
                <StatusChip label={item.state} tone={item.tone} />
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-sm font-bold tracking-wide text-navy uppercase">Compliance matrix (sample)</h4>
        <div className="mt-3 overflow-hidden rounded-2xl border border-line">
          <div className="grid grid-cols-[1.4fr_0.7fr_0.7fr] gap-2 bg-mist px-4 py-2 text-xs font-semibold tracking-wide text-muted uppercase">
            <span>Requirement</span>
            <span>Status</span>
            <span>Owner</span>
          </div>
          {matrix.map((row) => (
            <div key={row.req} className="grid grid-cols-[1.4fr_0.7fr_0.7fr] gap-2 border-t border-slate-100 px-4 py-3 text-sm">
              <span className="font-medium text-ink">{row.req}</span>
              <span className="text-muted">{row.status}</span>
              <span className="text-muted">{row.owner}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function NetworkView() {
  const devices = [
    { name: "Core switch · DC-01", site: "Primary DC", state: "Online", cpu: "42%", mem: "58%", latency: "1.2 ms" },
    { name: "Branch router · BR-17", site: "Pune branch", state: "Offline", cpu: "—", mem: "—", latency: "No response" },
    { name: "Access switch · FL-03", site: "Floor 3", state: "Online", cpu: "21%", mem: "61%", latency: "2.4 ms" },
    { name: "Firewall edge · FW-01", site: "Perimeter", state: "Online", cpu: "33%", mem: "47%", latency: "0.9 ms" },
    { name: "Wi-Fi controller", site: "Campus", state: "Degraded", cpu: "71%", mem: "82%", latency: "6.8 ms" },
  ];

  const alerts = [
    { time: "09:41", severity: "Critical", text: "Branch router BR-17 unreachable for 6 minutes." },
    { time: "09:22", severity: "Warning", text: "Wi-Fi controller memory above 80% sample threshold." },
    { time: "08:55", severity: "Info", text: "Scheduled backup of FW-01 configuration completed." },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Devices monitored" value="5" note="Sample inventory" />
        <Metric label="Online" value="3" note="Healthy paths" />
        <Metric label="Offline / degraded" value="2" note="Needs attention" />
        <Metric label="Open alerts" value="3" note="Last 60 minutes" />
      </div>
      <div className="overflow-x-auto rounded-2xl border border-line">
        <div className="min-w-[720px]">
          <div className="grid grid-cols-[1.4fr_0.8fr_0.6fr_0.5fr_0.5fr_0.7fr] gap-2 bg-mist px-4 py-2 text-xs font-semibold tracking-wide text-muted uppercase">
            <span>Device</span>
            <span>Site</span>
            <span>Status</span>
            <span>CPU</span>
            <span>Memory</span>
            <span>Latency</span>
          </div>
          {devices.map((device) => (
            <div
              key={device.name}
              className="grid grid-cols-[1.4fr_0.8fr_0.6fr_0.5fr_0.5fr_0.7fr] gap-2 border-t border-slate-100 px-4 py-3 text-sm"
            >
              <span className="font-semibold text-navy">{device.name}</span>
              <span className="text-muted">{device.site}</span>
              <span
                className={
                  device.state === "Online"
                    ? "font-semibold text-emerald-700"
                    : device.state === "Offline"
                      ? "font-semibold text-red-700"
                      : "font-semibold text-amber-700"
                }
              >
                {device.state}
              </span>
              <span className="text-muted">{device.cpu}</span>
              <span className="text-muted">{device.mem}</span>
              <span className="text-muted">{device.latency}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-sm font-bold tracking-wide text-navy uppercase">Recent alerts</h4>
        <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-line">
          {alerts.map((alert) => (
            <li key={alert.text} className="flex flex-wrap items-center gap-3 px-4 py-3 text-sm">
              <span className="w-12 font-semibold text-muted">{alert.time}</span>
              <StatusChip
                label={alert.severity}
                tone={alert.severity === "Critical" ? "bad" : alert.severity === "Warning" ? "warn" : "info"}
              />
              <span className="text-ink">{alert.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MaintenanceView() {
  const assets = [
    {
      name: "Compressor A",
      state: "Watch",
      tone: "warn" as const,
      health: "72",
      sensor: "Bearing temp 78°C",
      note: "Temperature trend above the sample baseline for 3 shifts.",
      action: "Inspect lubrication during next planned stop.",
    },
    {
      name: "Conveyor 2",
      state: "Stable",
      tone: "ok" as const,
      health: "94",
      sensor: "Vibration normal",
      note: "No sample anomaly in the selected 14-day window.",
      action: "Continue routine checks.",
    },
    {
      name: "Pump 4",
      state: "Plan",
      tone: "info" as const,
      health: "61",
      sensor: "Current draw rising",
      note: "Motor current drifting upward versus last month’s sample average.",
      action: "Schedule inspection in the next maintenance window.",
    },
    {
      name: "Chiller Unit B",
      state: "Stable",
      tone: "ok" as const,
      health: "89",
      sensor: "Pressure in range",
      note: "Operating within the sample control limits.",
      action: "No immediate action.",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Assets in view" value="4" note="Sample plant set" />
        <Metric label="Watch / plan" value="2" note="Human decision needed" />
        <Metric label="Stable" value="2" note="Within control limits" />
        <Metric label="Window" value="14 days" note="Sample history" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {assets.map((asset) => (
          <article key={asset.name} className="rounded-2xl border border-line bg-white p-5 shadow-[0_10px_24px_rgb(15_23_42_/_0.05)]">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-navy">{asset.name}</h3>
              <StatusChip label={asset.state} tone={asset.tone} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs font-semibold tracking-wide text-muted uppercase">Health index</p>
                <p className="mt-1 text-2xl font-bold text-navy">{asset.health}</p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-muted uppercase">Latest sensor</p>
                <p className="mt-1 font-medium text-ink">{asset.sensor}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted">{asset.note}</p>
            <p className="mt-3 text-sm font-semibold text-accent">{asset.action}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function BiView() {
  const insights = [
    { title: "Line A leads volume", detail: "Sample index 128 — highest among the four demonstration lines." },
    { title: "Line D trails", detail: "Sample index 51 — review demand and stock assumptions with the owner." },
    { title: "Week-on-week change", detail: "+8% on Line B in the sample window; no claim about a live customer result." },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Question type" value="Ranking" note="Product lines" />
        <Metric label="Dataset" value="sample-sales" note="Demo extract" />
        <Metric label="Window" value="7 days" note="Sample period" />
        <Metric label="Audience" value="Ops lead" note="Role-filtered view" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm text-muted">Sample question</p>
          <p className="mt-2 text-lg font-bold text-navy">Which sample product lines led this week?</p>
          <p className="mt-3 text-sm leading-6 text-muted">
            The assistant returns a ranked view with the filters and dataset named clearly. Figures below are
            demonstration values only.
          </p>
          <ul className="mt-5 space-y-3">
            {insights.map((item) => (
              <li key={item.title} className="rounded-xl border border-line px-4 py-3">
                <p className="font-bold text-navy">{item.title}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-mist/40 p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            <StatusChip label="Dataset: sample-sales" tone="info" />
            <StatusChip label="Window: 7 days" tone="ok" />
            <StatusChip label="Not live data" tone="warn" />
          </div>
          <div className="h-64">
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
      </div>
    </div>
  );
}
