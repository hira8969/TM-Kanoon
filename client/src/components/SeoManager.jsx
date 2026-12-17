import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FAQS } from '../data/faqs';

const SITE_URL = 'https://www.tmkanoon.com';
const DEFAULT_IMAGE = `${SITE_URL}/images/hero-home.jpg`;

const ROUTE_META = {
  '/': {
    title: 'TM Kanoon — Trademark Registration & Protection in India',
    description:
      'TM Kanoon provides trademark search, registration, objection reply, opposition, hearing, and renewal services for startups, MSMEs, and businesses across India.',
    image: `${SITE_URL}/images/hero-home.jpg`,
    breadcrumbName: 'Home',
  },
  '/services': {
    title: 'Trademark Services & Pricing | TM Kanoon',
    description:
      'Explore TM Kanoon trademark services in India: comprehensive clearance search, TM-A filing, examination objection reply, opposition, hearings, and 10-year renewals.',
    image: `${SITE_URL}/images/hero-services.jpg`,
    breadcrumbName: 'Services',
  },
  '/about': {
    title: 'About TM Kanoon | Trademark & Brand Protection Practice',
    description:
      'Learn about TM Kanoon, our Bhubaneswar chambers, and our structured approach to trademark registration and brand protection for Indian enterprises.',
    image: `${SITE_URL}/images/hero-about.jpg`,
    breadcrumbName: 'About Us',
  },
  '/process': {
    title: 'Trademark Registration Process in India | TM Kanoon',
    description:
      'Step-by-step guide to trademark registration before the Indian Trade Marks Registry: clearance search, TM-A filing, examination, journal publication, and registration.',
    image: `${SITE_URL}/images/hero-process.jpg`,
    breadcrumbName: 'Process',
  },
  '/faq': {
    title: 'Trademark Registration FAQs | TM Kanoon',
    description:
      'Answers to common questions about trademark registration in India, Nice classes, ™ vs ® symbols, examination objections, timelines, and renewals.',
    image: `${SITE_URL}/images/hero-home.jpg`,
    breadcrumbName: 'FAQ',
  },
  '/contact': {
    title: 'Contact Our Chambers | TM Kanoon Bhubaneswar',
    description:
      'Reach TM Kanoon chambers in Kharavela Nagar, Bhubaneswar by phone (+91 83398 88868) or email (support@tmkanoon.com) for trademark filing and consultation.',
    image: `${SITE_URL}/images/hero-contact.jpg`,
    breadcrumbName: 'Contact',
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions | TM Kanoon',
    description: 'Terms and conditions governing the use of TM Kanoon website and trademark filing services.',
    image: DEFAULT_IMAGE,
    breadcrumbName: 'Terms & Conditions',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | TM Kanoon',
    description: 'Privacy policy explaining how TM Kanoon handles client contact details, trademark documents, and confidentiality.',
    image: DEFAULT_IMAGE,
    breadcrumbName: 'Privacy Policy',
  },
  '/refund-policy': {
    title: 'Refund Policy | TM Kanoon',
    description: 'Refund and cancellation policy for TM Kanoon professional trademark services and statutory IP India fees.',
    image: DEFAULT_IMAGE,
    breadcrumbName: 'Refund Policy',
  },
  '/disclaimer': {
    title: 'Legal Disclaimer | TM Kanoon',
    description: 'Legal disclaimer regarding informational content, Bar Council compliance, and client-attorney engagement at TM Kanoon.',
    image: DEFAULT_IMAGE,
    breadcrumbName: 'Disclaimer',
  },
};

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function buildRouteJsonLd(pathname, meta, canonicalUrl) {
  const graph = [];

  if (pathname !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: meta.breadcrumbName, item: canonicalUrl },
      ],
    });
  }

  if (pathname === '/faq') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  if (pathname === '/contact') {
    graph.push({
      '@type': 'ContactPage',
      name: meta.title,
      url: canonicalUrl,
      mainEntity: { '@id': `${SITE_URL}/#organization` },
    });
  }

  return graph.length > 0 ? { '@context': 'https://schema.org', '@graph': graph } : null;
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const meta = ROUTE_META[normalizedPath] || ROUTE_META['/'];
    const canonicalUrl = normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;

    document.title = meta.title;
    upsertLink('canonical', canonicalUrl);

    upsertMeta('meta[name="description"]', { name: 'description', content: meta.description });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: meta.title });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: meta.description });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: meta.image });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: meta.title });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: meta.description });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: meta.image });

    const existingScript = document.head.querySelector('script[data-seo-route="true"]');
    if (existingScript) {
      existingScript.remove();
    }

    const routeJsonLd = buildRouteJsonLd(normalizedPath, meta, canonicalUrl);
    if (routeJsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-route', 'true');
      script.textContent = JSON.stringify(routeJsonLd);
      document.head.appendChild(script);
    }
  }, [pathname]);

  return null;
}
