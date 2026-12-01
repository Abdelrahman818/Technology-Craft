import { ClientMotionDiv } from "../../components/ClientMotion";
import { ArrowRight, CheckCircle2, Heart, Shield, Users, Zap } from "lucide-react";
import { PageHero, PageShell, PrimaryLink, SectionIntro } from "../../components/InnerPage";
export { aboutMetadata as metadata } from "../../lib/pageMetadata";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55 },
};

const values = [
  {
    icon: Heart,
    title: "Craftsmanship",
    desc: "Every interface, system, and campaign is handled with care, precision, and pride in the details.",
  },
  {
    icon: Users,
    title: "Partnership",
    desc: "We work like an extension of your team, with clear communication and shared ownership of outcomes.",
  },
  {
    icon: Zap,
    title: "Momentum",
    desc: "We move quickly without trading away architecture, polish, or the maintainability your business needs.",
  },
  {
    icon: Shield,
    title: "Integrity",
    desc: "Straight talk, transparent timelines, and practical recommendations guide every engagement.",
  },
];

const proof = [
  "Senior-led strategy from discovery to launch",
  "Design and engineering decisions tied to business goals",
  "Maintainable systems built for the next version, not just the first",
];

export default function About() {
  return (
    <PageShell>
      <PageHero eyebrow="About Us" title="Digital work deserves to be a craft." icon={Heart}>
        Technology Craft is a focused studio for businesses that need thoughtful strategy, sharp execution, and technology that can keep moving after launch.
      </PageHero>

      <section className="py-24 relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ClientMotionDiv {...fadeUp}>
              <SectionIntro eyebrow="Our Story" title="Built by practitioners who care about the work.">
                Technology Craft is a multidisciplinary technology partner for businesses that need software, infrastructure, digital growth, and design to work together.
              </SectionIntro>
              <div className="space-y-5 text-[#697386] leading-7">
                <p>
                  We help companies clarify technical needs, implement practical solutions, and maintain the systems they rely on. Our work spans web and mobile products, business systems, IT infrastructure, marketing, and creative services.
                </p>
                <p>
                  We serve small and medium-sized businesses, startups, growing companies, and established organizations that need a dependable technical partner.
                </p>
              </div>
            </ClientMotionDiv>

            <ClientMotionDiv
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              // transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-[12px] border border-[#E8E6E0] bg-white p-6 md:p-8 overflow-hidden">
                <div className="flex items-center justify-between pb-5 border-b border-[#E8E6E0]">
                  <span className="text-xs font-mono text-[#697386]">studio-principles.json</span>
                  <span className="text-xs font-mono text-[#C47B48]">TC / 01</span>
                </div>
                <div className="pt-6 space-y-4">
                  {proof.map((item, index) => (
                    <div key={item} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-[8px] bg-[#F1DED0] text-[#C47B48] flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm text-[#697386] font-mono">0{index + 1}</div>
                        <p className="text-[#202631] font-medium">{item}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ClientMotionDiv>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-white border-y border-[#E8E6E0] relative">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <SectionIntro eyebrow="Our Mission" title="Make exceptional digital work accessible to ambitious businesses." centered>
            We bring senior-level thinking and careful execution to teams of every size, because a precise digital presence should be a practical advantage.
          </SectionIntro>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <SectionIntro eyebrow="Our Values" title="The standards that shape the work." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <ClientMotionDiv
                  key={value.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group relative p-7 rounded-[12px] bg-white border border-[#E8E6E0] hover:border-[#C47B48]/50 transition-all duration-200 overflow-hidden"
                >
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-[8px] bg-[#F1DED0] flex items-center justify-center text-[#C47B48] mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-[#202631] mb-3">{value.title}</h3>
                    <p className="text-sm text-[#697386] leading-relaxed">{value.desc}</p>
                  </div>
                </ClientMotionDiv>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#C47B48]">
        <div className="container mx-auto px-5 md:px-8 relative z-10 text-center">
          <div className="max-w-3xl mx-auto reveal">
            <h2 className="mb-5 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.035em] text-white">Want to work with us?</h2>
            <p className="mb-8 text-lg leading-8 text-white/85">Tell us what you are building. We will help shape the practical next step.</p>
            <PrimaryLink href="/contact" icon={ArrowRight}>Start a Project</PrimaryLink>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
