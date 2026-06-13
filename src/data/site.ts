// Site-wide settings — ported from Laravel SettingSeeder (`global` + `header_footer`).

import { practiceAreas } from './sections';

export interface NavLink {
  label: string;
  url: string;
  isExternal?: boolean;
  children?: NavLink[];
}

export const site = {
  companyName: "Aladdin's Law Firm",
  email: 'info@alauddinslawfirm.com',
  phone: '(281) 270-9529',
  phoneRaw: '2812709529',
  address: '2500 West Loop South, Suite 518',
  addressLine2: 'Houston, Texas 77027',
  logoUrl: '/images/logo.webp',
  faviconUrl: '/images/favicon.webp',
  social: {
    twitter: null as string | null,
    facebook: null as string | null,
    linkedin: null as string | null,
    instagram: null as string | null,
  },

  // Default SEO
  defaultTitle: "Houston Personal Injury Lawyer | Aladdin's Law Firm",
  defaultDescription:
    'Top-rated personal injury lawyers fighting for your rights. Millions recovered in car accidents, wrongful death, and more. Free consultation.',

  // Contact form provider (Web3Forms). Replace with your own access key:
  // create one free at https://web3forms.com — it is safe to expose client-side.
  web3formsAccessKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
} as const;

export const header = {
  ctaLabel: 'Free Consultation',
  ctaUrl: 'tel:18322667209',
  navLinks: [
    { label: 'Home', url: '/' },
    { label: 'About Us', url: '/about-us' },
    {
      label: 'Practice Areas',
      url: '/practice-areas',
      children: practiceAreas.areas.map((area) => ({ label: area.title, url: area.url })),
    },
    { label: 'Blog', url: '/blog' },
    { label: 'Contact Us', url: '/contact-us' },
  ] satisfies NavLink[],
};

export const footer = {
  description: 'High-Quality Representation That Insurance Respects.',
  quickLinks: [
    { label: 'Home', url: '/' },
    { label: 'About Us', url: '/about-us' },
    { label: 'Practice Areas', url: '/practice-areas' },
    { label: 'Blog', url: '/blog' },
    { label: 'Contact Us', url: '/contact-us' },
  ] satisfies NavLink[],
  practiceAreas: [
    { label: 'Car Accidents', url: '/car-accident' },
    { label: 'Truck Accidents', url: '/truck-accidents' },
    { label: 'Motorcycle Accidents', url: '/motorcycle-accidents' },
    { label: 'Wrongful Death', url: '/wrongful-death' },
    { label: 'Uber & Lyft', url: '/uber-lyft-accidents' },
  ] satisfies NavLink[],
  bottomLinks: [
    { label: 'Privacy Policy', url: '/privacy-policy' },
    { label: 'Terms of Service', url: '/terms-of-service' },
  ] satisfies NavLink[],
};
