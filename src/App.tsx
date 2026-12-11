import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";

const HomePage = lazy(() => import("@/pages/Home/HomePage").then((module) => ({ default: module.HomePage })));
const AboutPage = lazy(() => import("@/pages/About/AboutPage").then((module) => ({ default: module.AboutPage })));
const ContactPage = lazy(() => import("@/pages/Contact/ContactPage").then((module) => ({ default: module.ContactPage })));
const InsightsPage = lazy(() => import("@/pages/Insights/InsightsPage").then((module) => ({ default: module.InsightsPage })));
const InsightArticlePage = lazy(() =>
  import("@/pages/Insights/InsightArticlePage").then((module) => ({ default: module.InsightArticlePage })),
);
const IndustriesPage = lazy(() =>
  import("@/pages/Industries/IndustriesPage").then((module) => ({ default: module.IndustriesPage })),
);
const IndustryDetailPage = lazy(() =>
  import("@/pages/Industries/IndustryDetailPage").then((module) => ({ default: module.IndustryDetailPage })),
);
const PrivacyPage = lazy(() => import("@/pages/Legal/PrivacyPage").then((module) => ({ default: module.PrivacyPage })));
const TermsPage = lazy(() => import("@/pages/Legal/TermsPage").then((module) => ({ default: module.TermsPage })));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage").then((module) => ({ default: module.NotFoundPage })));
const ProjectsPage = lazy(() => import("@/pages/Projects/ProjectsPage").then((module) => ({ default: module.ProjectsPage })));
const ProjectDetailPage = lazy(() =>
  import("@/pages/Projects/ProjectDetailPage").then((module) => ({ default: module.ProjectDetailPage })),
);
const ServicesPage = lazy(() => import("@/pages/Services/ServicesPage").then((module) => ({ default: module.ServicesPage })));
const ServiceDetailPage = lazy(() =>
  import("@/pages/Services/ServiceDetailPage").then((module) => ({ default: module.ServiceDetailPage })),
);
const SolutionsPage = lazy(() =>
  import("@/pages/Solutions/SolutionsPage").then((module) => ({ default: module.SolutionsPage })),
);
const SolutionDetailPage = lazy(() =>
  import("@/pages/Solutions/SolutionDetailPage").then((module) => ({ default: module.SolutionDetailPage })),
);
const VisionDetailPage = lazy(() =>
  import("@/pages/Solutions/VisionDetailPage").then((module) => ({ default: module.VisionDetailPage })),
);

export default function App() {
  return (
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:slug" element={<ServiceDetailPage />} />
          <Route path="industries" element={<IndustriesPage />} />
          <Route path="industries/:slug" element={<IndustryDetailPage />} />
          <Route path="solutions" element={<SolutionsPage />} />
          <Route path="solutions/vision/:slug" element={<VisionDetailPage />} />
          <Route path="solutions/:slug" element={<SolutionDetailPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:slug" element={<ProjectDetailPage />} />
          <Route path="insights" element={<InsightsPage />} />
          <Route path="insights/:slug" element={<InsightArticlePage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
  );
}
