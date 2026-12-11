import type { ImageKey } from "@/assets/images";

export type IconName =
  | "brain"
  | "bot"
  | "file"
  | "spark"
  | "scan"
  | "chart"
  | "code"
  | "cloud"
  | "workflow"
  | "factory"
  | "car"
  | "heart"
  | "landmark"
  | "hardhat"
  | "truck"
  | "bag"
  | "server"
  | "shield"
  | "invoice"
  | "messages"
  | "network"
  | "wrench"
  | "presentation"
  | "boxes";

export type Point = {
  title: string;
  description: string;
};

export type SeoFields = {
  title: string;
  description: string;
};

export type Service = {
  slug: string;
  title: string;
  navLabel: string;
  summary: string;
  overview: string;
  image: ImageKey;
  imageAlt: string;
  icon: IconName;
  highlights: string[];
  challenges: Point[];
  capabilities: Point[];
  benefits: Point[];
  relatedSolutions: string[];
  seo: SeoFields;
};

export type GalleryImage = {
  src: ImageKey;
  alt: string;
};

export type Industry = {
  slug: string;
  title: string;
  navLabel: string;
  summary: string;
  description: string;
  image: ImageKey;
  imageAlt: string;
  gallery: GalleryImage[];
  icon: IconName;
  challenges: Point[];
  solutions: Point[];
  benefits: string[];
  relatedSolutions: string[];
  seo: SeoFields;
};

export type ShowcaseKey =
  | "invoice"
  | "copilot"
  | "ppe"
  | "tender"
  | "network"
  | "maintenance"
  | "bi"
  | "assets";

export type Solution = {
  slug: string;
  title: string;
  navLabel: string;
  summary: string;
  description: string;
  overview: string;
  image: ImageKey;
  imageAlt: string;
  icon: IconName;
  capabilities: Point[];
  benefits: Point[];
  applications: string[];
  related: string[];
  showcase: ShowcaseKey;
  seo: SeoFields;
};

export type VisionSolution = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: ImageKey;
  imageAlt: string;
  capabilities: Point[];
  benefits: string[];
  relatedHref: string;
  relatedLabel: string;
  seo: SeoFields;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  overview: string;
  image: ImageKey;
  imageAlt: string;
  focus: string[];
  sectors: string[];
  solutionSlug: string;
  seo: SeoFields;
};

export type ArticleSection = {
  heading?: string;
  paragraphs: string[];
};

export type Article = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  readingTime: string;
  author: string;
  image: ImageKey;
  imageAlt: string;
  sections: ArticleSection[];
  related: { label: string; to: string }[];
  seo: SeoFields;
};

export type NavItem = {
  label: string;
  to: string;
  children?: { label: string; to: string }[];
};
