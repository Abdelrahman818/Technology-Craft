import { ArrowRight, Code2, Network, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-32 pb-16 md:pt-44 md:pb-24 bg-[#F5F4F0]">
      <div className="container mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-[1.12fr_.88fr] gap-12 lg:gap-16 items-center">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[.16em] text-[#C47B48] reveal">
              <span className="h-px w-10 bg-[#C47B48]" /> Software · IT · Digital
            </p>
            <h1 className="max-w-[760px] text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.04] tracking-[-0.045em] font-bold text-[#202631] reveal delay-100">
              We build technology that moves your business forward.
            </h1>
            <p className="mt-7 max-w-[650px] text-[clamp(1.0625rem,2vw,1.125rem)] leading-8 text-[#697386] reveal delay-200">
              From custom software and digital platforms to reliable IT infrastructure, we help businesses turn technical challenges into practical solutions.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3 reveal delay-300">
              <a href="/contact" className="inline-flex h-[50px] items-center justify-center gap-2 rounded-[7px] bg-[#C47B48] px-6 text-sm font-semibold text-white hover:-translate-y-0.5 hover:bg-[#A9663A] transition-all">
                Discuss Your Project <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#services" className="hero-services-link inline-flex h-[50px] items-center justify-center rounded-[7px] border border-[#202631] px-6 text-sm font-semibold text-[#202631] hover:bg-[#202631] hover:text-white transition-all">
                Explore Our Services
              </a>
            </div>
          </div>

          <div className="border-l border-[#DAD7CE] pl-5 md:pl-8 reveal delay-200">
            <div className="rounded-[14px] border border-[#E8E6E0] bg-white p-6 md:p-8 shadow-[0_18px_50px_rgba(32,38,49,.07)]">
              <div className="mb-7 flex items-center justify-between border-b border-[#E8E6E0] pb-5">
                <span className="text-sm font-bold text-[#202631]">Business technology</span>
                <span className="font-mono text-xs text-[#697386]">TC / 01</span>
              </div>
              <div className="space-y-3">
                {[
                  [Code2, "Software & platforms", "Built around real workflows"],
                  [Network, "IT & infrastructure", "Designed for dependable operations"],
                  [ShieldCheck, "Ongoing support", "Practical help beyond delivery"],
                ].map(([Icon, title, copy]) => (
                  <div key={title} className="grid grid-cols-[44px_1fr] gap-4 rounded-[10px] border border-[#E8E6E0] p-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#F1DED0] text-[#C47B48]"><Icon className="w-5 h-5" /></div>
                    <div><div className="font-semibold text-[#202631]">{title}</div><div className="mt-1 text-sm text-[#697386]">{copy}</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
