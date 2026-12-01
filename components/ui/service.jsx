'use client';

import { Code, Smartphone, Terminal, Megaphone, Layers, Monitor, PenTool, Network } from "lucide-react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ClientMotionDiv } from "../ClientMotion";

const services = [
  { icon: Code, title: "Software & Digital Products", desc: "Websites, business systems, mobile apps, and desktop software built around how your company works.", items: ["Websites & e-commerce", "CRM, ERP & custom systems", "Mobile & desktop applications"], link: "/services" },
  { icon: Network, title: "IT & Infrastructure", desc: "Reliable support and infrastructure for day-to-day operations, from networks to connected security systems.", items: ["IT support & maintenance", "Networks, servers & CCTV", "Access control solutions"], link: "/services/service-info/it" },
  { icon: Megaphone, title: "Digital Growth", desc: "Practical digital strategy that connects your presence, content, campaigns, and business goals.", items: ["Digital marketing", "Social media management", "Digital strategy"], link: "/services/service-info/marketing" },
  { icon: PenTool, title: "Design & Creative", desc: "Clear, consistent visual experiences that help people understand your brand and use your products.", items: ["UI/UX design", "Branding & graphic design", "Visual content"], link: "/services/service-info/web-designs" },
];

export default function Service() {
  return (
    <>
      {services.map((service, i) => (
        <ClientMotionDiv
          key={service.title}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href={service.link}
            className="group flex min-h-[330px] flex-col rounded-[12px] border border-[#E8E6E0] bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#C9C4BA]"
          >
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-[8px] bg-[#F1DED0] text-[#C47B48]">
              <service.icon className="w-6 h-6" />
            </div>
            <h3 className="text-[21px] font-bold leading-tight text-[#202631]">{service.title}</h3>
            <p className="mt-3 text-[15px] leading-6 text-[#697386]">{service.desc}</p>
            <ul className="mt-5 space-y-2 text-sm text-[#202631]">
              {service.items.map((item) => <li key={item} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C47B48]" />{item}</li>)}
            </ul>
            <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-[#202631]">Explore division <ArrowUpRight className="w-4 h-4 text-[#C47B48]" /></span>
          </Link>
        </ClientMotionDiv>
      ))}
    </>
  )
}
