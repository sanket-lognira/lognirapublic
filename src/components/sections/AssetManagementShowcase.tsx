import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

const sampleNote =
  "Illustrative product view. Counts, charts and asset records are sample demonstration data, not a live customer system.";

const statusColors = ["#10b981", "#f59e0b", "#8b5cf6", "#64748b"];

const byStatus = [
  { name: "In Service", value: 17 },
  { name: "Under Maintenance", value: 7 },
  { name: "Spare", value: 4 },
  { name: "Decommissioned", value: 2 },
];

const byCategory = [
  { name: "CCTV & Surveillance", value: 9 },
  { name: "Network & Comms", value: 6 },
  { name: "Power Systems", value: 6 },
  { name: "Variable Message Signs", value: 6 },
  { name: "Traffic Controllers", value: 3 },
];

const byLocation = [
  { name: "Mumbai Control Center", value: 8 },
  { name: "Pune Field Depot", value: 6 },
  { name: "Nashik Toll Plaza", value: 5 },
  { name: "Nagpur Traffic Control", value: 4 },
  { name: "Aurangabad Yard", value: 4 },
  { name: "Thane Junction", value: 3 },
];

const assets = [
  {
    tag: "DEMO-AST-001",
    model: "PTZ Camera Model",
    category: "CCTV & Surveillance",
    location: "Mumbai Control Center",
    status: "Under Maintenance",
    vendor: "FieldOps Maintenance",
  },
  {
    tag: "DEMO-AST-005",
    model: "Amber LED VMS",
    category: "Variable Message Signs",
    location: "Aurangabad Yard",
    status: "In Service",
    vendor: "NetCare Solutions",
  },
  {
    tag: "DEMO-AST-012",
    model: "Industrial Fiber Switch",
    category: "Network & Comms",
    location: "Pune Field Depot",
    status: "In Service",
    vendor: "NetCare Solutions",
  },
  {
    tag: "DEMO-AST-018",
    model: "Field UPS 3kVA",
    category: "Power Systems",
    location: "Nashik Toll Plaza",
    status: "Spare",
    vendor: "Power Tech Field Services",
  },
  {
    tag: "DEMO-AST-022",
    model: "Advanced Traffic Controller",
    category: "Traffic Controllers",
    location: "Thane Junction",
    status: "In Service",
    vendor: "FieldOps Maintenance",
  },
];

const pmSchedules = [
  {
    pm: "DEMO-PM-005",
    asset: "DEMO-AST-005",
    category: "Variable Message Signs",
    frequency: "Monthly",
    engineer: "Anita Sharma",
    due: "19 Nov 2026",
    priority: "Critical",
    status: "Overdue",
  },
  {
    pm: "DEMO-PM-008",
    asset: "DEMO-AST-001",
    category: "CCTV & Surveillance",
    frequency: "Weekly",
    engineer: "Rahul Mehta",
    due: "21 Nov 2026",
    priority: "High",
    status: "Overdue",
  },
  {
    pm: "DEMO-PM-011",
    asset: "DEMO-AST-012",
    category: "Network & Comms",
    frequency: "Quarterly",
    engineer: "Anita Sharma",
    due: "02 Dec 2026",
    priority: "Medium",
    status: "Overdue",
  },
];

const stockTxns = [
  { txn: "DEMO-TXN-001", warehouse: "Main Warehouse", part: "Temperature Sensor", type: "Stock Out", qty: "-2", date: "24 Nov 2026" },
  { txn: "DEMO-TXN-002", warehouse: "East Regional Store", part: "SFP Fiber Module", type: "Stock In", qty: "+5", date: "24 Nov 2026" },
  { txn: "DEMO-TXN-003", warehouse: "Main Warehouse", part: "VMS LED Module", type: "Consumption", qty: "-1", date: "24 Nov 2026" },
  { txn: "DEMO-TXN-004", warehouse: "East Regional Store", part: "Cat6 Network Cable 1m", type: "Stock In", qty: "+10", date: "23 Nov 2026" },
];

const selectedAsset = {
  tag: "DEMO-AST-001",
  model: "DEMO-MDL-001 — PTZ Camera Model",
  category: "CCTV & Surveillance",
  type: "PTZ Camera",
  manufacturer: "Hikvision",
  location: "DEMO-LOC-MUM — Mumbai Control Center",
  highway: "NH-48 — 0+000",
  vendor: "DEMO-VND-FLD — FieldOps Maintenance Services",
  status: "Under Maintenance",
  commissioned: "24 Oct 2026",
  warrantyEnd: "24 Nov 2027",
};

