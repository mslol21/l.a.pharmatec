const base = "https://www.lapharmatec.com.br/";
const organization = base + "#organization";

export const FAQ = [
  {
    question: "Quais serviços a L.A. Pharmatec oferece?",
    answer: "A L.A. Pharmatec oferece suporte científico e consultoria em P&D, ensaios celulares para avaliação de toxicidade e segurança, ensaios microbiológicos e parasitológicos e análise de respostas imunes.",
  },
  {
    question: "Quais empresas podem solicitar ensaios laboratoriais?",
    answer: "A equipe atende indústrias farmacêuticas, empresas de cosméticos, startups de biotecnologia e grupos de pesquisa acadêmica. O escopo de cada projeto é definido em contato com a equipe.",
  },
  {
    question: "Onde fica a L.A. Pharmatec?",
    answer: "A L.A. Pharmatec está sediada no Supera Parque Tecnológico, em Ribeirão Preto, São Paulo. O endereço e os canais de atendimento estão na seção Contato.",
  },
  {
    question: "Como solicitar uma reunião técnica ou parceria científica?",
    answer: "Use o formulário de contato ou o e-mail corporativo informado no site, descrevendo a necessidade de P&D, bioensaios ou parceria científica.",
  },
];

const services = [
  ["ensaios-celulares", "Ensaios celulares para avaliação de toxicidade e segurança", "Testes in vitro para determinar o impacto de compostos sobre a viabilidade e função celular"],
  ["ensaios-microbiologicos", "Ensaios microbiológicos e parasitológicos para avaliação de eficácia e segurança", "Análise da atividade de compostos e caracterização de microrganismos e parasitas"],
  ["respostas-imunes", "Mapeamento de respostas imunes em modelos inflamatórios e infecciosos", "Caracterização imunológica completa por análise de citocinas, expressão gênica e ensaios funcionais"],
];

export const SEO_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organization,
      name: "L.A. Pharmatec",
      url: base,
      logo: base + "logo.png",
      description: "Pesquisa e desenvolvimento científico, microbiologia, parasitologia e biotecnologia.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. Dra. Nadir Águiar, 1805, Sala 204, Prédio 1, Jardim Dr. Paulo Gomes Romeo",
        addressLocality: "Ribeirão Preto",
        addressRegion: "SP",
        addressCountry: "BR",
      },
      email: "diretoria.lapharmatec@gmail.com",
      sameAs: ["https://linkedin.com/in/l-a-pharmatec-823a57321"],
    },
    {
      "@type": "WebSite",
      "@id": base + "#website",
      url: base,
      name: "L.A. Pharmatec",
      inLanguage: "pt-BR",
      publisher: { "@id": organization },
    },
    {
      "@type": "WebPage",
      "@id": base + "#webpage",
      url: base,
      name: "L.A. Pharmatec | P&D e Ensaios Laboratoriais em Ribeirão Preto",
      inLanguage: "pt-BR",
      isPartOf: { "@id": base + "#website" },
      about: { "@id": organization },
    },
    ...services.map(([id, name, description]) => ({
      "@type": "Service",
      "@id": base + "#" + id,
      name,
      description,
      url: base + "#servicos",
      provider: { "@id": organization },
    })),
  ],
};
