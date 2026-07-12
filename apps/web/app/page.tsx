import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import TrustBar from "@/components/site/TrustBar";
import About from "@/components/site/About";
import Tokenomics from "@/components/site/Tokenomics";
import Roadmap from "@/components/site/Roadmap";
import Community from "@/components/site/Community";
import FAQ from "@/components/site/FAQ";
import Footer from "@/components/site/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main id="content">
        <Hero />
        <TrustBar />
        <About />
        <Tokenomics />
        <Roadmap />
        <Community />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
