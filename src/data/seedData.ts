import type { Property, Enquiry, BuyerMandate, SiteContent, AdminUser } from '../types/index.ts';

export const IMAGE_ASSETS = {
  heroAerial: '/src/assets/images/hero_tumkur_aerial_1796011078807.jpg',
  agriCoconut: '/src/assets/images/agri_coconut_areca_1796011079338.jpg',
  agriFarmhouse: '/src/assets/images/agri_farmhouse_orchard_1796011079628.jpg',
  resiVilla: '/src/assets/images/resi_luxury_villa_1796011080226.jpg',
  resiPlots: '/src/assets/images/resi_gated_plots_1796011080605.jpg',
  indKiadb: '/src/assets/images/ind_kiadb_logistics_1796011081070.jpg',
  founderPortrait: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.22.55_PM_4a44f23b.jpeg',
};

export const INITIAL_SITE_CONTENT: SiteContent = {
  companyName: 'Tumkur Realtors',
  heroTagline: 'Exceptional Properties, Exceptional Clients',
  heroHeadlineLine1: 'Find the Right Property.',
  heroHeadlineLine2: 'Make the Right Investment.',
  heroSubtext:
    'Your trusted partner for buying and selling title-clear agricultural plantations, TUDA residential estates, and NH-48 KIADB industrial properties across Tumakuru.',
  kannadaMotto: 'ನಿಮ್ಮ ಕನಸಿನ ಆಸ್ತಿ, ನಮ್ಮ ಜವಾಬ್ದಾರಿ',
  officeAddress: 'B.H. Road, Tumakuru, Karnataka 572101',
  phoneDisplay: '+91 72047 11699',
  whatsappNumber: '917204711699',
  email: 'advisory@tumkurrealtors.com',
  bannerMessage: 'Verified Agricultural, Residential & KIADB Industrial Properties across Tumakuru',
  socialLinks: {
    instagram: '',
    youtube: '',
    facebook: '',
    linkedin: '',
  },
  metrics: {
    titleClear: '100%',
    acresBrokered: '0',
    hiddenMarkup: '₹0',
  },
  seoTitle: 'Tumkur Realtors — Premier Land & Property Advisory',
  seoDescription:
    'Verified agricultural plantations, TUDA residential layouts, and KIADB industrial corridors in Tumakuru, Karnataka.',
};

// Fresh database starts completely empty with zero sample properties, enquiries, or mandates
export const INITIAL_PROPERTIES: Property[] = [];

export const INITIAL_ENQUIRIES: Enquiry[] = [];

export const INITIAL_MANDATES: BuyerMandate[] = [];

export const INITIAL_ADMIN_USERS: AdminUser[] = [
  {
    id: 'usr-srinivas',
    name: 'Srinivas Murthy B H',
    email: 'tumkur.realtors@gmail.com',
    role: 'SUPER ADMIN',
    permissions: [
      'manage_properties',
      'revert_sold',
      'delete_properties',
      'manage_enquiries',
      'manage_submissions',
      'manage_mandates',
      'manage_settings',
      'manage_admins',
    ],
    status: 'Active',
    lastActive: 'Verified Super Admin',
  },
  {
    id: 'usr-shwetha',
    name: 'Shwetha',
    email: 'shwetha@tumkurrealtors.com',
    role: 'PROPERTY LEAD',
    permissions: [
      'create_properties',
      'edit_properties',
      'mark_sold',
      'manage_enquiries',
      'manage_submissions',
      'manage_mandates',
      'manage_cms',
    ],
    status: 'Invited',
    lastActive: 'Property Lead',
  },
];
