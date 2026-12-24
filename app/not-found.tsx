import Link from "next/link";
import { PageHeader } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHeader title="Page not found">
      <p>This page does not exist or has moved.</p>
      <Link href="/" className="btn btn-primary">Go to the home page</Link>
    </PageHeader>
  );
}
