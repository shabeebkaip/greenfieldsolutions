import Hero from "@/sections/hero/Hero";
import { IntegratedSolutions } from "@/sections/solutions/IntegratedSolutions";
import { Industries } from "@/sections/industries/Industries";
import { Partners } from "@/sections/partners/Partners";
import { DeliveryLifecycle } from "@/sections/lifecycle/DeliveryLifecycle";
import { CompanyProfile } from "@/sections/company/CompanyProfile";
import { CTASection } from "@/sections/cta/CTASection";
import { Footer } from "@/sections/footer/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <div id="about"><CompanyProfile /></div>
      <div id="solutions"><IntegratedSolutions /></div>
      <div id="industries"><Industries /></div>
      <Partners />
      <DeliveryLifecycle />
      <div id="contact" data-theme="dark"><CTASection /></div>
      <div data-theme="dark"><Footer /></div>
    </>
  );
}
