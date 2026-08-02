import {
  FolderOpen,
  GitBranch,
  Lock,
  ClipboardCheck,
  FileStack,
  History,
  Building2,
} from 'lucide-react';
import {
  Breadcrumbs,
  MarketingHero,
  Section,
  SectionHeading,
  FeatureGrid,
  WorkflowSteps,
  FaqAccordion,
  CtaBand,
  RelatedLinks,
  type Feature,
} from '@/components/marketing/Marketing';
import { ETMF_FAQS } from '@/lib/seo/config';

const capabilities: Feature[] = [
  {
    icon: FolderOpen,
    title: 'Structured document organization',
    description:
      'Organize clinical trial documents in a structured way so teams can find essential records quickly.',
  },
  {
    icon: GitBranch,
    title: 'Document version history',
    description:
      'Maintain version history for documents so the current and prior versions remain traceable.',
  },
  {
    icon: Lock,
    title: 'Access control',
    description:
      'Role-based access controls help ensure the right people can view and manage the right documents.',
  },
  {
    icon: ClipboardCheck,
    title: 'Document QC workflow',
    description:
      'Move documents through a quality-control workflow to support consistent document handling.',
  },
  {
    icon: Building2,
    title: 'Study & site document context',
    description:
      'Keep documents in the context of their study and site for clearer organization and oversight.',
  },
  {
    icon: History,
    title: 'Audit-ready activity records',
    description:
      'Retain activity records for document actions to support audit-ready workflows.',
  },
];

const audiences: Feature[] = [
  {
    title: 'Sponsors',
    description:
      'A structured, version-controlled foundation for organizing essential clinical trial documents across studies.',
  },
  {
    title: 'CROs',
    description:
      'Manage clinical documents on behalf of sponsors with role-based access and readiness-oriented oversight.',
  },
  {
    title: 'Clinical document & QC teams',
    description:
      'Move documents through QC with version history and audit-ready activity records in one place.',
  },
];

const workflow = [
  {
    title: 'Organize documents',
    description:
      'Structure documents by study and site so essential records are consistently filed.',
  },
  {
    title: 'Control access',
    description:
      'Apply role-based access so only authorized users can view or manage each document.',
  },
  {
    title: 'Run document QC',
    description:
      'Move documents through a quality-control workflow with version history maintained throughout.',
  },
  {
    title: 'Maintain readiness',
    description:
      'Retain audit-ready activity records that support your inspection-preparation processes.',
  },
];

export default function Etmf() {
  return (
    <>
      <MarketingHero
        eyebrow="Electronic Trial Master File"
        title="Electronic Trial Master File (eTMF) software foundation"
        lead="Organize clinical trial documents, version history and quality workflows with AIClinTrack’s eTMF foundation for sponsors and CROs — with access control and audit-ready activity records."
        primaryCta={{ label: 'Request an AIClinTrack demo', to: '/demo' }}
        secondaryCta={{ label: 'Explore AIClinTrack CTMS', to: '/ctms' }}
        image={{ src: '/photos/page-etmf.jpg', alt: 'Reviewing clinical trial documents on screen' }}
      >
        <div className="mt-8">
          <Breadcrumbs trail={[{ name: 'eTMF', path: '/etmf' }]} />
        </div>
      </MarketingHero>

      <Section>
        <SectionHeading
          eyebrow="Why the AIClinTrack eTMF foundation"
          title="A structured foundation for clinical trial documents"
          intro="The AIClinTrack eTMF foundation helps sponsors and CROs organize trial master file documents with version control, access control and audit-ready activity records. It provides readiness-oriented oversight to support — not replace — your inspection-preparation processes."
        />
        <FeatureGrid features={capabilities} />
      </Section>

      <Section className="border-t border-white/5">
        <SectionHeading
          eyebrow="How it works"
          title="From document organization to readiness-oriented oversight"
          intro="The eTMF foundation supports a structured document workflow that keeps version history and access control consistent."
        />
        <WorkflowSteps steps={workflow} />
      </Section>

      <Section className="border-t border-white/5">
        <SectionHeading
          eyebrow="Who it is for"
          title="For sponsors, CROs and clinical document teams"
          intro="Trial master file management should support the teams responsible for essential documents. The AIClinTrack eTMF foundation is built with these use cases in mind."
        />
        <FeatureGrid features={audiences} />
      </Section>

      <Section className="border-t border-white/5">
        <SectionHeading
          eyebrow="Readiness, honestly framed"
          title="Support for inspection readiness — without overclaiming"
          intro="No software can guarantee inspection outcomes. The AIClinTrack eTMF foundation provides structured organization, version history and audit-ready activity records that support your own readiness and quality processes."
        />
        <div className="glass-card rounded-2xl p-6 lg:p-8 max-w-3xl">
          <ul className="space-y-3 text-sm text-slate-text">
            <li className="flex gap-3">
              <FileStack className="w-5 h-5 text-logo-blue flex-shrink-0" aria-hidden="true" />
              <span>Structured document organization by study and site context.</span>
            </li>
            <li className="flex gap-3">
              <GitBranch className="w-5 h-5 text-logo-blue flex-shrink-0" aria-hidden="true" />
              <span>Document version history to keep records traceable.</span>
            </li>
            <li className="flex gap-3">
              <History className="w-5 h-5 text-logo-blue flex-shrink-0" aria-hidden="true" />
              <span>Audit-ready activity records that support inspection preparation.</span>
            </li>
          </ul>
        </div>
      </Section>

      <Section className="border-t border-white/5">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions about the eTMF foundation" />
        <FaqAccordion faqs={ETMF_FAQS} />
      </Section>

      <Section className="border-t border-white/5">
        <SectionHeading title="Continue exploring the platform" />
        <RelatedLinks
          links={[
            { label: 'Explore AIClinTrack CTMS', to: '/ctms' },
            { label: 'Request an AIClinTrack demo', to: '/demo' },
            { label: 'Contact the AIClinTrack team', to: '/contact' },
            { label: 'Back to the AIClinTrack homepage', to: '/' },
          ]}
        />
      </Section>

      <CtaBand
        title="See the AIClinTrack eTMF foundation"
        description="Request a demo to see how sponsors and CROs organize clinical trial documents with version control and audit-ready records."
        primaryCta={{ label: 'Request an AIClinTrack demo', to: '/demo' }}
        secondaryCta={{ label: 'Explore AIClinTrack CTMS', to: '/ctms' }}
      />
    </>
  );
}
