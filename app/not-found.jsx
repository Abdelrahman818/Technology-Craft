"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { AmbientGlow, PageShell } from "../components/InnerPage";

export default function NotFound() {
  return (
    <PageShell withFooter={false}>
      <section className="relative min-h-screen flex items-center justify-center px-5 pt-24 text-center overflow-hidden bg-[#F5F4F0]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative z-10 max-w-xl flex flex-col items-center"
        >
          <div className="font-mono text-7xl md:text-9xl font-semibold tracking-[-0.08em] text-[#C47B48] select-none">
            404
          </div>
          <h1 className="mt-4 text-3xl md:text-5xl font-bold text-[#202631] tracking-tight">Page not found</h1>
          <p className="mt-4 text-[#697386] leading-relaxed">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex h-[50px] items-center gap-2 rounded-[7px] bg-[#C47B48] px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#A9663A]"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </motion.div>
      </section>
    </PageShell>
  );
}
