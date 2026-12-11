import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import type { NavItem } from "@/lib/types";

export const mainNav: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  {
    label: "Services",
    to: "/services",
    children: services.map((item) => ({ label: item.navLabel, to: `/services/${item.slug}` })),
  },
  {
    label: "Industries",
    to: "/industries",
    children: industries.map((item) => ({ label: item.navLabel, to: `/industries/${item.slug}` })),
  },
  {
    label: "Solutions",
    to: "/solutions",
    children: solutions.map((item) => ({ label: item.navLabel, to: `/solutions/${item.slug}` })),
  },
  { label: "Projects", to: "/projects" },
  { label: "Insights", to: "/insights" },
  { label: "Contact Us", to: "/contact" },
];

export const footerServices = [
  { label: "AI Development", to: "/services/artificial-intelligence" },
  { label: "AI Automation", to: "/services/ai-agents" },
  { label: "Document Intelligence", to: "/services/document-intelligence" },
  { label: "Computer Vision", to: "/services/computer-vision" },
  { label: "Enterprise Software", to: "/services/custom-software" },
  { label: "Cloud Solutions", to: "/services/cloud-devops" },
];

export const footerIndustries = [
  { label: "Manufacturing", to: "/industries/manufacturing" },
  { label: "Transportation", to: "/industries/transportation" },
  { label: "Healthcare", to: "/industries/healthcare" },
  { label: "Banking & Finance", to: "/industries/banking" },
  { label: "Construction", to: "/industries/construction" },
  { label: "Logistics", to: "/industries/logistics" },
];

export const serviceInterestOptions = [
  "AI Development",
  "AI Automation",
  "Document Intelligence",
  "Computer Vision",
  "Enterprise Software",
  "Asset Management",
  "Cloud Solutions",
  "Custom Development",
  "Other",
];
