import Link from "next/link";
import { ArrowRight } from "lucide-react";

const stats = [
  { value: "0৳", label: "Registration fee" },
  { value: "4", label: "Simple steps to start" },
  { value: "24/7", label: "Online storefront" },
];

export default function SellHero() {
  return (
    <section
      className="text-white"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(11,31,51,0.9) 0%, rgba(11,31,51,0.55) 45%, rgba(11,31,51,0.05) 100%), url('/sell-hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "right center",
      }}
    >
      <div className="mx-auto flex min-h-[620px] max-w-6xl flex-col justify-center px-6 py-20">
        <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-[11px] tracking-wide">
          <span className="mr-1 text-[#E8692D]">●</span> SELL ON ROOFTOGROUND
        </span>

        {/* big glowing headline, like Daraz */}
        <h1
          className="mt-6 max-w-2xl text-5xl font-extrabold uppercase leading-[1.05] tracking-tight md:text-7xl"
          style={{ textShadow: "0 0 18px rgba(232,105,45,0.85), 0 0 3px rgba(232,105,45,0.9)" }}
        >
          Grow your business with us!
        </h1>

        <p className="mt-6 max-w-lg text-lg text-gray-200">
          Sell cement, rods, bricks and other building materials to homeowners, contractors and
          engineers across Bangladesh.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            href="/sign-up?role=vendor"
            className="inline-flex items-center gap-2 rounded-md bg-[#E8692D] px-8 py-4 text-base font-semibold shadow-lg transition hover:bg-[#d35a20]"
          >
            Get started <ArrowRight className="h-5 w-5" />
          </Link>
          <Link href="/sign-in?role=vendor" className="text-sm text-gray-200 hover:text-white">
            Already a seller? <span className="font-semibold underline">Sign in</span>
          </Link>
        </div>

        {/* highlights along the bottom */}
        <div className="mt-14 flex flex-wrap items-center gap-8">
          {stats.map((s, i) => (
            <div key={s.label} className="flex items-center gap-8">
              {i > 0 && <span className="h-12 w-px bg-white/40" />}
              <div>
                <p className="text-4xl font-extrabold md:text-5xl">{s.value}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-gray-300">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}