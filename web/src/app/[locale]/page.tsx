import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Nav from "@/components/sections/nav";
import Hero from "@/components/sections/hero";
import Features from "@/components/sections/features";
import HowItWorks from "@/components/sections/how-it-works";
import DoctorCards from "@/components/sections/doctor-cards";
import AdminPortal from "@/components/sections/admin-portal";
import FAQ from "@/components/sections/faq";
import FinalCTA from "@/components/sections/final-cta";
import Footer from "@/components/sections/footer";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: "Tabibi · Find and book trusted doctors",
    description: "Tabibi is the easiest way to find and book appointments with the best doctors in your area.",
    path: "/",
    locale,
  });
}


export default function Page() {
  return (
    <div className="flex flex-col min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <DoctorCards />
        <AdminPortal />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
