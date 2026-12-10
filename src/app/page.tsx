import Masthead from "@/components/Masthead";
import Ticker from "@/components/Ticker";
import Hero from "@/components/Hero";
import Catalogue from "@/components/Catalogue";
import Phooldei from "@/components/Phooldei";
import Craft from "@/components/Craft";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <main className="grain min-h-screen overflow-x-clip">
      <Masthead />
      <Ticker />
      <Hero />
      <Catalogue />
      <Phooldei />
      <Craft />
      <SiteFooter />
    </main>
  );
}
