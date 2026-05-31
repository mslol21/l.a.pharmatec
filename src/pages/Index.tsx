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
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>L.A. Pharmatec | Inovação em P&D para Indústrias Farmacêuticas e Cosméticas</title>
        <meta name="description" content="Especialistas em P&D, microbiologia e ensaios laboratoriais para acelerar o desenvolvimento de produtos farmacêuticos, cosméticos e biotecnológicos." />
        <meta property="og:title" content="L.A. Pharmatec | Inovação em P&D para Indústrias Farmacêuticas e Cosméticas" />
        <meta property="og:description" content="Especialistas em P&D, microbiologia e ensaios laboratoriais para acelerar o desenvolvimento de produtos farmacêuticos, cosméticos e biotecnológicos." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.lapharmatec.com.br" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="keywords" content="P&D farmacêutico, desenvolvimento cosmético, microbiologia, ensaios laboratoriais, biotecnologia, consultoria científica, One Health" />
        <link rel="canonical" href="https://www.lapharmatec.com.br" />
      </Helmet>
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
      <Contact />
      <Footer />
    </main>
    </>
  );
};

export default Index;
