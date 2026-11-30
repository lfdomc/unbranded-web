import { homeLd, JsonLd } from "@/lib/jsonld";
import { languageAlternates } from "@/lib/site";

export const metadata = { alternates: { canonical: "/", languages: languageAlternates("/") } };
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Intelligence from "@/components/Intelligence";
import ClientsRing from "@/components/ClientsRing";
import Plans from "@/components/Plans";
import Faq from "@/components/Faq";
import Closing from "@/components/Closing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <JsonLd data={homeLd()} />
      <Hero />
      <Manifesto />
      <Services />
      <Projects />
      <Intelligence />
      <ClientsRing />
      <Plans />
      <Faq />
      <Closing />
      <Footer />
    </>
  );
}
