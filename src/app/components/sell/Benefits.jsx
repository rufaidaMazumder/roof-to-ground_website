import { Users, ClipboardList, Ruler, BadgeCheck, LayoutDashboard, ShieldCheck } from "lucide-react";

const benefits = [
  { icon: Users, title: "Reach serious buyers", text: "Get found by homeowners, contractors and engineers who are actively building." },
  { icon: ClipboardList, title: "Bulk quote requests", text: "Receive large orders as quote requests and reply with your best price." },
  { icon: Ruler, title: "Unit-based pricing", text: "Sell the way the trade works: per bag, per ton, per cft or per piece." },
  { icon: BadgeCheck, title: "Verified seller badge", text: "Approved shops get a badge that builds trust with new customers." },
  { icon: LayoutDashboard, title: "Simple dashboard", text: "Manage products, stock, orders and messages from one place." },
  { icon: ShieldCheck, title: "Secure payments", text: "Customers pay online through SSLCommerz, and every payment is tracked." },
];

export default function Benefits() {
  return (
    <section id="benefits" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold text-[#0B1F33] md:text-4xl">
          Why sell on RoofToGround?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-gray-500">
          Everything you need to sell building materials online, in one place.
        </p>

        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#F5F7F9]">
                <Icon className={`h-10 w-10 ${i % 2 === 0 ? "text-[#E8692D]" : "text-[#0B1F33]"}`} />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-[#0B1F33]">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm text-gray-500">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}