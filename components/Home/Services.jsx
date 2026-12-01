import Service from "../ui/service";

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-5 md:px-8">
        <div className="mb-12 max-w-[760px] reveal">
          <p className="mb-3 text-xs font-bold uppercase tracking-[.14em] text-[#C47B48]">What we do</p>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.035em] text-[#202631]">Four divisions. One practical technology partner.</h2>
          <p className="mt-5 text-lg leading-8 text-[#697386]">
            We bring software, infrastructure, growth, and design together so decisions stay connected to your business needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Service />
        </div>
      </div>
    </section>
  );
}
