import {
  BarChart3,
  Bot,
  BrainCircuit,
  Car,
  Cloud,
  Code2,
  Factory,
  FileScan,
  FileText,
  HardHat,
  HeartPulse,
  Landmark,
  MessageSquareText,
  Monitor,
  Presentation,
  ScanEye,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/types";

const iconMap: Record<IconName, LucideIcon> = {
  brain: BrainCircuit,
  bot: Bot,
  file: FileScan,
  spark: Sparkles,
  scan: ScanEye,
  chart: BarChart3,
  code: Code2,
  cloud: Cloud,
  workflow: Workflow,
  factory: Factory,
  car: Car,
  heart: HeartPulse,
  landmark: Landmark,
  hardhat: HardHat,
  truck: Truck,
  bag: ShoppingBag,
  server: Server,
  shield: ShieldCheck,
  invoice: FileText,
  messages: MessageSquareText,
  network: Monitor,
  wrench: Wrench,
  presentation: Presentation,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Glyph = iconMap[name];
  return <Glyph className={className} aria-hidden="true" />;
}
