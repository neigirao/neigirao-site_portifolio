import { BASE_URL } from "./constants";

// One identity for every page; the @id lets search engines merge the mentions.
export const PERSON = {
  "@type": "Person",
  "@id": `${BASE_URL}/#person`,
  name: "Nei Girão",
  jobTitle: "Product Manager",
  url: `${BASE_URL}/`,
  description:
    "Product Manager com +15 anos de experiência em produtos digitais, observabilidade e customer experience em Icatu, Oi, TIM e Globo.",
  address: { "@type": "PostalAddress", addressLocality: "Rio de Janeiro", addressCountry: "BR" },
  sameAs: [
    "https://www.linkedin.com/in/neigirao/",
    "https://github.com/neigirao",
    "https://cursos.alura.com.br/user/neigirao",
  ],
};
