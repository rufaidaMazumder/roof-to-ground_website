"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// orange banner near the bottom of the page
export function SellCta() {
  return (
    <section className="bg-[#E8692D] py-16 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:text-left">
        <div>
          <h2 className="text-3xl font-bold">Ready to grow your business?</h2>
          <p className="mt-2 text-white/90">Create your free seller account in a few minutes.</p>
        </div>
        <Link
          href="/sign-up?role=vendor"
          className="inline-flex items-center gap-2 rounded-md bg-white px-8 py-4 font-semibold text-[#E8692D] shadow transition hover:bg-gray-100"
        >
          Get started <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}

// floating button that appears after scrolling past the hero
export function FloatingStart() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Link
      href="/sign-up?role=vendor"
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#E8692D] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lg transition-all duration-300 hover:bg-[#d35a20] ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      Start selling <ArrowRight className="h-4 w-4" />
    </Link>
  );
}