/**
 * Central, single-source-of-truth company content module (FR-02).
 *
 * Only approved copy and verified contact details traceable to the official
 * American Private Equity Group website and approved specification assets
 * are stored here. Unverified or pending fields are kept null.
 */
export const companyContent = {
  brand: {
    name: 'American Private Equity Group',
    shortName: 'APEG',
    logoUrl: null, // No official raster/SVG logo asset supplied yet; render typographic mark.
    verificationNote: 'Approved company name from specification & official site.',
  },

  home: {
    hero: {
      headline: 'A Privately Held Investment Group',
      subheadline:
        'Investing in selected asset classes and holding our investments for the long term.',
      ctaLabel: 'Send an Inquiry',
      ctaTo: '/inquiry',
    },
    highlights: [
      {
        id: 'about',
        title: 'About Us',
        description: 'Learn about our company',
        to: '/about',
      },
      {
        id: 'strategy',
        title: 'Investment Strategy',
        description: 'Our approach',
        to: '/strategy',
      },
    ],
    verificationNote: 'Copy aligned with approved specification appendix & official site.',
  },

  about: {
    heading: 'About Us',
    overview:
      'American Private Equity Group is a privately held investment group that invests in selected asset classes and holds those investments for the long term.',
    focusHeading: 'Our Focus',
    focusBody:
      'We take a long-term investment approach with an emphasis on building enduring value.',
    verificationNote: 'Overview and focus copy verified against approved specification.',
  },

  strategy: {
    heading: 'Investment Strategy',
    intro:
      'Our investment strategy is centered on investing in selected asset classes and holding those investments for the long term.',
    pillars: [
      {
        id: 'asset-classes',
        title: 'Selected Asset Classes',
        description: 'A focused approach to investment opportunities.',
      },
      {
        id: 'long-term',
        title: 'Long-Term Perspective',
        description: 'We hold our investments with a long-term outlook.',
      },
      {
        id: 'value-creation',
        title: 'Value Creation',
        description: 'A disciplined approach aimed at lasting value.',
      },
    ],
    verificationNote: 'Strategy pillars verified against approved specification.',
  },

  contact: {
    heading: 'Contact Us',
    intro:
      'We welcome your inquiries. Please use the information below to get in touch with American Private Equity Group.',
    address: {
      verified: true,
      line1: '100 Hartsfield Centre Parkway',
      cityStateZip: 'Atlanta, GA 30354',
      full: '100 Hartsfield Centre Parkway, Atlanta, GA 30354',
      verificationNote: 'Verified office address from approved specification.',
    },
    phone: {
      verified: true,
      display: '(470) 795-8118',
      tel: '+14707958118',
      verificationNote: 'Verified phone number from approved specification.',
    },
    // FR-12: Keep email null until an official company email address is verified.
    email: null,
  },
};
