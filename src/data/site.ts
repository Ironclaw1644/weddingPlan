// Business facts used across the site.
export const site = {
  name: 'Forrester Fields',
  fullName: 'Forrester Fields Wedding Planning & Coordination',
  email: 'forresterfields25@gmail.com',
  url: 'https://forresterfields.com',
  place: 'Loganville, GA',
  facebook: 'https://www.facebook.com/527402967124747',
  instagram: 'https://www.instagram.com/forresterfields/',
} as const;
export const vision = 'At Forrester Fields, we believe that every wedding should be a unique and unforgettable event. As a dedicated Day Of Wedding Coordinator and Month of Wedding Coordinator, we have the experience to navigate the unpredictability of weather and unforeseen circumstances to ensure a beautiful day regardless of the challenges. We welcome new ideas for ceremonies, receptions, and details that align with our clients’ needs and personality. Through various in-person meetings, online communication, and multiple site visits to your venue, our wedding coordination services will help turn your vision into reality. Let’s set up a time to chat and see if we are a fit for your wedding planning needs.';
export const crumbs = (name: string, path: string) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://forresterfields.com/' }, { '@type': 'ListItem', position: 2, name, item: 'https://forresterfields.com' + path }] });
export const faqSchema = (items: { q: string; a: string }[]) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
