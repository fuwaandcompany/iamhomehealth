import { faqs } from '@/data/faqs';
import { serviceAreas } from '@/data/serviceAreas';

const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalOrganization',
  '@id': 'https://iamhomecare.com/#organization',
  name: 'IAM Home Health Care Services LLC',
  description:
    'Licensed home health care agency (RSA-02989) providing skilled nursing, therapy, personal care, and veteran-owned services across Prince George\'s and Montgomery Counties in Maryland.',
  url: 'https://iamhomecare.com',
  telephone: '+1-301-535-1344',
  email: 'info@iamhomecare.com',
  logo: 'https://iamhomecare.com/images/iamlogo.png',
  image: 'https://iamhomecare.com/images/hero-bg-fallback.jpg',
  foundingDate: '2015',
  medicalSpecialty: ['HomeCare', 'Nursing', 'Rehabilitation'],
  areaServed: serviceAreas.map((area) => ({
    '@type': 'City',
    name: `${area.city}, ${area.county}`,
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'MD',
      addressCountry: 'US',
    },
  })),
  address: {
    '@type': 'PostalAddress',
    streetAddress: '14201 Laurel Park Drive #118',
    addressLocality: 'Laurel',
    addressRegion: 'MD',
    postalCode: '20707',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 39.0852829,
    longitude: -76.8729646,
  },
  sameAs: ['https://iamhomecare.com'],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '17:00',
    },
  ],
  makesOffer: [
    'Skilled Nursing Care',
    'Medication Management',
    'Physical Therapy',
    'Occupational Therapy',
    'Speech Therapy',
    'Personal Care',
    'Echocardiogram',
    'Non-medical Emergency Transportation',
  ].map((service) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: service,
      areaServed: 'Prince George\'s County, MD',
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: 'https://iamhomecare.com#contact',
      availableLanguage: ['English'],
    },
  })),
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
