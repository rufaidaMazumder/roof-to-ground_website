import { Plus } from "lucide-react";

export default function VendorBanner({ name }) {
  const firstName = (name || "").split(" ")[0];

  return (
    <section
      className="overflow-hidden rounded-2xl text-white"
      style={{
        backgroundImage:
          "linear-gradient(90deg,#0B1F33 25%,rgba(11,31,51,0.35)), url('/hero.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-2xl px-8 py-10">
        <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] tracking-wide">
          <span className="mr-1 text-[#E8692D]">●</span> VENDOR DASHBOARD
        </span>
        <h1 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
          List your construction products
          <span className="block text-[#E8692D]">and grow your business</span>
        </h1>
        <p className="mt-4 text-gray-300">
          Welcome back, {firstName}. Add your products, keep your stock up to date and reach
          builders, contractors and homeowners across Bangladesh.
        </p>
        <a
          href="#add-product"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#E8692D] px-6 py-3 text-sm font-semibold transition hover:bg-[#d35a20]"
        >
          Add new product <Plus className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}