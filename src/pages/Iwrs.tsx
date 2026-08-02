import { Package, Shuffle, Boxes, FlaskConical } from 'lucide-react';
import {
  Breadcrumbs,
  MarketingHero,
  Section,
  SectionHeading,
  FeatureGrid,
  CtaBand,
  RelatedLinks,
  type Feature,
} from '@/components/marketing/Marketing';

const roadmap: Feature[] = [
  {
    icon: Shuffle,
    title: 'Randomization management (in development)',
    description:
      'Prototype work on randomization management. This capability is evolving and is not generally available.',
  },
  {
    icon: Boxes,
    title: 'Trial supply tracking (in development)',
    description:
      'Early exploration of drug allocation and supply tracking. Not production-ready or fully integrated today.',
  },
  {
    icon: Package,
    title: 'Supply reconciliation (planned)',
    description:
      'Supply reconciliation is planned. We describe it as a roadmap item rather than a released feature.',
  },
];

export default function Iwrs() {
  return (
    <>
      <MarketingHero
        eyebrow="IWRS / RTSM"
        title="IWRS (randomization & trial supply): an evolving capability"
        lead="AIClinTrack’s IWRS — interactive web response for randomization and trial supply management — is a prototype, partial capability in active development. It is not production-ready, generally available or fully integrated today."
        status="Status: Prototype / in active development"
        primaryCta={{ label: 'Talk to us about the roadmap', to: '/contact' }}
        secondaryCta={{ label: 'Explore what is available today', to: '/ctms' }}
        image={{ src: '/photos/page-iwrs.jpg', alt: 'Laboratory setup for randomization and trial supply' }}
      >
        <div className="mt-8">
          <Breadcrumbs trail={[{ name: 'IWRS', path: '/iwrs' }]} />
        </div>
      </MarketingHero>

      <Section>
        <SectionHeading
          eyebrow="What this means"
          title="Honest framing for an in-progress capability"
          intro="We keep our claims aligned with our implementation. IWRS is being explored as part of the AIClinTrack roadmap. Where you need production capability today, our CTMS and eTMF foundation are the right starting point."
        />
        <div className="glass-card rounded-2xl p-6 lg:p-8 max-w-3xl flex gap-4">
          <FlaskConical className="w-6 h-6 text-logo-blue flex-shrink-0" aria-hidden="true" />
          <p className="text-sm text-slate-text leading-relaxed">
            IWRS is described here as an evolving capability. It should not be treated as generally
            available, fully validated or integrated with other modules. If randomization or trial
            supply management is important to your programme, contact us to discuss status and
            timelines.
          </p>
        </div>
      </Section>

      <Section className="border-t border-white/5">
        <SectionHeading
          eyebrow="Roadmap direction"
          title="Areas we are exploring"
          intro="These items describe intended direction. Each is in development or planned, not released."
        />
        <FeatureGrid features={roadmap} />
      </Section>

      <Section className="border-t border-white/5">
        <SectionHeading title="What is available today" />
        <RelatedLinks
          links={[
            { label: 'Explore AIClinTrack CTMS', to: '/ctms' },
            { label: 'Learn about the eTMF foundation', to: '/etmf' },
            { label: 'Contact the AIClinTrack team', to: '/contact' },
          ]}
        />
      </Section>

      <CtaBand
        title="Want to follow the IWRS roadmap?"
        description="Contact us to discuss current status and timelines, or request a demo of the capabilities available today."
        primaryCta={{ label: 'Contact the AIClinTrack team', to: '/contact' }}
        secondaryCta={{ label: 'Request an AIClinTrack demo', to: '/demo' }}
      />
    </>
  );
}
