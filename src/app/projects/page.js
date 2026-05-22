import { Suspense } from "react";
import ProjectsPage from "./ProjectsPage";
import { generateCategoryMetadata } from "@/lib/seo";

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams;
  const domain = sp?.domain || "";
  const branch = sp?.branch || "";
  const courseType = sp?.courseType || "";
  const year = sp?.year || "2025-26";

  const { title, description } = generateCategoryMetadata({ domain, branch, courseType, year });

  return {
    title,
    description,
    alternates: { canonical: "https://projectshala.in/projects" },
    openGraph: {
      title,
      description,
      type: "website",
      url: "https://projectshala.in/projects",
      siteName: "ProjectShala",
    },
  };
}

export default function Page() {
  return (
    <Suspense>
      <ProjectsPage />
    </Suspense>
  );
}
