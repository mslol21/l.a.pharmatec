import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import TargetAudience from "@/components/site/TargetAudience";
import About from "@/components/site/About";
import ScientificAuthority from "@/components/site/ScientificAuthority";
import Founders from "@/components/site/Founders";
import OneHealth from "@/components/site/OneHealth";
import Services from "@/components/site/Services";
import Research from "@/components/site/Research";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import { FAQ, SEO_GRAPH } from "@/lib/seo";
import { ChevronDown } from "lucide-react";

const Index = () => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SEO_GRAPH).replace(/</g, "\\u003c") }} />
      <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <ScientificAuthority />
      <Services />
      <TargetAudience />
      <Research />
      <Founders />
      <OneHealth />
      <section id="perguntas" className="section-padding bg-background">
        <div className="container-wide max-w-4xl">
          <div className="eyebrow">Dúvidas frequentes</div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-8">Ensaios laboratoriais e P&amp;D</h2>
          <div className="divide-y divide-border border-y border-border">
            {FAQ.map(({ question, answer }) => (
              <details key={question} className="group py-5">
                <summary className="flex list-none cursor-pointer items-center justify-between gap-4 font-semibold text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown aria-hidden="true" className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-4 leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
          <a href="#contato" className="mt-8 inline-flex text-primary font-semibold underline underline-offset-4">Falar com a equipe científica</a>
        </div>
      </section>
      <Contact />
      <Footer />
    </main>
    </>
  );
};

export default Index;
