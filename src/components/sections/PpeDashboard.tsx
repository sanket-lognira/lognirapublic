import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { images } from "@/assets/images";
import { SafeImage } from "@/components/common/SafeImage";

const trend = [
  { day: "Mon", violations: 2 },
  { day: "Tue", violations: 4 },
  { day: "Wed", violations: 3 },
  { day: "Thu", violations: 6 },
  { day: "Fri", violations: 5 },
  { day: "Sat", violations: 3 },
  { day: "Sun", violations: 5 },
];

const checks = [
  { label: "Safety helmet", status: "Violation", tone: "red" },
  { label: "Safety vest", status: "Compliant", tone: "green" },
  { label: "Goggles", status: "Uncertain", tone: "amber" },
  { label: "Gloves", status: "Violation", tone: "red" },
  { label: "Safety shoes", status: "Compliant", tone: "green" },
];

const alerts = [
  { time: "09:14", camera: "CAM-02", text: "Helmet not detected — Yard gate" },
  { time: "09:02", camera: "CAM-01", text: "Gloves not detected — Assembly" },
  { time: "08:41", camera: "CAM-04", text: "Restricted area entry — Loading bay" },
];

const cameras = [
  { name: "CAM-01 Assembly", state: "Online" },
  { name: "CAM-02 Yard gate", state: "Online" },
  { name: "CAM-03 Loading bay", state: "Online" },
  { name: "CAM-04 West stair", state: "Offline" },
];

const toneClass: Record<string, string> = {
  green: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  red: "bg-red-50 text-red-800 ring-red-200",
  amber: "bg-amber-50 text-amber-800 ring-amber-200",
};

export function PpeDashboard() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
        Demonstration data. This preview is not connected to a live camera or an AI inference engine. Counts, boxes and alerts are sample values for illustration.
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Total workers" value="24" note="Sample scene" />
        <Stat label="Compliant" value="18" note="Green" tone="green" />
        <Stat label="Violations" value="5" note="Red" tone="red" />
        <Stat label="Compliance rate" value="75%" note="18 of 24" />
      </div>
      <p className="mt-3 text-sm text-muted">One further observation is marked uncertain, which is why 18 compliant and 5 violations do not exhaust the sample of 24.</p>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <div className="relative overflow-hidden rounded-2xl bg-navy">
            <SafeImage
              src={images.ppeVest}
              alt="Sample CCTV still of construction workers wearing helmets and high-visibility clothing"
              className="aspect-[16/10] w-full object-cover opacity-95"
            />
            <span className="absolute top-[18%] left-[30%] h-[34%] w-[24%] border-2 border-emerald-400 bg-emerald-500/10">
              <span className="absolute -top-6 left-0 w-max whitespace-nowrap bg-emerald-600 px-1.5 py-0.5 text-[11px] font-medium text-white">Worker A · Vest</span>
            </span>
            <span className="absolute top-[46%] left-[44%] h-[30%] w-[18%] border-2 border-red-500 bg-red-500/10">
              <span className="absolute -top-6 left-0 w-max whitespace-nowrap bg-red-600 px-1.5 py-0.5 text-[11px] font-medium text-white">Worker B · Helmet</span>
            </span>
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-navy/80 px-4 py-2 text-xs text-white">
              <span>CAM-02 · Yard gate · Sample still</span>
              <span className="text-emerald-300">Camera online</span>
            </div>
          </div>
          <h3 className="mt-6 text-lg font-semibold text-navy">Sample violation trend</h3>
          <p className="text-sm text-muted">Illustrative counts for one sample week. Not a live history.</p>
          <div className="mt-3 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend}>
                <CartesianGrid stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="violations" stroke="#b91c1c" fill="#fecaca" name="Violations" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 p-4">
            <h3 className="text-sm font-semibold text-navy">Selected worker · sample PPE status</h3>
            <ul className="mt-3 space-y-2">
              {checks.map((check) => (
                <li key={check.label} className="flex items-center justify-between text-sm">
                  <span>{check.label}</span>
                  <span className={`rounded-full px-2 py-1 text-xs font-semibold ring-1 ${toneClass[check.tone]}`}>{check.status}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 p-4">
            <h3 className="text-sm font-semibold text-navy">Alert history · sample</h3>
            <ul className="mt-3 space-y-3">
              {alerts.map((alert) => (
                <li key={alert.time} className="text-sm">
                  <p className="font-medium text-ink">{alert.text}</p>
                  <p className="text-muted">{alert.time} · {alert.camera}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 p-4">
            <h3 className="text-sm font-semibold text-navy">Camera availability · sample</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {cameras.map((camera) => (
                <li key={camera.name} className="flex items-center justify-between">
                  <span>{camera.name}</span>
                  <span className={camera.state === "Online" ? "font-medium text-emerald-700" : "font-medium text-red-700"}>{camera.state}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, note, tone }: { label: string; value: string; note: string; tone?: "green" | "red" }) {
  const valueClass = tone === "green" ? "text-emerald-700" : tone === "red" ? "text-red-700" : "text-navy";
  return (
    <div className="rounded-2xl border border-slate-200 p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className={`mt-1 text-3xl font-semibold ${valueClass}`}>{value}</p>
      <p className="text-xs text-muted">{note}</p>
    </div>
  );
}

const extraCards = [
  { title: "Helmet Detection", image: images.ppeHelmet, alt: "Site supervisors wearing safety helmets" },
  { title: "Safety Vest Detection", image: images.ppeVest, alt: "Workers in high-visibility clothing on a construction deck" },
  { title: "Gloves Detection", image: images.ppeGloves, alt: "Welder wearing protective gloves" },
  { title: "Goggles Detection", image: images.ppeGoggles, alt: "Worker wearing a helmet, safety glasses and gloves" },
  { title: "Safety Shoes Detection", image: images.ppeShoes, alt: "Worker in protective clothing and safety boots in a warehouse" },
  { title: "Restricted Area Detection", image: images.ppeRestricted, alt: "Overhead view of a construction work area" },
  { title: "Fire & Smoke Detection", image: images.ppeFire, alt: "Firefighters responding to a fire" },
  { title: "Human Fall Detection", image: images.visionFall, alt: "Workers at height on a construction structure" },
];

export function PpeExtraCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {extraCards.map((card) => (
        <article key={card.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <SafeImage src={card.image} alt={card.alt} className="aspect-[16/10] w-full object-cover" />
          <h3 className="p-4 text-base font-semibold text-navy">{card.title}</h3>
        </article>
      ))}
    </div>
  );
}
