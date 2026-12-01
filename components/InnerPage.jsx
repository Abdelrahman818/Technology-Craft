import NavBar from "./NavBar";
import Footer from "./Footer";

export function PageShell({ children, withFooter = true }) {
  return (
    <main className="min-h-screen overflow-hidden">
      <NavBar />
      {children}
      {withFooter && <Footer />}
    </main>
  );
}

export function AmbientGlow() {
  return (
    <>
      <div className="absolute top-24 -left-32 w-96 h-96 bg-blue-600/20 rounded-full mix-blend-screen animate-glow pointer-events-none" />
      <div className="absolute top-40 -right-32 w-96 h-96 bg-cyan-500/20 rounded-full mix-blend-screen animate-glow pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[420px] bg-blue-900/10 rounded-[100%] blur-[80px] pointer-events-none" />
    </>
  );
}

export function PageHero({ eyebrow, title, children, icon: Icon, meta }) {
  return (
    <section className="relative pt-32 pb-16 md:pt-44 md:pb-20 overflow-hidden bg-[#F5F4F0]">
      <div className="container mx-auto px-5 md:px-8 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-[#C47B48] mb-6 reveal">
            {Icon && <Icon className="w-4 h-4" />}
            {eyebrow}
          </div>
          <h1 className="text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.04] tracking-[-0.045em] text-[#202631] reveal delay-100">
            {title}
          </h1>
          {children && (
            <p className="mt-7 text-lg md:text-xl text-[#697386] max-w-2xl leading-relaxed reveal delay-200">
              {children}
            </p>
          )}
          {meta && <div className="mt-6 text-sm text-slate-500 font-mono reveal delay-300">{meta}</div>}
        </div>
      </div>
    </section>
  );
}

export function SectionIntro({ eyebrow, title, children, centered = false }) {
  return (
    <div className={`${centered ? "text-center mx-auto" : ""} max-w-3xl mb-12 md:mb-16 reveal`}>
      <div className="mb-3 text-xs font-bold uppercase tracking-[.14em] text-[#C47B48]">{eyebrow}</div>
      <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.035em] text-[#202631]">{title}</h2>
      {children && <p className="mt-5 text-[17px] text-[#697386] leading-8">{children}</p>}
    </div>
  );
}

export function PrimaryLink({ href, children, icon: Icon }) {
  return (
    <a
      href={href}
      className="inline-flex h-[50px] items-center justify-center gap-2 rounded-[7px] bg-[#C47B48] px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#A9663A]"
    >
      {children}
      {Icon && <Icon className="w-5 h-5" />}
    </a>
  );
}

export function GhostLink({ href, children }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center px-7 py-3.5 rounded-full glass-panel hover:bg-white/5 text-white font-medium transition-all"
    >
      {children}
    </a>
  );
}
