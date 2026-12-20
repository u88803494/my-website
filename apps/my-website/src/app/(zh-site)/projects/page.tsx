import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://henryleelab.com/projects",
  },
  description: "Henry Lee 的個人專案列表（整理中）。",
  // Placeholder page: keep it out of search results until it has real content.
  // It is also left out of sitemap.ts. Remove both once the page is filled in.
  robots: { follow: true, index: false },
  title: "專案 | Henry Lee",
};

const ProjectsPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-4 text-3xl font-bold">專案 Projects</h1>
      <p className="text-lg">這裡會展示我的個人專案，敬請期待！</p>
    </div>
  );
};

export default ProjectsPage;
