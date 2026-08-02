import { MarketingHero, Section, RelatedLinks } from '@/components/marketing/Marketing';

export default function NotFound() {
  return (
    <>
      <MarketingHero
        eyebrow="404 — Page not found"
        title="We couldn’t find that page"
        lead="The page you were looking for may have moved or no longer exists. Here are some helpful places to continue."
        primaryCta={{ label: 'Back to the homepage', to: '/' }}
        secondaryCta={{ label: 'Request an AIClinTrack demo', to: '/demo' }}
      />
      <Section>
        <h2 className="text-xl font-bold text-white mb-4">Popular pages</h2>
        <RelatedLinks
          links={[
            { label: 'Explore AIClinTrack CTMS', to: '/ctms' },
            { label: 'Learn about the eTMF foundation', to: '/etmf' },
            { label: 'Contact the AIClinTrack team', to: '/contact' },
            { label: 'Request an AIClinTrack demo', to: '/demo' },
          ]}
        />
      </Section>
    </>
  );
}
