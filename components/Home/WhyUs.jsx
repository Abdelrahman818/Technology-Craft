import { CheckCircle2 } from "lucide-react";

export default function WhyUs() {
  return (
    <section className="py-20 md:py-28 bg-[#202631] text-white">
      <div className="container mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-[.78fr_1.22fr] gap-12 lg:gap-20 items-start">
          <div className="reveal">
            <p className="mb-3 text-xs font-bold uppercase tracking-[.14em] text-[#D69A71]">Why Technology Craft</p>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.035em]">A multidisciplinary partner with a practical point of view.</h2>
            <p className="mt-6 text-lg leading-8 text-[#C9CDD4]">
              We look beyond individual tools and help you choose, implement, and maintain solutions that fit the way your business operates.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8 reveal delay-200">
            {[
              ["Multiple capabilities", "Coordinate software, infrastructure, marketing, and design through one partner."],
              ["Solutions tailored to need", "Recommendations follow the business problem, not a preset service package."],
              ["Clear communication", "Define priorities, dependencies, and progress in language your team can use."],
              ["Long-term usability", "Keep maintainability, handover, documentation, and future growth in view."],
              ["Support beyond delivery", "Continue with maintenance and improvements after launch or installation."],
              ["Practical recommendations", "Balance cost, reliability, usability, and the value of each next step."],
            ].map(([title, copy]) => (
              <div key={title} className="border-t border-white/15 pt-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D69A71]" />
                  <div><h3 className="font-bold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-[#C9CDD4]">{copy}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}