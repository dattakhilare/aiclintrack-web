import { FileSpreadsheet, ListChecks, ShieldCheck, FlaskConical } from 'lucide-react';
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
    icon: FileSpreadsheet,
    title: 'eCRF design (in development)',
    description:
      'Prototype work on electronic case report form design. This capability is evolving and is not generally available.',
  },
  {
    icon: ListChecks,
    title: 'Subject data capture (in development)',
    description:
      'Early exploration of structured subject data capture. Not production-ready and not fully integrated today.',
  },
  {
    icon: ShieldCheck,
    title: 'Validation workflows (planned)',
    description:
      'Data validation workflows are planned. We describe them as a roadmap item rather than a released feature.',
  },
];

export default function Edc() {
  return (
    <>
      <MarketingHero
        eyebrow="Electronic Data Capture"
        title="Electronic Data Capture (EDC): an evolving capability"
        lead="AIClinTrack’s Electronic Data Capture is a prototype, partial capability in active development. It is not production-ready, generally available or fully integrated today. This page describes the direction of travel, not a released product."
        status="Status: Prototype / in active development"
        primaryCta={{ label: 'Talk to us about the roadmap', to: '/contact' }}
        secondaryCta={{ label: 'Explore what is available today', to: '/ctms' }}
        image={{ src: '/photos/page-edc.jpg', alt: 'Clinical data capture on a connected device' }}
      >
        <div className="mt-8">
          <Breadcrumbs trail={[{ name: 'EDC', path: '/edc' }]} />
        </div>
      </MarketingHero>

      <Section>
        <SectionHeading
          eyebrow="What this means"
          title="Honest framing for an in-progress capability"
          intro="We believe marketing should match implementation. EDC is being explored as part of the AIClinTrack roadmap. Where you need production capability today, our CTMS and eTMF foundation are the right starting point."
        />
        <div className="glass-card rounded-2xl p-6 lg:p-8 max-w-3xl flex gap-4">
          <FlaskConical className="w-6 h-6 text-logo-blue flex-shrink-0" aria-hidden="true" />
          <p className="text-sm text-slate-text leading-relaxed">
            EDC is described here as an evolving capability. It should not be treated as generally
            available, fully validated or integrated with other modules. If EDC is important to your
            programme, contact us to discuss timelines and current status.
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
        title="Want to follow the EDC roadmap?"
        description="Contact us to discuss current status and timelines, or request a demo of the capabilities available today."
        primaryCta={{ label: 'Contact the AIClinTrack team', to: '/contact' }}
        secondaryCta={{ label: 'Request an AIClinTrack demo', to: '/demo' }}
      />
    </>
  );
}
