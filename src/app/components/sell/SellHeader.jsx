import Link from "next/link";
import Logo from "@/app/components/Logo";

export default function SellHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="rounded bg-[#E8692D]/10 px-2 py-0.5 text-xs font-semibold text-[#E8692D]">
            Seller Centre
          </span>
        </div>
        <nav className="flex items-center gap-6 text-sm text-[#0B1F33]">
          <a href="#benefits" className="hidden hover:text-[#E8692D] md:inline">Benefits</a>
          <a href="#steps" className="hidden hover:text-[#E8692D] md:inline">How it works</a>
          <a href="#faq" className="hidden hover:text-[#E8692D] md:inline">FAQ</a>
          <Link href="/" className="font-medium hover:text-[#E8692D]">← Back to shopping</Link>
        </nav>
      </div>
    </header>
  );
}