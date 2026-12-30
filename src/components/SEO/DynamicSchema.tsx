/**
 * DynamicSchema - Schema.org JSON-LD Generator
 * 
 * Gera schemas dinâmicos baseados em dados do banco:
 * - Person schema com experiências e educação
 * - FAQPage schema
 * - WebSite schema
 * - ItemList schema para experiências e projetos
 */

import { useExperiences, useSkills, useEducation, useProjects, useFAQs } from "@/hooks/usePortfolioData";
import { BASE_URL } from "@/config/constants";
import { PERSON } from "@/config/person";

interface SchemaProps {
  baseUrl?: string;
}

export function DynamicSchema({ baseUrl = BASE_URL }: SchemaProps) {
  const { experiences } = useExperiences();
  const { skills } = useSkills();
  const { education } = useEducation();
  const { projects } = useProjects();
  const { faqs } = useFAQs();

  // Build Person schema with dynamic data
  const personSchema = {
    "@context": "https://schema.org",
    ...PERSON,
    "email": "neigirao@gmail.com",
    "telephone": "+5521989921711",
    "alumniOf": education.map(edu => ({
      "@type": "EducationalOrganization",
      "name": edu.institution,
      "description": edu.degree
    })),
    "worksFor": experiences.length > 0 ? {
      "@type": "Organization",
      "name": experiences[0].company
    } : undefined,
    "hasOccupation": {
      "@type": "Occupation",
      "name": PERSON.jobTitle,
      "skills": skills.map(s => s.name).join(", "),
      "occupationLocation": {
        "@type": "City",
        "name": "Rio de Janeiro"
      }
    },
    "knowsAbout": skills.map(s => s.name)
  };

  // Build WebSite schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Nei Girão",
    "url": baseUrl,
    "description": "Portfolio profissional de Nei Girão, Product Manager, produtos digitais e observabilidade",
    "author": { "@id": PERSON["@id"] }
  };

  // Build ItemList schema for Experiences
  const experienceListSchema = experiences.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Experiências Profissionais de Nei Girão",
    "description": "Lista de experiências profissionais de Nei Girão como Product Manager",
    "numberOfItems": experiences.length,
    "itemListElement": experiences.map((exp, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": `${exp.role} - ${exp.company}`,
      "url": exp.slug ? `${baseUrl}/experiencia/${exp.slug}` : baseUrl
    }))
  } : null;

  // Build ItemList schema for Projects
  const projectListSchema = projects.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Projetos de Nei Girão",
    "description": "Principais projetos desenvolvidos por Nei Girão como Product Manager",
    "numberOfItems": projects.length,
    "itemListElement": projects.map((proj, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": proj.title,
      "url": proj.slug ? `${baseUrl}/projeto/${proj.slug}` : baseUrl
    }))
  } : null;

  // Build FAQPage schema
  const faqSchema = faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer?.replace(/<[^>]*>/g, '') || ''
      }
    }))
  } : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      {experienceListSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(experienceListSchema) }}
        />
      )}
      {projectListSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(projectListSchema) }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}

