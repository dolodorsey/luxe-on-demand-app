// Isolated PRIVÉ guide for staging. Do not replace the mobility entry.
import type { Metadata } from 'next';
import PriveApprovedPricing from '../../../components/PriveApprovedPricing';
export const metadata: Metadata = {
 title: 'PRIVÉ — Approved Pricing Reference',
 description: 'Atlanta service pricing reference for PRIVÉ beauty, grooming and wellness providers.',
 applicationName: 'PRIVÉ',
 appleWebApp: { capable: false, title: 'PRIVÉ' },
 manifest: null,
 icons: { icon: [], apple: [] },
 robots: { index: false, follow: false },
 openGraph: { title: 'PRIVÉ — Approved Pricing Reference', description: 'Atlanta beauty, grooming and wellness pricing.', type: 'website' },
 twitter: { card: 'summary', title: 'PRIVÉ — Approved Pricing Reference', description: 'Atlanta beauty, grooming and wellness pricing.' }
};
export default function PricingPage(){return <PriveApprovedPricing/>}
