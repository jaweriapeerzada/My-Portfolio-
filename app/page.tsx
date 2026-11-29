import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Work from "@/components/Work";
import About from "@/components/About";
import Reviews from "@/components/Reviews";
import QuoteSection from "@/components/QuoteSection";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import ChatBot from "@/components/ChatBot";
import Glitter from "@/components/Glitter";
import RevealObserver from "@/components/RevealObserver";
import JsonLd from "@/components/JsonLd";

// Re-build once a day so the footer year and sitemap date stay fresh.
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <JsonLd />
      <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <Work />
        <About />
        <Reviews />
        <QuoteSection />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
      <ChatBot />
      <Glitter />
      <RevealObserver />
    </>
  );
}
