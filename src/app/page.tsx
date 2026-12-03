import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import WhatIs from "@/components/sections/WhatIs";
import Features from "@/components/sections/Features";
import HowItWorks from "@/components/sections/HowItWorks";
import GetStarted from "@/components/sections/GetStarted";
import SignupSection from "@/components/sections/SignupSection";
import LiveMarket from "@/components/sections/LiveMarket";
import WhyUs from "@/components/sections/WhyUs";
import Security from "@/components/sections/Security";
import Reviews from "@/components/sections/Reviews";
import FaqSection from "@/components/sections/FaqSection";
import FinalCta from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  alternates: { canonical: "https://official-syntekai.com/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <WhatIs />
      <Features />
      <HowItWorks />
      <GetStarted />
      <SignupSection />
      <LiveMarket />
      <WhyUs />
      <Security />
      <Reviews />
      <FaqSection />
      <FinalCta />
    </>
  );
}
