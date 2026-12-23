import { getCollection } from 'astro:content';
import { SITE, BROKERS } from '../data/site.js';

// A plain-text map of the site for AI assistants (the llms.txt convention).
// Built from the same content as the pages, so it never goes stale.
export async function GET() {
  const guides = (await getCollection('guides')).filter((g) => !g.data.draft).sort((a, b) => a.data.title.localeCompare(b.data.title));
  const notes = (await getCollection('notes')).filter((n) => !n.data.draft).sort((a, b) => +b.data.date - +a.data.date);
  const areas = (await getCollection('areas')).filter((a) => !a.data.draft);
  const line = (title: string, path: string, desc: string) => `- [${title}](${SITE.url}${path}): ${desc}`;

  const body = [
    `# ${SITE.name}`,
    '',
    `> Business brokers in Dallas–Fort Worth, Texas. We help owners sell small and mid-sized businesses confidentially, to screened buyers, at a price a bank will finance. No upfront fee; paid at closing. Mailing address: ${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postal}. Phone: ${SITE.phone}. Email: ${SITE.email}.`,
    '',
    'How we price a business: we value it three ways (as an owner-operator, an absentee investor and an industry insider would buy it) and advertise near the highest. Most sales take about six months; our agreements run one year.',
    '',
    `Brokers: ${BROKERS.map((b) => `${b.name}, ${b.title}`).join('; ')}.`,
    '',
    '## Main pages',
    line('Sell your business', '/sell/', 'How a sale works with us, what it costs, and whether your business is sellable.'),
    line('Free valuation', '/valuation/', 'The three valuation methods and how to request a confidential valuation.'),
    line('Buy a business', '/buy/', 'For buyers looking for a business in North Texas.'),
    line('About', '/about/', 'Who we are and how we work.'),
    line('Contact', '/contact/', 'Confidential conversation with a broker.'),
    ...(areas.length ? ['', '## Areas we serve', ...areas.map((a) => line(a.data.title, `/areas/${a.id}/`, a.data.description))] : []),
    '',
    '## Industry guides',
    ...guides.map((g) => line(g.data.title, `/guides/${g.id}/`, g.data.description)),
    '',
    '## Deal Notes',
    ...notes.map((n) => line(n.data.title, `/notes/${n.id}/`, n.data.description)),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
