import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "ai-invoice-processing",
    title: "AI Invoice Processing",
    summary: "A finance offering that reads supplier invoices and prepares a checked, structured record.",
    overview:
      "This project describes an invoice-processing solution Lognira IT designs for finance teams who still receive bills as PDFs and photographs. It covers upload, field capture, tax checks and a record that can be handed to an existing finance system. It is a description of the offering, not a claim about a named customer deployment.",
    image: "solutionInvoice",
    imageAlt: "Automated invoice processing",
    focus: ["Vendor and tax identifiers", "Invoice number and date", "Line items", "Tax checks", "Structured handover"],
    sectors: ["Finance operations", "Procurement", "Shared services"],
    solutionSlug: "ai-invoice-processing",
    seo: {
      title: "Project: AI Invoice Processing",
      description: "An invoice-processing offering that captures supplier bills, checks tax details and prepares a structured finance record.",
    },
  },
  {
    slug: "enterprise-ai-copilot",
    title: "Enterprise AI Copilot",
    summary: "A knowledge assistant for teams who need answers from their own documents and authorized data.",
    overview:
      "This project describes a copilot Lognira IT designs for organizations whose procedures and records are hard to search. People ask questions in plain language, work with common office files and stay within their role. It is not presented as a completed deployment for a named client.",
    image: "solutionCopilot",
    imageAlt: "Team collaborating around a laptop in a modern office",
    focus: ["Document questions", "Authorized data questions", "Draft reports", "Role-based access"],
    sectors: ["Enterprise operations", "Commercial teams", "Professional services"],
    solutionSlug: "enterprise-ai-copilot",
    seo: {
      title: "Project: Enterprise AI Copilot",
      description: "A copilot offering for questions over business documents and authorized data, with role-based access.",
    },
  },
  {
    slug: "ppe-detection",
    title: "PPE Detection & Workplace Safety",
    summary: "A safety monitoring offering for helmets, vests and related compliance on industrial sites.",
    overview:
      "This project describes workplace safety monitoring that Lognira IT designs for plants and construction sites. Supervisors see compliance, snapshots and an alert history. Sample figures used in the product view are demonstration data. This page does not describe a named site deployment.",
    image: "solutionPpe",
    imageAlt: "PPE detection technology",
    focus: ["Helmet and vest checks", "Restricted areas", "Alert history", "Compliance view"],
    sectors: ["Manufacturing", "Construction", "Industrial yards"],
    solutionSlug: "ppe-detection",
    seo: {
      title: "Project: PPE Detection & Workplace Safety",
      description: "A workplace safety offering for PPE compliance, restricted areas and supervisor review of camera alerts.",
    },
  },
  {
    slug: "ai-tender-analysis",
    title: "AI Tender Analysis",
    summary: "A bid-desk offering that pulls requirements and eligibility out of a tender pack.",
    overview:
      "This project describes how Lognira IT helps commercial teams read tender PDFs. Requirements, eligibility and specifications are extracted into a working view and a compliance matrix. The bid decision remains with the team. No customer bid is claimed here.",
    image: "solutionTender",
    imageAlt: "Tender evaluation technology",
    focus: ["Requirement extraction", "Eligibility review", "Compliance matrix", "Summaries"],
    sectors: ["Construction", "Infrastructure", "Enterprise suppliers"],
    solutionSlug: "ai-tender-analysis",
    seo: {
      title: "Project: AI Tender Analysis",
      description: "A tender-analysis offering that extracts requirements, eligibility and a compliance view from bid documents.",
    },
  },
  {
    slug: "ai-network-monitoring",
    title: "AI Network Monitoring",
    summary: "An infrastructure view of device health, availability and the alerts that belong together.",
    overview:
      "This project describes network monitoring Lognira IT designs for IT and telecom operations. It covers device discovery, availability, resource pressure and service reporting. It is an offering description, not a report of a live customer network.",
    image: "solutionNetwork",
    imageAlt: "Network monitoring systems",
    focus: ["Device status", "Resource pressure", "Grouped notifications", "SLA reporting"],
    sectors: ["Enterprise IT", "Telecom", "Multi-site operations"],
    solutionSlug: "ai-network-monitoring",
    seo: {
      title: "Project: AI Network Monitoring",
      description: "A network monitoring offering for device health, availability, grouped alerts and service reporting.",
    },
  },
  {
    slug: "predictive-maintenance",
    title: "Predictive Maintenance",
    summary: "A planning offering that uses equipment history to focus maintenance before a failure sets the schedule.",
    overview:
      "This project describes predictive maintenance that Lognira IT designs for asset-heavy operations. Planners see health, anomalies and recommendations they can accept or reject. It does not claim a measured reduction for a named plant.",
    image: "solutionMaintenance",
    imageAlt: "Predictive maintenance technology",
    focus: ["Asset health", "Anomalies", "Recommendations", "Maintenance reports"],
    sectors: ["Manufacturing", "Fleet", "Facilities"],
    solutionSlug: "predictive-maintenance",
    seo: {
      title: "Project: Predictive Maintenance",
      description: "A maintenance planning offering based on equipment history, anomalies and recommendations for review.",
    },
  },
  {
    slug: "ai-business-intelligence",
    title: "AI Business Intelligence",
    summary: "An analytics offering that answers business questions with charts people can check.",
    overview:
      "This project describes a business intelligence copilot Lognira IT designs for leaders who wait too long for a standard cut of the numbers. Questions, charts, forecasts and exception lists are prepared for review. Illustrative charts are not live customer results.",
    image: "solutionBi",
    imageAlt: "Business intelligence dashboards",
    focus: ["Plain-language questions", "Charts", "Forecasts", "Exception lists"],
    sectors: ["Finance", "Operations", "Commercial leadership"],
    solutionSlug: "ai-business-intelligence",
    seo: {
      title: "Project: AI Business Intelligence",
      description: "A business intelligence offering for plain-language questions, charts, forecasts and reviewed reports.",
    },
  },
  {
    slug: "asset-management",
    title: "Enterprise Asset Management",
    summary: "A registry, maintenance and inventory offering for highway, city and field assets.",
    overview:
      "This project describes an asset management workspace Lognira IT designs for teams that track CCTV, network, power and roadside devices. It covers registry, PM schedules, spare parts and map context. Sample DEMO records are illustrative only.",
    image: "solutionAssets",
    imageAlt: "Highway operations control room with asset monitoring screens",
    focus: ["Asset registry", "PM schedules", "Spare parts", "GIS context", "Lifecycle history"],
    sectors: ["Transportation", "Smart cities", "Industrial campuses", "Telecom field ops"],
    solutionSlug: "asset-management",
    seo: {
      title: "Project: Enterprise Asset Management",
      description: "An asset management offering for registry, preventive maintenance, inventory and GIS visibility.",
    },
  },
];

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
