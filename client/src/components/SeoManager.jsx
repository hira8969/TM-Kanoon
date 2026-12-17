import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FAQS } from '../data/faqs';
import { getClassByNumber } from '../data/trademarkClasses';
import { getBlogBySlug } from '../data/blogs';
import { initAnalytics, trackPageView } from '../utils/analytics';

const SITE_URL = 'https://www.tmkanoon.com';
const DEFAULT_IMAGE = `${SITE_URL}/images/hero-home.jpg`;

const ROUTE_META = {
  '/': {
    title: 'Trademark Registration Online in India | TM Kanoon',
    description:
      'Protect your brand with TM Kanoon. Get professional trademark registration, search, renewal, objection reply, and intellectual property assistance across India.',
    image: `${SITE_URL}/images/hero-home.jpg`,
    breadcrumbName: 'Home',
  },
  '/services': {
    title: 'Trademark Services & Practice Areas | TM Kanoon',
    description:
      'Explore TM Kanoon trademark services in India: comprehensive clearance search, TM-A filing, examination objection reply, opposition, hearings, and 10-year renewals.',
    image: `${SITE_URL}/images/hero-services.jpg`,
    breadcrumbName: 'Services',
  },
  '/trademark-registration': {
    title: 'Online Trademark Registration in India | TM Kanoon',
    description:
      'Register your brand name and logo in India. Explore trademark registration fees, required documents, Nice classes, and Form TM-A application assistance.',
    image: `${SITE_URL}/images/hero-services.jpg`,
    breadcrumbName: 'Trademark Registration',
    serviceName: 'Trademark Registration',
  },
  '/trademark-search': {
    title: 'Trademark Search India – Check Brand Name Availability | TM Kanoon',
    description:
      'Check trademark availability before registering your brand. Attorney-led phonetic, wordmark, and Vienna device search across Indian Trade Marks Registry records.',
    image: `${SITE_URL}/images/hero-services.jpg`,
    breadcrumbName: 'Trademark Search',
    serviceName: 'Trademark Search',
  },
  '/trademark-objection': {
    title: 'Trademark Objection Reply & Hearing Services | TM Kanoon',
    description:
      'Received a trademark examination report under Section 9 or 11? Get legal assistance preparing an examination reply within 30 days and Registry hearing representation.',
    image: `${SITE_URL}/images/hero-services.jpg`,
    breadcrumbName: 'Trademark Objection',
    serviceName: 'Trademark Objection & Hearing',
  },
  '/trademark-renewal': {
    title: 'Trademark Renewal Online in India (Form TM-R) | TM Kanoon',
    description:
      'Keep your registered trademark active for another 10 years. Get assistance with Form TM-R renewal, grace-period filings, and restoration in India.',
    image: `${SITE_URL}/images/hero-services.jpg`,
    breadcrumbName: 'Trademark Renewal',
    serviceName: 'Trademark Renewal',
  },
  '/trademark-assignment': {
    title: 'Trademark Assignment & Licensing Services | TM Kanoon',
    description:
      'Transfer or license your trademark legally in India with custom Assignment Deeds, Franchise Agreements, and Form TM-P recordal before the Registry.',
    image: `${SITE_URL}/images/hero-services.jpg`,
    breadcrumbName: 'Assignment & Licensing',
    serviceName: 'Trademark Assignment & Licensing',
  },
  '/brand-protection': {
    title: 'Brand Protection, Opposition & Enforcement | TM Kanoon',
    description:
      'Protect your brand from copycats with Trademark Journal watch, Notice of Opposition (Form TM-O), Cease & Desist notices, and infringement support.',
    image: `${SITE_URL}/images/hero-services.jpg`,
    breadcrumbName: 'Brand Protection',
    serviceName: 'Brand Protection & Opposition',
  },
  '/trademark-opposition': {
    title: 'Trademark Opposition & Counter-Statement (Form TM-O) | TM Kanoon',
    description:
      'File Notice of Opposition within the 4-month journal window or defend your trademark application with Counter-Statements and evidence.',
    image: `${SITE_URL}/images/hero-services.jpg`,
    breadcrumbName: 'Trademark Opposition',
    serviceName: 'Trademark Opposition',
  },
  '/trademark-status': {
    title: 'Trademark Application Status & Registry Monitoring | TM Kanoon',
    description:
      'Understand IP India trademark application stages from Formalities Check and Examination to Journal Publication and Registration.',
    image: `${SITE_URL}/images/hero-process.jpg`,
    breadcrumbName: 'Trademark Status',
  },
  '/trademark-registration-fees': {
    title: 'Trademark Registration Fees in India (2026 Guide) | TM Kanoon',
    description:
      'Official IP India e-filing fees: ₹4,500 for Individuals, Startups & MSMEs and ₹9,000 for Companies per class, plus professional filing support.',
    image: `${SITE_URL}/images/hero-pricing.jpg`,
    breadcrumbName: 'Trademark Fees',
  },
  '/logo-registration': {
    title: 'Logo & Device Mark Registration Online in India | TM Kanoon',
    description:
      'Register your business logo and visual emblem under Vienna Classification and Nice Classes before the Indian Trade Marks Registry.',
    image: `${SITE_URL}/images/hero-services.jpg`,
    breadcrumbName: 'Logo Registration',
    serviceName: 'Logo & Device Mark Registration',
  },
  '/brand-registration': {
    title: 'Brand Name Registration Online in India | TM Kanoon',
    description:
      'Protect your brand name and wordmark across India with clearance search, Nice class mapping, and Form TM-A filing.',
    image: `${SITE_URL}/images/hero-services.jpg`,
    breadcrumbName: 'Brand Registration',
    serviceName: 'Brand Name Registration',
  },
  '/trademark-classes': {
    title: '45 Trademark Classes in India (Nice Classification Guide) | TM Kanoon',
    description:
      'Browse and search all 45 Nice Classification trademark classes in India—Goods (Classes 1–34) and Services (Classes 35–45)—with examples and exclusions.',
    image: `${SITE_URL}/images/hero-services.jpg`,
    breadcrumbName: 'Trademark Classes',
  },
  '/tools': {
    title: 'Free Trademark Fee Calculator, Class Finder & Renewal Tool | TM Kanoon',
    description:
      'Estimate official IP India trademark fees, find the right Nice class among all 45 classes, and calculate 10-year renewal dates.',
    image: `${SITE_URL}/images/hero-process.jpg`,
    breadcrumbName: 'Trademark Tools',
  },
  '/blog': {
    title: 'Trademark & IP Law Guides & Blog | TM Kanoon',
    description:
      'Read step-by-step guides on trademark registration, fees, documents, ™ vs ® symbols, examination objections, and brand protection in India.',
    image: `${SITE_URL}/images/hero-about.jpg`,
    breadcrumbName: 'Blog',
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

function resolveRouteSeo(pathname) {
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (ROUTE_META[normalizedPath]) {
    return { ...ROUTE_META[normalizedPath], normalizedPath, is404: false };
  }

  // Dynamic /services/:slug
  if (normalizedPath.startsWith('/services/')) {
    const slug = normalizedPath.replace('/services/', '');
    const aliasPath = `/${slug}`;
    if (ROUTE_META[aliasPath]) {
      return { ...ROUTE_META[aliasPath], normalizedPath, is404: false };
    }
    return { ...ROUTE_META['/services'], normalizedPath, is404: false };
  }

  // Dynamic /trademark-class/:num
  if (normalizedPath.startsWith('/trademark-class/')) {
    const num = normalizedPath.replace('/trademark-class/', '');
    const cls = getClassByNumber(num);
    if (cls) {
      return {
        title: `Trademark Class ${cls.number}: ${cls.title} | TM Kanoon`,
        description: `Trademark Class ${cls.number} (${cls.type}) covers ${cls.examples.slice(0, 3).join(', ')}. Explore official Nice Classification details, exclusions, and filing guidance.`,
        image: DEFAULT_IMAGE,
        breadcrumbName: `Class ${cls.number}`,
        parentCrumb: { name: 'Trademark Classes', url: `${SITE_URL}/trademark-classes` },
        normalizedPath,
        is404: false,
      };
    }
  }

  // Dynamic /blog/:slug
  if (normalizedPath.startsWith('/blog/')) {
    const slug = normalizedPath.replace('/blog/', '');
    const post = getBlogBySlug(slug);
    if (post) {
      return {
        title: `${post.title} | TM Kanoon`,
        description: post.excerpt,
        image: DEFAULT_IMAGE,
        breadcrumbName: post.title,
        parentCrumb: { name: 'Blog', url: `${SITE_URL}/blog` },
        blogPost: post,
        normalizedPath,
        is404: false,
      };
    }
  }

  return {
    title: 'Page Not Found (404) | TM Kanoon',
    description: 'The requested page could not be found on TM Kanoon.',
    image: DEFAULT_IMAGE,
    normalizedPath,
    is404: true,
  };
}

function buildRouteJsonLd(seo, canonicalUrl) {
  if (seo.is404) return null;
  const graph = [];

  if (seo.normalizedPath !== '/') {
    const items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }];
    if (seo.parentCrumb) {
      items.push({ '@type': 'ListItem', position: 2, name: seo.parentCrumb.name, item: seo.parentCrumb.url });
      items.push({ '@type': 'ListItem', position: 3, name: seo.breadcrumbName, item: canonicalUrl });
    } else {
      items.push({ '@type': 'ListItem', position: 2, name: seo.breadcrumbName, item: canonicalUrl });
    }
    graph.push({ '@type': 'BreadcrumbList', itemListElement: items });
  }

  if (seo.serviceName) {
    graph.push({
      '@type': 'Service',
      name: seo.serviceName,
      serviceType: 'Trademark Legal Service',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'Country', name: 'India' },
      url: canonicalUrl,
      description: seo.description,
    });
  }

  if (seo.blogPost) {
    graph.push({
      '@type': 'Article',
      headline: seo.blogPost.title,
      description: seo.blogPost.excerpt,
      datePublished: seo.blogPost.publishedAt,
      dateModified: seo.blogPost.updatedAt,
      author: { '@type': 'Organization', name: seo.blogPost.author },
      publisher: { '@id': `${SITE_URL}/#organization` },
      mainEntityOfPage: canonicalUrl,
      image: seo.image,
    });
  }

  if (seo.normalizedPath === '/faq') {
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

  if (seo.normalizedPath === '/contact') {
    graph.push({
      '@type': 'ContactPage',
      name: seo.title,
      url: canonicalUrl,
      mainEntity: { '@id': `${SITE_URL}/#organization` },
    });
  }

  return graph.length > 0 ? { '@context': 'https://schema.org', '@graph': graph } : null;
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const seo = resolveRouteSeo(pathname);
    const canonicalUrl = seo.normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${seo.normalizedPath}`;

    document.title = seo.title;
    upsertLink('canonical', canonicalUrl);

    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: seo.is404
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    });
    upsertMeta('meta[name="description"]', { name: 'description', content: seo.description });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: seo.blogPost ? 'article' : 'website' });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: seo.title });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: seo.description });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: seo.image });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: seo.title });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: seo.description });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: seo.image });

    const existingScript = document.head.querySelector('script[data-seo-route="true"]');
    if (existingScript) {
      existingScript.remove();
    }

    const routeJsonLd = buildRouteJsonLd(seo, canonicalUrl);
    if (routeJsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-route', 'true');
      script.textContent = JSON.stringify(routeJsonLd);
      document.head.appendChild(script);
    }

    trackPageView(seo.normalizedPath, seo.title);
  }, [pathname]);

  return null;
}
