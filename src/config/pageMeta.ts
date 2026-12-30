// Used by the pages and by the build step that writes one HTML file per route.
export const PAGE_META = {
  "/artigos": {
    title: "Artigos | Nei Girão",
    description: "Artigos sobre Product Management, Observabilidade, Produtos Digitais e carreira em tecnologia por Nei Girão.",
  },
  "/contato": {
    title: "Contato - Nei Girão | Product Manager",
    description: "Fale com Nei Girão sobre produtos digitais, observabilidade e parcerias. Rio de Janeiro, Brasil.",
  },
  "/lab": {
    title: "Lab · Nei Girão",
    description: "Estudos pessoais e produtos construídos fora do horário de trabalho. Cada um com uma tese clara.",
  },
  "/sobre": {
    title: "Sobre Nei Girão, Product Manager",
    description: "Nei Girão, Product Manager com +15 anos em produtos digitais na Icatu, Oi, TIM e Globo. Dynatrace, Grafana e Azure Monitor.",
    ogType: "profile",
  },
  "/projeto/nei-girao-meu-tim-app-tim": {
    title: "Case Meu TIM: app de 1,5 a 4,5 estrelas | Nei Girão",
    description: "Como o app Meu TIM foi de 1,5 para 4,5: estabilidade antes de novas funções, releases com critério e avaliações das lojas no backlog.",
    ogType: "article",
  },
  "/projeto/minha-oi-app-nei-girao": {
    title: "Case Minha Oi: 40% menos custo operacional | Nei Girão",
    description: "Como digitalizei o atendimento da Oi: app, Joice, WhatsApp, chat e redes como um só canal. −40% de custos e +10% de satisfação.",
    ogType: "article",
  },
  "/projeto/nei-girao-observabilidade-icatu": {
    title: "Case: Observabilidade na Icatu Seguros | Nei Girão",
    description: "Como estruturei Observabilidade, Release e Delivery na Icatu: dashboards no Grafana em tempo real e uma métrica única de disponibilidade.",
    ogType: "article",
  },
  "/projeto/nei-girao-ecommerce-previdencia-privada": {
    title: "Case: ecommerce de Previdência da Icatu | Nei Girão",
    description: "Como desenhei a jornada digital de Previdência Privada da Icatu: produto de decisão longa, linguagem clara e funil instrumentado.",
    ogType: "article",
  },
  "/projeto/ecommerce-seguro-de-vida-nei-girao": {
    title: "Case Seguro de Vida: +20% de conversão | Nei Girão",
    description: "Como levei a venda de seguro de vida da Icatu para o digital: discovery, decisões de produto, observabilidade e +20% de conversão.",
    ogType: "article",
  },
  "/lab/curso-google-analytics-alura": {
    title: "Meu curso de Google Analytics na Alura | Nei Girão",
    description: "Como criei e gravei um curso de Google Analytics na Alura em 2017: roteiro, um e-commerce real como exemplo e aulas curtas com exercícios.",
    ogType: "article",
  },
  "/lab/lendas-do-flu": {
    title: "Lendas do Flu: quiz do Fluminense | Nei Girão",
    description: "Como criei o Lendas do Flu, quiz do Fluminense feito com vibe code, React e Supabase: dados, especiais, admin e monitoramento.",
    ogImage: "https://lendasdoflu.com/1-og-lendas.png",
    ogType: "article",
  },
  "/lab/pile-of-books": {
    title: "Pile of Books: estante de livros e HQs grátis | Nei Girão",
    description: "Estante grátis de livros, HQs e mangás para iPhone e web: diário de leitura, estatísticas de verdade e retrospectiva. Da ideia à App Store em 26 dias.",
    ogImage: "/lab/pile-of-books/og.png",
    ogType: "article",
  },
  "/lab/rep-up": {
    title: "Rep Up: app de musculação grátis e offline | Nei Girão",
    description: "App de treino grátis para iPhone: monta o treino em duas perguntas, ensina 876 exercícios e funciona sem internet.",
    ogImage: "/lab/rep-up/og.png",
    ogType: "article",
  },
} as const;
