export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface WhyChooseUsItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: 'shield' | 'layers' | 'clock' | 'handshake';
}

export const siteConfig = {
  company: {
    name: 'JABU Building Materials Trading',
    shortName: 'JABU',
    location: 'United Arab Emirates',
    domain: 'jabubuildingmaterials.com',
    url: 'https://jabubuildingmaterials.com',
    logoPath: '/assets/aistudio/image_31a20644.png',
    logoAlt: 'JABU Building Materials Trading official logo',
  },
  contact: {
    email: 'jabutradinguae@gmail.com',
    // Replace whatsappNumber digits with the actual UAE WhatsApp number (country code + number, no + or spaces)
    whatsappNumber: '971000000000',
    whatsappDisplay: '+971 XX XXX XXXX (WhatsApp Placeholder)',
    whatsappIsPlaceholder: true,
    phoneDisplay: '+971 XX XXX XXXX (Phone Number Placeholder)',
    phoneIsPlaceholder: true,
    addressDisplay: 'Business Address Placeholder — United Arab Emirates',
    addressIsPlaceholder: true,
    mapsEmbedUrl: '', // Paste official Google Maps embed iframe URL once office location is finalized
    defaultWhatsAppMessage:
      'Hello JABU, I would like to enquire about your building materials range. Please share more details.',
  },
  contactForm: {
    // Configure a backend endpoint or email service URL (e.g., Cloudflare Worker, Formspree, or Resend API) when ready
    submissionEndpoint: '',
  },
  navigation: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About Us', href: '#about' },
    { id: 'products', label: 'Products', href: '#products' },
    { id: 'why-choose-us', label: 'Why Choose Us', href: '#why-choose-us' },
    { id: 'managing-director', label: 'Managing Director', href: '#managing-director' },
    { id: 'contact', label: 'Contact Us', href: '#contact' },
  ] as NavItem[],
  hero: {
    locationLabel: 'Building Materials Supplier · United Arab Emirates',
    heading: 'Your Trusted Partner for Building Materials',
    supportingText:
      'Supplying Quality Building Materials with Reliability, Commitment and Excellence.',
    primaryCta: 'Explore Our Products',
    secondaryCta: 'Enquire on WhatsApp',
    imagePath: '/src/assets/images/hero_uae_construction_1796625845700.jpg',
    imageAlt:
      'Modern commercial construction development in the United Arab Emirates at golden hour',
  },
  about: {
    heading: 'About JABU Building Materials Trading',
    eyebrow: 'Company Profile',
    imagePath: '/src/assets/images/about_warehouse_uae_1796625846481.jpg',
    imageAlt:
      'Organized modern building materials warehouse with pipes, gypsum boards, and construction supplies',
    paragraphs: [
      'JABU Building Materials Trading is a UAE-based supplier dedicated to providing essential construction, MEP, drywall, and finishing materials for contractors, builders, and project procurement teams.',
      'This company overview is prepared as editable placeholder copy and can be updated with JABU’s official corporate profile. Our trading operations are structured around dependable sourcing, practical product selection, and clear communication from initial enquiry through material handover.',
    ],
    pillars: [
      {
        title: 'Quality Commitment',
        text: 'We focus on supplying consistent, fit-for-purpose building materials suited to residential, commercial, and fit-out construction requirements across the UAE.',
      },
      {
        title: 'Customer-Focused Approach',
        text: 'Every enquiry receives attentive, straightforward support to help project teams source the right categories efficiently without unnecessary delays.',
      },
    ],
  },
  whyChooseUs: {
    heading: 'Why Choose JABU?',
    supportingText:
      'A practical, service-driven trading partner focused on dependable material supply across key construction trades.',
    items: [
      {
        id: 'quality-products',
        number: '01',
        title: 'Quality Products',
        description:
          'Carefully selected building materials suited for everyday site demands, technical reliability, and lasting project finishes.',
        icon: 'shield',
      },
      {
        id: 'wide-product-range',
        number: '02',
        title: 'Wide Product Range',
        description:
          'Thirteen essential material categories covering plumbing, electrical, masonry, drywall systems, waterproofing, and bathroom fittings.',
        icon: 'layers',
      },
      {
        id: 'reliable-service',
        number: '03',
        title: 'Reliable Service',
        description:
          'Clear enquiry handling, responsive coordination, and dependable support designed to keep project procurement moving smoothly.',
        icon: 'clock',
      },
      {
        id: 'customer-commitment',
        number: '04',
        title: 'Customer Commitment',
        description:
          'Long-term working relationships built on straightforward communication, responsiveness, and genuine dedication to customer needs.',
        icon: 'handshake',
      },
    ] as WhyChooseUsItem[],
  },
  managingDirector: {
    sectionLabel: 'Leadership',
    namePlaceholder: 'Managing Director Name (Placeholder)',
    designation: 'Managing Director',
    companyName: 'JABU Building Materials Trading',
    quote:
      'Building Trust Through Quality, Delivering Excellence Through Commitment.',
    bioPlaceholder:
      'Leadership message placeholder — the Managing Director’s full name, biography, and official portrait will be added here once finalized by JABU Building Materials Trading.',
    photoUrl: '', // Replace with official Managing Director portrait path when available
  },
} as const;
