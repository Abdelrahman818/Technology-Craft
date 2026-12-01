'use client'

import { Link } from "../app/router";
import { useState, useEffect } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";

export default function NavBar() {

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 border-b border-[#E8E6E0] py-3 backdrop-blur-lg' : 'bg-[#F5F4F0]/95 border-b border-transparent py-5 backdrop-blur-md'}`}>
      <div className="container mx-auto px-5 md:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3" text={null}>
          <Image src="/favicon.ico?v=2" alt="" width={36} height={36} className="rounded-md" />
          <span className="text-lg md:text-xl font-bold tracking-tight text-[#202631]">Technology Craft</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#697386]">
          <Link href="/" className="hover:text-[#202631] transition-colors" text="Home" />
          <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
            <button type="button" className="flex items-center gap-1.5 hover:text-[#202631] transition-colors" onClick={() => setServicesOpen(!servicesOpen)} aria-expanded={servicesOpen}>
              Services <ChevronDown className="w-4 h-4" />
            </button>
            {servicesOpen && (
              <div className="absolute left-1/2 top-full pt-4 w-[520px] -translate-x-1/2">
                <div className="rounded-[12px] border border-[#E8E6E0] bg-white p-5 shadow-[0_18px_50px_rgba(32,38,49,.12)]">
                  <div className="grid grid-cols-2 gap-5">
                    {[
                      {
                        title: "Software & Digital Products",
                        links: [
                          { label: "Website Development", href: "/services/service-info/web-dev" },
                          { label: "Mobile Applications", href: "/services/service-info/mobile-dev" },
                          { label: "Desktop Applications", href: "/services/service-info/desktop-apps" },
                        ],
                      },
                      {
                        title: "IT & Infrastructure",
                        links: [
                          { label: "All IT Services", href: "/services/service-info/it" },
                          { label: "Networking & Wi-Fi", href: "/services/service-info/it#networking" },
                          { label: "CCTV & Surveillance", href: "/services/service-info/it#cctv" },
                          { label: "Servers & Infrastructure", href: "/services/service-info/it#servers" },
                          { label: "Access Control", href: "/services/service-info/it#access-control" },
                          { label: "IT Support & Maintenance", href: "/services/service-info/it#operational-it" },
                        ],
                      },
                      {
                        title: "Digital Growth",
                        links: [
                          { label: "Digital Marketing", href: "/services/service-info/marketing" },
                          { label: "SEO", href: "/services/service-info/seo" },
                        ],
                      },
                      {
                        title: "Design & Creative",
                        links: [
                          { label: "UI/UX Design", href: "/services/service-info/web-designs" },
                          { label: "Graphic Design", href: "/services/service-info/graphic-designs" },
                        ],
                      },
                    ].map(({ title, links }) => (
                      <div key={title} className="border-l border-[#E8E6E0] pl-4 first:border-l-0 first:pl-0">
                        <div className="text-xs font-bold uppercase tracking-[.12em] text-[#202631] mb-2">{title}</div>
                        {links.map(({ label, href }) => (
                          <Link key={href} href={href} className="block py-1.5 text-sm font-medium text-[#697386] hover:text-[#C47B48]" text={label} />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          <Link href="/projects" className="hover:text-[#202631] transition-colors" text="Our Work" />
          <Link href="/about" className="hover:text-[#202631] transition-colors" text="About Us" />
          <Link href="/contact" className="hover:text-[#202631] transition-colors" text="Contact" />
        </div>
        
        <div className="hidden md:block">
          <Link href="/contact" className="inline-flex h-[46px] items-center rounded-[7px] bg-[#C47B48] px-5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#A9663A]" text="Discuss a Project" />
        </div>

        <button aria-label="Toggle navigation" className="md:hidden text-[#202631]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E8E6E0] bg-white">
          <div className="container mx-auto px-5 py-5 space-y-1">
            <Link href="/" className="block py-3 text-[#202631] font-semibold" text="Home" />
            <Link href="/services" className="block py-3 text-[#202631] font-semibold" text="Services" />
            <details className="border-t border-[#E8E6E0] py-3">
              <summary className="font-semibold text-[#202631]">IT & Infrastructure</summary>
              <div className="mt-2 space-y-1 pl-4">
                {[
                  ["All IT Services", "/services/service-info/it"],
                  ["Networking & Wi-Fi", "/services/service-info/it#networking"],
                  ["CCTV & Surveillance", "/services/service-info/it#cctv"],
                  ["Servers & Infrastructure", "/services/service-info/it#servers"],
                  ["Access Control", "/services/service-info/it#access-control"],
                  ["IT Support & Maintenance", "/services/service-info/it#operational-it"],
                ].map(([label, href]) => (
                  <Link key={href} href={href} className="block py-2 text-sm text-[#697386] hover:text-[#C47B48]" text={label} />
                ))}
              </div>
            </details>
            <Link href="/projects" className="block py-3 text-[#202631] font-semibold" text="Our Work" />
            <Link href="/about" className="block py-3 text-[#202631] font-semibold" text="About Us" />
            <Link href="/contact" className="mt-3 flex h-[48px] items-center justify-center rounded-[7px] bg-[#C47B48] text-white font-semibold" text="Discuss a Project" />
          </div>
        </div>
      )}
    </nav>
  )
}