// Used by the pages and by the build step that writes one HTML file per route.
export const PAGE_META = {
  "/artigos": {
    title: "Artigos | Nei Girão",
    description: "Artigos sobre Product Management, Observabilidade, Produtos Digitais e carreira em tecnologia por Nei Girão.",
  },
  "/contato": {
    title: "Contato - Nei Girão | Product Manager",
    description: "Entre em contato com Nei Girão para projetos, parcerias e oportunidades em Product Management e Observabilidade. Rio de Janeiro, Brasil.",
  },
  "/lab": {
    title: "Lab · Nei Girão",
    description: "Estudos pessoais e produtos construídos fora do horário de trabalho. Cada um com uma tese clara.",
  },
  "/sobre": {
    title: "Sobre Nei Girão - Product Manager | Observabilidade",
    description: "Conheça Nei Girão: Product Manager com +15 anos liderando produtos digitais em Icatu Seguros, Oi, TIM e Globo. Expert em Dynatrace, Grafana e Azure Monitor.",
    ogType: "profile",
  },
  "/projeto/nei-girao-meu-tim-app-tim": {
    title: "Case: Meu TIM — como levar a nota de um app de 1,5 para 4,5 estrelas | Nei Girão",
    description: "Como liderei a Performance Digital do app Meu TIM: estabilidade antes de novas funções, releases com critério e as avaliações das lojas no backlog. Nota de 1,5 para 4,5.",
    ogType: "article",
  },
  "/projeto/minha-oi-app-nei-girao": {
    title: "Case: Minha Oi — digitalizar o atendimento e cortar 40% dos custos | Nei Girão",
    description: "Como liderei a digitalização do atendimento da Oi: app Minha Oi, Joice, WhatsApp, chat e redes sociais trabalhando como um só canal. −40% de custos operacionais e +10% de satisfação.",
    ogType: "article",
  },
  "/projeto/nei-girao-observabilidade-icatu": {
    title: "Case: criando a área de Observabilidade da Icatu Seguros — Dynatrace, Grafana e release | Nei Girão",
    description: "Como estruturei a área de Observabilidade, Release e Delivery da Icatu Seguros: dashboards no Grafana com dados em tempo real do Application Insights e uma métrica única de disponibilidade das aplicações.",
    ogType: "article",
  },
  "/projeto/nei-girao-ecommerce-previdencia-privada": {
    title: "Case: ecommerce de Previdência Privada da Icatu — jornada digital de ponta a ponta | Nei Girão",
    description: "Como desenhei a jornada digital de Previdência Privada da Icatu: decisões de produto para um produto de decisão longa, linguagem clara e funil instrumentado.",
    ogType: "article",
  },
  "/projeto/ecommerce-seguro-de-vida-nei-girao": {
    title: "Case: ecommerce de Seguro de Vida da Icatu — +15% de conversão online | Nei Girão",
    description: "Como levei a venda de seguro de vida da Icatu para uma jornada 100% digital: discovery, decisões de produto, observabilidade e +15% de conversão online.",
    ogType: "article",
  },
  "/lab/curso-google-analytics-alura": {
    title: "Curso de Google Analytics na Alura: como ensinei o básico com algo a mais | Nei Girão",
    description: "Como criei e gravei o curso Google Analytics: Medindo o sucesso do seu site, na Alura, em 2017: roteiro, um e-commerce real como exemplo e aulas curtas com exercícios.",
    ogType: "article",
  },
  "/lab/lendas-do-flu": {
    title: "Lendas do Flu: quiz do Fluminense, dados e vibe code | Case · Nei Girão",
    description: "Case de produto de Nei Girão, Product Manager: o Lendas do Flu, quiz do Fluminense feito com vibe code, React e Supabase. Dados, especiais, admin, monitoramento e um servidor MCP.",
    ogImage: "https://lendasdoflu.com/1-og-lendas.png",
    ogType: "article",
  },
  "/lab/pile-of-books": {
    title: "Pile of Books: app de estante de livros, HQs e mangás grátis | Nei Girão",
    description: "Estante grátis de livros, HQs e mangás para iPhone e web: diário de leitura, estatísticas de verdade e retrospectiva. Da ideia à App Store em 26 dias.",
    ogImage: "/lab/pile-of-books/og.png",
    ogType: "article",
  },
  "/lab/rep-up": {
    title: "Rep Up: app de musculação grátis para iPhone, offline e sem anúncios | Nei Girão",
    description: "Rep Up é um app de treino grátis para iPhone: monta o treino em duas perguntas, ensina 876 exercícios e funciona sem internet. Veja como foi criado e aprovado na App Store.",
    ogImage: "/lab/rep-up/og.png",
    ogType: "article",
  },
} as const;
