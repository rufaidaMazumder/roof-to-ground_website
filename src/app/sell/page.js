import SellHeader from "@/app/components/sell/SellHeader";
import SellHero from "@/app/components/sell/SellHero";
import Benefits from "@/app/components/sell/Benefits";
import StartSteps from "@/app/components/sell/StartSteps";
import SellCategories from "@/app/components/sell/SellCategories";
import SellFaq from "@/app/components/sell/SellFaq";
import { SellCta, FloatingStart } from "@/app/components/sell/SellCta";
import Footer from "@/app/components/home/Footer";

export const metadata = {
  title: "Sell on RoofToGround",
  description: "Grow your construction materials business with RoofToGround.",
};

export default function SellPage() {
  return (
    <div>
      <SellHeader />
      <SellHero />
      <Benefits />
      <StartSteps />
      <SellCategories />
      <SellFaq />
      <SellCta />
      <Footer />
      <FloatingStart />
    </div>
  );
}