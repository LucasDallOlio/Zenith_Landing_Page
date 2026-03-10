import Feature02 from "@/components/shadcn-space/blocks/feature-02";
import Footer from "@/components/shadcn-space/blocks/footer-02/footer";
import AgencyHeroSection from "@/components/shadcn-space/blocks/hero-01";
import Pricing from "@/components/shadcn-space/blocks/pricing-02/pricing";

import Testimonial01 from "@/components/shadcn-space/blocks/testimonial-02";



export default function Home() {
  return (
    <>
      <AgencyHeroSection/>
      <Feature02/>
      <Testimonial01/>
      <Pricing/>
      <Footer/>
    </>
  );
}
