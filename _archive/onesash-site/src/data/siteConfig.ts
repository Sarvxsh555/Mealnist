export interface StudioLocation {
  city: string;
  displayCity: string;
  region: string;
  country: string;
  focus: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface SiteConfig {
  brandName: string;
  legalName: string;
  domain: string;
  tagline: string;
  creativeConcept: string;
  summary: string;
  contact: {
    email: string;
    emailHref: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappDisplay: string;
    whatsappDigits: string;
    whatsappHref: string;
    responseExpectation: string;
  };
  locations: StudioLocation[];
  verifiedSocialLinks: {
    label: string;
    href: string;
  }[];
  navigation: NavItem[];
  footerLegalLinks: NavItem[];
  copyrightNotice: string;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: "OneSash",
  legalName: "OneSash",
  domain: "https://www.onesash.co.in",
  tagline: "Custom Software Engineering Studio",
  creativeConcept: "Ideas into Systems. Systems into Growth.",
  summary:
    "OneSash is an independent software engineering studio in Chennai and Bengaluru, India. We design, build, and maintain bespoke operations systems, web applications, mobile platforms, business automation, and cloud infrastructure.",
  contact: {
    email: "onesash.contact@gmail.com",
    emailHref: "mailto:onesash.contact@gmail.com",
    phoneDisplay: "+91 99803 99557",
    phoneHref: "tel:+919980399557",
    whatsappDisplay: "+91 89034 67843",
    whatsappDigits: "918903467843",
    whatsappHref: "https://wa.me/918903467843",
    responseExpectation: "Direct engineering review within one business day.",
  },
  locations: [
    {
      city: "Chennai",
      displayCity: "Chennai, India",
      region: "Tamil Nadu",
      country: "India",
      focus: "Software Architecture, Core Systems & Engineering Delivery",
    },
    {
      city: "Bangalore",
      displayCity: "Bengaluru (Bangalore), India",
      region: "Karnataka",
      country: "India",
      focus: "Web Platforms, Business Automation & Client Collaboration",
    },
  ],
  verifiedSocialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/onesash",
    },
  ],
  navigation: [
    { label: "Home", path: "/" },
    { label: "Services", path: "/services" },
    { label: "Solutions", path: "/solutions" },
    { label: "Our Work", path: "/work" },
    { label: "About", path: "/about" },
    { label: "Process", path: "/process" },
    { label: "Contact", path: "/contact" },
  ],
  footerLegalLinks: [
    { label: "Privacy Policy", path: "/privacy" },
    { label: "Terms of Service", path: "/terms" },
    { label: "Security Standards", path: "/security" },
  ],
  copyrightNotice: "© 2026 OneSash. Independent Software Engineering Studio.",
};
