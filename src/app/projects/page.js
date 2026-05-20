import { Suspense } from "react";
import ProjectsPage from "./ProjectsPage";

export default function Page() {
  return (
    <Suspense>
      <ProjectsPage />
    </Suspense>
  );
}
