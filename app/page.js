import NavBar from "../components/NavBar";
import Hero from "../components/Home/Hero";
import HomeServices from "../components/Home/Services";
import WhyUs from "../components/Home/WhyUs";
import Process from "../components/Home/Process";
import CTA from "../components/Home/CTA";
import Footer from "../components/Footer";
import { homeMetadata } from "../lib/pageMetadata";
import { ClientMotionDiv } from "../components/ClientMotion";

export const metadata = homeMetadata;

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <NavBar />
      <Hero />
      <section className="border-b border-[#E8E6E0] bg-[#F5F4F0] py-16 md:py-20">
        <div className="container mx-auto px-5 md:px-8">
          <ClientMotionDiv
            className="grid lg:grid-cols-[.72fr_1.28fr] gap-8 lg:gap-16 items-start"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-bold uppercase tracking-[.14em] text-[#C47B48]">A better role for technology</p>
            <div>
              <h2 className="max-w-[760px] text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.035em] text-[#202631]">Technology shouldn&apos;t complicate your business. It should make it better.</h2>
              <p className="mt-5 max-w-[720px] text-lg leading-8 text-[#697386]">Technology Craft helps businesses simplify operations, establish a clear digital presence, improve everyday workflows, and build reliable technical infrastructure. We connect the practical with the technical, then recommend what makes sense for the next stage of your business.</p>
            </div>
          </ClientMotionDiv>
        </div>
      </section>
      <HomeServices />
      <WhyUs />
      <Process />
      <section className="bg-white py-20 md:py-28">
        <div className="container mx-auto px-5 md:px-8">
          <div className="grid lg:grid-cols-[.75fr_1.25fr] gap-10 lg:gap-16">
            <ClientMotionDiv
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-3 text-xs font-bold uppercase tracking-[.14em] text-[#C47B48]">Frequently asked</p>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.035em] text-[#202631]">Useful answers before we begin.</h2>
            </ClientMotionDiv>
            <div className="divide-y divide-[#E8E6E0] border-y border-[#E8E6E0]">
              {[
                ["Can you help if we are not sure which service we need?", "Yes. Start with a conversation about the business problem, current systems, priorities, and constraints. We can then recommend the appropriate scope."],
                ["Do you work with businesses outside Egypt?", "Yes. Software, digital products, design, and digital growth work can be delivered remotely. Egypt is also the primary market for on-site IT infrastructure services."],
                ["Can you support a project after launch?", "Where an engagement includes ongoing support, we can provide maintenance, improvements, monitoring, and technical assistance after delivery."],
              ].map(([question, answer]) => (
                <ClientMotionDiv
                  key={question}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <details className="group py-6">
                    <summary className="cursor-pointer list-none pr-8 font-semibold text-[#202631]">{question}<span className="float-right text-[#C47B48]">+</span></summary>
                    <p className="mt-4 max-w-[680px] text-[15px] leading-7 text-[#697386]">{answer}</p>
                  </details>
                </ClientMotionDiv>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTA />
      <Footer />
    </main>
  );
}
