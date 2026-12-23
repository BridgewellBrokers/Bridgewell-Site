// One place for the facts that appear across the site and in the
// structured data search engines read. Fill in PHONE and ADDRESS before launch;
// empty values are left out of the page and the structured data.
export const SITE = {
  name: 'Bridgewell Brokers',
  url: 'https://bridgewellbrokers.com',
  email: 'team@bridgewellbrokers.com',
  phone: '214-695-1223',
  address: { street: '7950 Legacy Dr, Suite 400', city: 'Plano', region: 'TX', postal: '75024' },
  areaServed: ['Dallas', 'Fort Worth', 'Plano', 'Frisco', 'McKinney', 'Allen', 'Richardson', 'Irving', 'Arlington', 'Denton', 'Collin County', 'Dallas County', 'Tarrant County', 'Denton County', 'North Texas'],
  memberships: ['International Business Brokers Association (IBBA)', 'M&A Source'],
  // Your profiles elsewhere (Google Business Profile, LinkedIn, BizBuySell, IBBA). Search engines use these to tie the site to you.
  sameAs: [],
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
      'Brian started his first business at 17. Since then he has started, bought and sold eight companies across a range of industries. He has sat on both sides of the closing table as an owner.',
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
      'He served as Vice President of Finance at Oldcastle Building Envelope Group. Earlier he was a commercial lender in Dallas–Fort Worth, so he knows how banks judge a business before they lend on it.',
      'Mike holds a finance degree from the University of North Texas.',
    ],
    knowsAbout: ['Small business financing', 'Small Business Administration loans', 'Buying a business', 'Corporate finance'],
  },
];

export const INDUSTRIES = [
  // featured: shown in the home page "What are you selling?" list
  { name: 'Medspa', slug: 'selling-a-medspa-north-texas', group: 'Health and beauty', featured: true },
  { name: 'IV therapy clinic', slug: 'selling-an-iv-therapy-clinic-north-texas', group: 'Health and beauty', featured: true },
  { name: 'Salon suites', slug: 'selling-a-salon-suite-business-north-texas', group: 'Health and beauty', featured: true },
  { name: 'Restaurant or pizzeria', slug: 'selling-a-restaurant-north-texas', group: 'Food and hospitality', featured: true },
  { name: 'Coffee shop', slug: 'selling-a-coffee-shop-north-texas', group: 'Food and hospitality', featured: true },
  { name: 'Event venue', slug: 'selling-an-event-venue-north-texas', group: 'Food and hospitality', featured: true },
  { name: 'Martial arts or fitness studio', slug: 'selling-a-fitness-studio-north-texas', group: 'Health and beauty', featured: true },
  { name: 'Smoke and vape shop', slug: 'selling-a-smoke-shop-north-texas', group: 'Retail', featured: true },
  { name: 'Car wash', slug: 'selling-a-car-wash-north-texas', group: 'Automotive', featured: true },
  { name: 'HVAC company', slug: 'selling-an-hvac-business-north-texas', group: 'Home and trade services', featured: true },
  { name: 'Plumbing company', slug: 'selling-a-plumbing-business-north-texas', group: 'Home and trade services' },
  { name: 'Electrical or mechanical contractor', slug: 'selling-an-electrical-contractor-north-texas', group: 'Home and trade services' },
  { name: 'Landscaping or lawn care', slug: 'selling-a-landscaping-business-north-texas', group: 'Home and trade services' },
  { name: 'Pest control', slug: 'selling-a-pest-control-business-north-texas', group: 'Home and trade services' },
  { name: 'Commercial cleaning or janitorial', slug: 'selling-a-cleaning-business-north-texas', group: 'Home and trade services' },
  { name: 'Construction company', slug: 'selling-a-construction-company-north-texas', group: 'Home and trade services' },
  { name: 'Auto repair shop', slug: 'selling-an-auto-repair-shop-north-texas', group: 'Automotive' },
  { name: 'Gas station or convenience store', slug: 'selling-a-gas-station-north-texas', group: 'Automotive' },
  { name: 'Liquor store', slug: 'selling-a-liquor-store-north-texas', group: 'Retail' },
  { name: 'Laundromat', slug: 'selling-a-laundromat-north-texas', group: 'Retail' },
  { name: 'Manufacturing company', slug: 'selling-a-manufacturing-business-north-texas', group: 'Industrial' },
  { name: 'Wholesale or distribution company', slug: 'selling-a-distribution-business-north-texas', group: 'Industrial' },
  { name: 'Trucking company', slug: 'selling-a-trucking-company-north-texas', group: 'Industrial' },
];

export const INDUSTRY_GROUPS = ['Home and trade services', 'Industrial', 'Automotive', 'Health and beauty', 'Food and hospitality', 'Retail'];
