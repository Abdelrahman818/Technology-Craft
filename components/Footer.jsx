import { Link } from "../app/router";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#202631] py-14 text-white">
      <div className="container mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1 shadow-sm">
                <Image src="/favicon.ico?v=2" alt="" width={40} height={40} className="rounded-md" />
              </span>
              <span className="text-lg font-bold tracking-tight">Technology Craft</span>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#C9CDD4]">Practical technology solutions, custom software, and reliable IT services for businesses that want to work smarter and operate better.</p>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Services</h4>
            <ul className="space-y-2 text-sm text-[#C9CDD4]">
              <li><Link href="/services/service-info/web-dev" className="hover:text-[#D69A71] transition-colors" text="Web Development" /></li>
              <li><Link href="/services/service-info/mobile-dev" className="hover:text-[#D69A71] transition-colors" text="Mobile Applications" /></li>
              <li><Link href="/services/service-info/web-designs" className="hover:text-[#D69A71] transition-colors" text="UX / UI Design" /></li>
              <li><Link href="/services/service-info/graphic-designs" className="hover:text-[#D69A71] transition-colors" text="Graphic & Motion Design" /></li>
              <li><Link href="/services/service-info/marketing" className="hover:text-[#D69A71] transition-colors" text="Marketing" /></li>
              <li><Link href="/services/service-info/it" className="hover:text-[#D69A71] transition-colors" text="IT Solutions" /></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Company</h4>
            <ul className="space-y-2 text-sm text-[#C9CDD4]">
              <li><Link href="/about" className="hover:text-[#D69A71] transition-colors" text="About Us" /></li>
              <li><Link href="/services" className="hover:text-[#D69A71] transition-colors" text="Services" /></li>
              <li><Link href="/projects" className="hover:text-[#D69A71] transition-colors" text="Our Work" /></li>
              <li><Link href="/contact" className="hover:text-[#D69A71] transition-colors" text="Contact" /></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Contact</h4>
            <ul className="space-y-2 text-sm text-[#C9CDD4]">
              <li><Link href="mailto:contact@technology-craft.com" className="hover:text-[#D69A71] transition-colors" text="contact@technology-craft.com" /></li>
              <li><Link href="tel:+0201042268123" className="hover:text-[#D69A71] transition-colors" text="+02 0104 226 8123" /></li>
              <li><Link href="https://wa.me/201042268123" className="hover:text-[#D69A71] transition-colors" text="WhatsApp" /></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#AEB4BF]">
          <p>© {new Date().getFullYear()} Technology Craft. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-slate-400 transition-colors" text="Terms of Service" />
          </div>
        </div>

      </div>
    </footer>
  )
}
