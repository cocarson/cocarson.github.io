// Copy and links for the home page. Edit here, not in the templates.
export const site = {
  name: 'Carson Covell',
  title: 'Carson Covell',
  role: 'Senior Staff Software Engineer at Mailchimp',
  url: 'https://carsoncovell.com/',
  description:
    'Carson Covell is a Senior Staff Software Engineer at Mailchimp. He lives in Dillon, Colorado, and spends his time off taking photographs and riding mountain bikes.',
  // Profiles that are also Carson (schema.org sameAs).
  sameAs: ['https://github.com/cocarson', 'https://www.linkedin.com/in/carson-covell-4b966082/'],
  about: [
    'I work as a Senior Staff Software Engineer at Mailchimp. I have a passion for crafting experiences that help people. Outside of work I pursue photography, mountain bike racing, and time with my family.',
  ],
  links: [
    { label: 'Blog', href: '/blog/' },
    { label: 'GitHub', href: 'https://github.com/cocarson' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/carson-covell-4b966082/' },
    { label: 'Email', href: 'mailto:hello@carsoncovell.com' },
  ],
};

export const person = {
  '@type': 'Person',
  name: site.name,
  url: site.url,
  jobTitle: 'Senior Staff Software Engineer',
  worksFor: { '@type': 'Organization', name: 'Mailchimp' },
  address: { '@type': 'PostalAddress', addressLocality: 'Dillon', addressRegion: 'CO', addressCountry: 'US' },
  sameAs: site.sameAs,
};
