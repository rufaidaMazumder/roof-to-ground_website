import Link from "next/link";
import Accordion from "./Accordion";

const steps = [
  {
    title: "Sign up with your shop details",
    text: "Click Get started and fill in your name, shop name, email, phone number, shop address and main business category.",
  },
  {
    title: "Verify your email",
    text: "We send a 6-digit code to your email. Enter it within 5 minutes to activate your account.",
  },
  {
    title: "Get approved by our team",
    text: "Our admin reviews your shop details. Once approved, your shop gets a verified badge and becomes visible to buyers.",
  },
  {
    title: "List products and get orders",
    text: "Add your materials with unit prices (per bag, ton or cft) and stock, then receive orders and bulk quote requests from your dashboard.",
  },
];

export default function StartSteps() {
  return (
    <section id="steps" className="scroll-mt-20 bg-[#FDF5F0] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold text-[#0B1F33] md:text-4xl">Steps to start selling</h2>

        <div className="mt-14 grid items-start gap-12 md:grid-cols-2">
          <div>
            <p className="text-lg leading-relaxed text-gray-700">
              Join RoofToGround and bring your shop online. Customers can find your materials,
              compare prices and order directly from you, and you manage everything from your
              seller dashboard.
            </p>
            <Link
              href="/sign-up?role=vendor"
              className="mt-8 inline-block rounded-md bg-[#E8692D] px-8 py-4 text-base font-semibold text-white shadow transition hover:bg-[#d35a20]"
            >
              Sign up now
            </Link>
          </div>

          <Accordion items={steps} numbered defaultOpen={0} />
        </div>
      </div>
    </section>
  );
}