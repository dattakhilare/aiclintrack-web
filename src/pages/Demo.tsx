import { CalendarCheck, ClipboardList, FolderOpen } from 'lucide-react';
import {
  Breadcrumbs,
  MarketingHero,
  Section,
  SectionHeading,
  RelatedLinks,
} from '@/components/marketing/Marketing';
import LeadForm from '@/components/marketing/LeadForm';

export default function Demo() {
  return (
    <>
      <MarketingHero
        eyebrow="Request a demo"
        title="Request an AIClinTrack demo"
        lead="See how sponsors, CROs and clinical operations teams manage study setup, sites, monitoring and trial documents with AIClinTrack’s CTMS and eTMF foundation. Tell us a little about your programme and we’ll be in touch."
        primaryCta={{ label: 'Explore AIClinTrack CTMS', to: '/ctms' }}
        secondaryCta={{ label: 'Learn about the eTMF foundation', to: '/etmf' }}
      >
        <div className="mt-8">
          <Breadcrumbs trail={[{ name: 'Request a Demo', path: '/demo' }]} />
        </div>
      </MarketingHero>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <SectionHeading
              title="Tell us about your trial"
              intro="Share your organization and primary challenge, and our team will tailor the walkthrough to what matters most to you."
            />
            <ul className="space-y-4 text-sm text-slate-text">
              <li className="flex gap-3">
                <ClipboardList className="w-5 h-5 text-logo-blue flex-shrink-0" aria-hidden="true" />
                <span>Walk through CTMS study setup, site management and monitoring oversight.</span>
              </li>
              <li className="flex gap-3">
                <FolderOpen className="w-5 h-5 text-logo-blue flex-shrink-0" aria-hidden="true" />
                <span>See how the eTMF foundation organizes documents with version history.</span>
              </li>
              <li className="flex gap-3">
                <CalendarCheck className="w-5 h-5 text-logo-blue flex-shrink-0" aria-hidden="true" />
                <span>Discuss evolving capabilities and roadmap items relevant to your programme.</span>
              </li>
            </ul>
          </div>

          <LeadForm
            formType="demo"
            messageLabel="Your primary challenge or what you'd like to see"
            submitLabel="Request demo"
          />
        </div>
      </Section>

      <Section className="border-t border-white/5">
        <SectionHeading title="Explore before your demo" />
        <RelatedLinks
          links={[
            { label: 'Explore AIClinTrack CTMS', to: '/ctms' },
            { label: 'Learn about the eTMF foundation', to: '/etmf' },
            { label: 'Contact the AIClinTrack team', to: '/contact' },
          ]}
        />
      </Section>
    </>
  );
}
