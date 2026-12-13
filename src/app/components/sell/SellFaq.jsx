import Accordion from "./Accordion";

const faqs = [
  {
    title: "Is it free to register as a seller?",
    text: "Yes. Creating a seller account on RoofToGround is free.",
  },
  {
    title: "Who can sell on RoofToGround?",
    text: "Any shop or supplier of construction materials in Bangladesh with a valid email, phone number and shop address.",
  },
  {
    title: "How does seller approval work?",
    text: "After you verify your email, our admin reviews your shop details. Approved shops get a verified badge and their products become visible to buyers.",
  },
  {
    title: "How do I get paid?",
    text: "Customers pay online through SSLCommerz. The payment status of every order is shown in your seller dashboard.",
  },
  {
    title: "Can I reply to bulk quote requests?",
    text: "Yes. When a customer sends a list of materials, you can reply with your price, and the customer can accept your offer.",
  },
];

export default function SellFaq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-[#F5F7F9] py-20">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-center text-3xl font-bold text-[#0B1F33] md:text-4xl">
          Frequently asked questions
        </h2>
        <div className="mt-12">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
}