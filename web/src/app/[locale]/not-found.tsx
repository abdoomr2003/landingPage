import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Page Not Found",
  };
}

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center space-y-6">
      <h2 className="font-display text-4xl text-brand-navy">Page not found</h2>
      <p className="font-sans text-neutral-600 max-w-md">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or deleted.
      </p>
      <Button asChild variant="default" className="bg-brand-primary">
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  );
}
