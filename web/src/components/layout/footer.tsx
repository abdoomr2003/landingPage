import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-surface-subtle py-12 px-4">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link href="/" className="font-display text-2xl font-bold text-brand-navy">
            Tabibi
          </Link>
          <p className="text-sm text-neutral-600">
            Simplifying healthcare access for everyone. Find and book appointments with ease.
          </p>
        </div>
        <div>
          <h2 className="font-sans font-semibold text-brand-navy mb-4 text-base">Product</h2>
          <ul className="space-y-2 text-sm text-neutral-600">
            <li><Link href="#features" className="hover:text-brand-primary">Features</Link></li>
            <li><Link href="#pricing" className="hover:text-brand-primary">Pricing</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-sans font-semibold text-brand-navy mb-4 text-base">Company</h2>
          <ul className="space-y-2 text-sm text-neutral-600">
            <li><Link href="#about" className="hover:text-brand-primary">About Us</Link></li>
            <li><Link href="#contact" className="hover:text-brand-primary">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-sans font-semibold text-brand-navy mb-4 text-base">Legal</h2>
          <ul className="space-y-2 text-sm text-neutral-600">
            <li><Link href="/privacy" className="hover:text-brand-primary">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-brand-primary">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto mt-12 pt-8 border-t border-neutral-200 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} Tabibi. All rights reserved.
      </div>
    </footer>
  );
}
