import { ClientMotionDiv } from "../ClientMotion";

export default function Process() {
  return (
    <section className="py-20 md:py-28 bg-[#F5F4F0]">
      <div className="container mx-auto px-5 md:px-8">
        <div className="mb-12 max-w-[760px] reveal">
          <p className="mb-3 text-xs font-bold uppercase tracking-[.14em] text-[#C47B48]">Our process</p>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.035em] text-[#202631]">A clear path from need to working solution.</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px overflow-hidden rounded-[12px] border border-[#E8E6E0] bg-[#E8E6E0]">
          {[ 
            ["01", "Discover", "Understand the business and its needs."],
            ["02", "Plan", "Define the right solution and scope."],
            ["03", "Build", "Develop and implement the solution."],
            ["04", "Deliver", "Test, launch, and hand over."],
            ["05", "Support", "Provide continued help and improvements."],
          ].map(([step, title, desc]) => (
            <ClientMotionDiv
              key={step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: Number(step - 1) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-[230px] bg-white p-6 md:p-7"
            >
              <div className="font-mono text-xs font-semibold text-[#C47B48]">{step}</div>
              <h3 className="mt-10 text-xl font-bold text-[#202631]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#697386]">{desc}</p>
            </ClientMotionDiv>
          ))}
        </div>
      </div>
    </section>
  )
}
