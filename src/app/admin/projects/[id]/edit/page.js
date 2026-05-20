import { Suspense } from "react";
import AdminProjectForm from "@/components/admin/AdminProjectForm";

export default function Page() {
  return (
    <Suspense>
      <AdminProjectForm />
    </Suspense>
  );
}
