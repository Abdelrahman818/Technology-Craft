import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import Link from "../../app/router";

export default function CTA() {
  return (
    <section id="contact" className="bg-[#C47B48] py-16 md:py-20">
      <div className="container mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end reveal">
          <div>
            <h2 className="max-w-[760px] text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.035em] text-white">Your next business improvement could start here.</h2>
            <p className="mt-5 max-w-[620px] text-lg leading-8 text-white/85">Tell us what you&apos;re trying to achieve. We&apos;ll help you identify the right technology solution.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/contact" className="inline-flex h-[50px] items-center justify-center gap-2 rounded-[7px] bg-[#202631] px-6 text-sm font-semibold text-white">Start a Conversation <ArrowRight className="w-4 h-4" /></Link>
            <a href="https://wa.me/201042268123" target="_blank" rel="noreferrer" className="inline-flex h-[50px] items-center justify-center gap-2 rounded-[7px] border border-white/70 px-5 text-sm font-semibold text-white"><MessageCircle className="w-4 h-4" /> WhatsApp</a>
            <a href="mailto:contact@technology-craft.com" aria-label="Email Technology Craft" className="inline-flex h-[50px] items-center justify-center rounded-[7px] border border-white/70 px-4 text-white"><Mail className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
