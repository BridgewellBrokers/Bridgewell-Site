// One place for the facts that appear across the site and in the
// structured data search engines read. Fill in PHONE and ADDRESS before launch;
// empty values are left out of the page and the structured data.
export const SITE = {
  name: 'Bridgewell Brokers',
  url: 'https://bridgewellbrokers.com',
  email: 'team@bridgewellbrokers.com',
  phone: '214-695-1223',
  address: { street: '7950 Legacy Dr, Suite 400', city: 'Plano', region: 'TX', postal: '75024' },
  areaServed: ['Dallas', 'Fort Worth', 'Plano', 'McKinney', 'Frisco', 'Arlington', 'North Texas'],
  memberships: ['International Business Brokers Association (IBBA)', 'M&A Source'],
};

export const BROKERS = [
  {
    slug: 'brian-martin',
    name: 'Brian Martin',
    title: 'Managing Broker',
    photo: '/images/brian-martin.jpg',
    short:
      'Started his first business at 17 and has since started, bought and sold eight companies. Former credit analyst at Enterprise’s fleet division, active Dallas–Fort Worth investor, University of North Texas alumnus.',
    bio: [
      'Brian started his first business at 17. Since then he has started, bought and sold eight companies across a range of industries, so he has sat on both sides of the closing table as an owner.',
      'Earlier in his career, he worked in credit analysis and accounting at Enterprise Rent-A-Car’s fleet division. He is an active investor in the Dallas–Fort Worth market and a University of North Texas alumnus.',
      'Brian is a member of the International Business Brokers Association (IBBA) and its M&A Source division.',
    ],
    knowsAbout: ['Business valuation', 'Selling a small business', 'Medspa sales', 'Restaurant sales', 'Small business acquisition'],
  },
  {
    slug: 'mike-reibly',
    name: 'Mike Reibly',
    title: 'Managing Broker',
    photo: '/images/mike-reibly.jpg',
    short:
      'Has owned four companies, two bought with bank financing and two started from scratch, and sold them to private and corporate buyers. Former finance vice president and Dallas–Fort Worth commercial lender.',
    bio: [
      'Mike has owned four companies: two bought with Small Business Administration loans and two he started himself. He sold them to private and corporate buyers.',
      'He served as Vice President of Finance at Oldcastle Building Envelope Group and earlier worked as a commercial lender in Dallas–Fort Worth, so he knows how banks look at a business before they lend on it.',
      'Mike holds a finance degree from the University of North Texas.',
    ],
    knowsAbout: ['Small business financing', 'Small Business Administration loans', 'Buying a business', 'Corporate finance'],
  },
];

export const INDUSTRIES = [
  { name: 'Medspa', slug: 'selling-a-medspa-north-texas' },
  { name: 'IV therapy clinic', slug: 'selling-an-iv-therapy-clinic-north-texas' },
  { name: 'Restaurant or pizzeria', slug: 'selling-a-restaurant-north-texas' },
  { name: 'Event venue', slug: 'selling-an-event-venue-north-texas' },
  { name: 'Martial arts or fitness studio', slug: 'selling-a-fitness-studio-north-texas' },
  { name: 'Smoke and vape shop', slug: 'selling-a-smoke-shop-north-texas' },
  { name: 'Coffee shop', slug: 'selling-a-coffee-shop-north-texas' },
  { name: 'Car wash', slug: 'selling-a-car-wash-north-texas' },
];
