import { Button } from "@/components/ui/button";

export function PlaceholderHero() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <div className="space-y-6 max-w-2xl">
        <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-accent bg-brand-accent/10 rounded-full">
          Coming soon
        </span>
        <h1 className="font-display text-display-xl text-brand-navy">
          Find and book trusted doctors
        </h1>
        <p className="font-sans text-xl text-neutral-700">
          Tabibi is the easiest way to find and book appointments with the best doctors in your area.
        </p>
        <div className="pt-4">
          <Button size="lg" className="bg-brand-primary hover:bg-brand-primary/90 text-white px-8">
            Get Started
          </Button>
        </div>
      </div>
    </section>
  );
}
