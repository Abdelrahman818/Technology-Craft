import NavBar from "../../components/NavBar";
import Footer from "../../components/Footer";
import { ArrowRight, Code2, Network, Palette, TrendingUp } from "lucide-react";
import Link from "next/link";
export { projectsMetadata as metadata } from "../../lib/pageMetadata";

export default function Projects() {
  const capabilities = [
    [Code2, "Software & digital products", "Websites, business systems, mobile applications, and desktop software."],
    [Network, "IT & infrastructure", "Support, networks, servers, surveillance, and access control."],
    [TrendingUp, "Digital growth", "Strategy, social presence, campaigns, and content."],
    [Palette, "Design & creative", "UI/UX, brand identity, graphic design, and visual content."],
  ];

  return (
    <main className="min-h-screen">
      <NavBar />
      <section className="bg-[#F5F4F0] pt-32 pb-20 md:pt-44 md:pb-28">
        <div className="container mx-auto px-5 md:px-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-[.14em] text-[#C47B48]">Our work</p>
          <h1 className="max-w-[820px] text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.04] tracking-[-0.045em] text-[#202631]">Technology shaped around real business requirements.</h1>
          <p className="mt-7 max-w-[650px] text-lg leading-8 text-[#697386]">We work across four connected areas. Project-specific work is presented through direct conversations so we can share relevant examples, constraints, and outcomes accurately.</p>
        </div>
      </section>
      <section className="bg-white py-20 md:py-28">
        <div className="container mx-auto px-5 md:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {capabilities.map(([Icon, title, copy]) => (
              <div key={title} className="rounded-[12px] border border-[#E8E6E0] p-7 md:p-8">
                <Icon className="h-7 w-7 text-[#C47B48]" />
                <h2 className="mt-6 text-xl font-bold text-[#202631]">{title}</h2>
                <p className="mt-3 text-[15px] leading-7 text-[#697386]">{copy}</p>
              </div>
            ))}
          </div>
          <Link href="/contact" className="mt-10 inline-flex h-[50px] items-center gap-2 rounded-[7px] bg-[#202631] px-6 text-sm font-semibold text-white">Discuss a relevant example <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