function Chip({ label, tone }: { label: string; tone: "ok" | "warn" | "info" | "bad" | "muted" }) {
  const tones = {
    ok: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    warn: "bg-amber-50 text-amber-900 ring-amber-200",
    info: "bg-sky-50 text-sky-900 ring-sky-200",
    bad: "bg-red-50 text-red-800 ring-red-200",
    muted: "bg-slate-100 text-slate-700 ring-slate-200",
  };
  return <span className={`inline-flex rounded-md px-2 py-1 text-[11px] font-semibold ring-1 ${tones[tone]}`}>{label}</span>;
}

function Kpi({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-xl border border-line bg-white px-4 py-3 shadow-[0_8px_20px_rgb(15_23_42_/_0.04)]">
      <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">{label}</p>
      <p className="mt-1 text-2xl font-bold text-navy">{value}</p>
      {note ? <p className="mt-1 text-xs text-muted">{note}</p> : null}
    </div>
  );
}

export function AssetManagementShowcase() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-mist/40 shadow-[0_20px_48px_rgb(15_23_42_/_0.08)]">
      <div className="border-b border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-950">{sampleNote}</div>

      <div className="border-b border-line bg-navy px-5 py-4 text-white sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-cyan uppercase">Asset management workspace</p>
            <h3 className="mt-1 text-xl font-bold">Operations dashboard</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <Chip label="30 sample assets" tone="info" />
            <Chip label="Demo seed data" tone="warn" />
          </div>
        </div>
      </div>

      <div className="space-y-6 p-5 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <Kpi label="Total assets" value="30" note="Sample inventory" />
          <Kpi label="In service" value="17" note="Operational" />
          <Kpi label="Under maintenance" value="7" note="Open work" />
          <Kpi label="Overdue PMs" value="14" note="Needs attention" />
          <Kpi label="Low stock items" value="3" note="Reorder watch" />
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_8px_20px_rgb(15_23_42_/_0.04)]">
            <h4 className="text-sm font-bold text-navy">Assets by status</h4>
            <div className="mt-3 h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={byStatus} dataKey="value" nameKey="name" innerRadius={48} outerRadius={72} paddingAngle={2}>
                    {byStatus.map((entry, index) => (
                      <Cell key={entry.name} fill={statusColors[index % statusColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <LegendList items={byStatus.map((item, index) => ({ ...item, color: statusColors[index] }))} />
          </div>

          <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_8px_20px_rgb(15_23_42_/_0.04)]">
            <h4 className="text-sm font-bold text-navy">Assets by category</h4>
            <div className="mt-3 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={byCategory} layout="vertical" margin={{ left: 8, right: 8 }}>
                  <CartesianGrid stroke="#e2e8f0" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" width={118} tick={{ fill: "#64748b", fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#2563eb" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_8px_20px_rgb(15_23_42_/_0.04)]">
            <h4 className="text-sm font-bold text-navy">Assets by location</h4>
            <div className="mt-3 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={byLocation} layout="vertical" margin={{ left: 8, right: 8 }}>
                  <CartesianGrid stroke="#e2e8f0" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" width={128} tick={{ fill: "#64748b", fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#06b6d4" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
          <section className="overflow-hidden rounded-2xl border border-line bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
              <div>
                <h4 className="font-bold text-navy">Asset registry</h4>
                <p className="text-xs text-muted">Sample highway and field assets bound to model, location and vendor</p>
              </div>
              <Chip label="5 of 30 shown" tone="muted" />
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-[760px] w-full text-left text-sm">
                <thead className="bg-mist text-xs tracking-wide text-muted uppercase">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Tag</th>
                    <th className="px-4 py-3 font-semibold">Model</th>
                    <th className="px-4 py-3 font-semibold">Category</th>
                    <th className="px-4 py-3 font-semibold">Location</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {assets.map((asset) => (
                    <tr key={asset.tag} className="border-t border-slate-100">
                      <td className="px-4 py-3 font-semibold text-navy">{asset.tag}</td>
                      <td className="px-4 py-3 text-ink">{asset.model}</td>
                      <td className="px-4 py-3 text-muted">{asset.category}</td>
                      <td className="px-4 py-3 text-muted">{asset.location}</td>
                      <td className="px-4 py-3">
                        <Chip
                          label={asset.status}
                          tone={asset.status === "In Service" ? "ok" : asset.status === "Spare" ? "info" : "warn"}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <h4 className="font-bold text-navy">Asset details</h4>
              <Chip label={selectedAsset.status} tone="warn" />
            </div>
            <p className="mt-2 text-sm font-semibold text-ink">{selectedAsset.tag}</p>
            <dl className="mt-4 space-y-3 text-sm">
              {[
                ["Model", selectedAsset.model],
                ["Category", selectedAsset.category],
                ["Type", selectedAsset.type],
                ["Manufacturer", selectedAsset.manufacturer],
                ["Location", selectedAsset.location],
                ["Highway / chainage", selectedAsset.highway],
                ["Vendor", selectedAsset.vendor],
                ["Commissioned", selectedAsset.commissioned],
                ["Warranty end", selectedAsset.warrantyEnd],
              ].map(([label, value]) => (
                <div key={label} className="grid gap-1 border-b border-slate-100 pb-3 last:border-b-0 sm:grid-cols-[0.85fr_1.15fr]">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-medium text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 rounded-xl bg-mist px-4 py-3 text-sm text-muted">
              Lifecycle sample: registered → assigned → under maintenance. QR label and AI assist actions are demonstration only.
            </div>
          </section>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="overflow-hidden rounded-2xl border border-line bg-white">
            <div className="border-b border-line px-4 py-3">
              <h4 className="font-bold text-navy">PM schedules</h4>
              <p className="text-xs text-muted">Preventive maintenance due dates and ownership</p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-[640px] w-full text-left text-sm">
                <thead className="bg-mist text-xs tracking-wide text-muted uppercase">
                  <tr>
                    <th className="px-4 py-3 font-semibold">PM</th>
                    <th className="px-4 py-3 font-semibold">Asset</th>
                    <th className="px-4 py-3 font-semibold">Frequency</th>
                    <th className="px-4 py-3 font-semibold">Due</th>
                    <th className="px-4 py-3 font-semibold">Priority</th>
                  </tr>
                </thead>
                <tbody>
                  {pmSchedules.map((row) => (
                    <tr key={row.pm} className="border-t border-slate-100">
                      <td className="px-4 py-3 font-semibold text-navy">{row.pm}</td>
                      <td className="px-4 py-3 text-ink">{row.asset}</td>
                      <td className="px-4 py-3 text-muted">{row.frequency}</td>
                      <td className="px-4 py-3 text-muted">{row.due}</td>
                      <td className="px-4 py-3">
                        <Chip
                          label={row.priority}
                          tone={row.priority === "Critical" ? "bad" : row.priority === "High" ? "warn" : "ok"}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="overflow-hidden rounded-2xl border border-line bg-white">
            <div className="border-b border-line px-4 py-3">
              <h4 className="font-bold text-navy">Stock transactions</h4>
              <p className="text-xs text-muted">Spare-part movements across sample warehouses</p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-[640px] w-full text-left text-sm">
                <thead className="bg-mist text-xs tracking-wide text-muted uppercase">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Txn</th>
                    <th className="px-4 py-3 font-semibold">Warehouse</th>
                    <th className="px-4 py-3 font-semibold">Part</th>
                    <th className="px-4 py-3 font-semibold">Type</th>
                    <th className="px-4 py-3 font-semibold">Qty</th>
                  </tr>
                </thead>
                <tbody>
                  {stockTxns.map((row) => (
                    <tr key={row.txn} className="border-t border-slate-100">
                      <td className="px-4 py-3 font-semibold text-navy">{row.txn}</td>
                      <td className="px-4 py-3 text-muted">{row.warehouse}</td>
                      <td className="px-4 py-3 text-ink">{row.part}</td>
                      <td className="px-4 py-3">
                        <Chip
                          label={row.type}
                          tone={row.type === "Stock In" ? "ok" : row.type === "Stock Out" ? "bad" : "warn"}
                        />
                      </td>
                      <td className="px-4 py-3 font-semibold text-ink">{row.qty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <section className="grid gap-4 rounded-2xl border border-line bg-white p-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h4 className="font-bold text-navy">GIS and field context</h4>
            <p className="mt-2 text-sm leading-7 text-muted">
              Sample assets can be reviewed by location clusters such as Mumbai Control Center, Pune Field Depot and
              Aurangabad Yard. A map panel would show online, offline and maintenance markers for field teams.
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {[
                ["Online assets", "11"],
                ["Offline assets", "6"],
                ["Under maintenance", "13"],
                ["Critical on map", "3"],
              ].map(([label, value]) => (
                <li key={label} className="rounded-xl bg-mist px-4 py-3">
                  <p className="text-xs font-semibold tracking-wide text-muted uppercase">{label}</p>
                  <p className="mt-1 text-xl font-bold text-navy">{value}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-navy p-5 text-white">
            <p className="text-xs font-semibold tracking-[0.16em] text-cyan uppercase">Modules in this offering</p>
            <ul className="mt-4 grid gap-2 text-sm text-slate-200 sm:grid-cols-2">
              {[
                "Asset registry",
                "Categories & types",
                "Vendors & locations",
                "Lifecycle timeline",
                "Work orders & PM",
                "Spare parts inventory",
                "Stock transactions",
                "GIS asset map",
                "Reports & AI assist",
              ].map((item) => (
                <li key={item} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

function LegendList({ items }: { items: { name: string; value: number; color: string }[] }) {
  return (
    <ul className="mt-2 space-y-1.5 text-xs text-muted">
      {items.map((item) => (
        <li key={item.name} className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.color }} />
            {item.name}
          </span>
          <span className="font-semibold text-ink">{item.value}</span>
        </li>
      ))}
    </ul>
  );
}
