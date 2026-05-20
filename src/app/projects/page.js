import { Suspense } from "react";
import ProjectsPage from "./ProjectsPage";
import { generateCategoryMetadata } from "@/lib/seo";

export async function generateMetadata({ searchParams }) {
  const domain = searchParams?.domain || "";
  const branch = searchParams?.branch || "";
  const courseType = searchParams?.courseType || "";
  const year = searchParams?.year || "2025-26";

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
