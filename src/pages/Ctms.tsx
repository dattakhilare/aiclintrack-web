import {
  ClipboardList,
  MapPin,
  Users,
  ShieldCheck,
  FileCheck,
  Activity,
  Milestone,
  History,
  Gauge,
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
import { CTMS_FAQS } from '@/lib/seo/config';

const capabilities: Feature[] = [
  {
    icon: ClipboardList,
    title: 'Study setup & lifecycle',
    description:
      'Configure studies and manage them through their operational lifecycle, from planning to close-out activities.',
  },
  {
    icon: MapPin,
    title: 'Site management',
    description:
      'Maintain sites, track site activation readiness and keep site-level status visible across the study.',
  },
  {
    icon: Users,
    title: 'User & study role assignments',
    description:
      'Assign users to studies with role-based access so the right teams see the right information.',
  },
  {
    icon: ShieldCheck,
    title: 'Regulatory approval tracking',
    description:
      'Track country and site regulatory approvals to support activation decisions and oversight.',
  },
  {
    icon: Activity,
    title: 'Monitoring oversight',
    description:
      'Coordinate monitoring activity and surface risk signals for clinical operations teams.',
  },
  {
    icon: Milestone,
    title: 'Milestones & reports',
    description:
      'Track study milestones and generate operational reports for sponsors and CRO stakeholders.',
  },
  {
    icon: History,
    title: 'Audit-ready activity history',
    description:
      'Retain a detailed record of key actions to support audit-ready workflows and oversight.',
  },
  {
    icon: Gauge,
    title: 'RBQM Center (within CTMS)',
    description:
      'Risk-based quality management capabilities are provided within the CTMS to support risk-based monitoring oversight.',
  },
];

const audiences: Feature[] = [
  {
    title: 'Sponsors',
    description:
      'Central oversight of studies, sites and milestones across a portfolio, with role-based visibility for operations leadership.',
  },
  {
    title: 'CROs',
    description:
      'Coordinate study startup, site management and monitoring on behalf of sponsors with structured, auditable workflows.',
  },
  {
    title: 'Clinical operations teams',
    description:
      'Day-to-day management of site activation readiness, monitoring visits and study milestones in one workspace.',
  },
];

const workflow = [
  {
    title: 'Set up the study',
    description:
      'Define the study, add sites and configure roles so teams can begin structured, tracked work.',
  },
  {
    title: 'Activate sites',
    description:
      'Track regulatory approvals and site activation readiness to support informed activation decisions.',
  },
  {
    title: 'Oversee monitoring',
    description:
      'Coordinate monitoring activity and review risk signals through the RBQM Center within CTMS.',
  },
  {
    title: 'Track milestones & report',
    description:
      'Follow milestones and generate operational reports backed by audit-ready activity history.',
  },
];

export default function Ctms() {
  return (
    <>
      <MarketingHero
        eyebrow="Clinical Trial Management System"
        title="Clinical Trial Management System (CTMS) for sponsors and CROs"
        lead="AIClinTrack CTMS helps sponsors, CROs and clinical operations teams manage study setup, sites, monitoring, milestones and clinical oversight — with compliance-ready controls and audit-ready activity history."
        primaryCta={{ label: 'Request an AIClinTrack demo', to: '/demo' }}
        secondaryCta={{ label: 'Contact our team', to: '/contact' }}
      >
        <div className="mt-8">
          <Breadcrumbs trail={[{ name: 'CTMS', path: '/ctms' }]} />
        </div>
      </MarketingHero>

      <Section>
        <SectionHeading
          eyebrow="Why AIClinTrack CTMS"
          title="Unified clinical trial oversight, without stitched-together tools"
          intro="Bring study setup, site management and monitoring oversight into a single CTMS designed for the way sponsors and CROs actually run trials. Every key action is retained as audit-ready activity history."
        />
        <FeatureGrid features={capabilities} />
      </Section>

      <Section className="border-t border-white/5">
        <SectionHeading
          eyebrow="How it works"
          title="A clear workflow from study setup to oversight"
          intro="AIClinTrack CTMS supports the operational lifecycle of a clinical trial with structured, trackable steps."
        />
        <WorkflowSteps steps={workflow} />
      </Section>

      <Section className="border-t border-white/5">
        <SectionHeading
          eyebrow="Who it is for"
          title="Built for sponsors, CROs and clinical operations teams"
          intro="Clinical trial management software should match the responsibilities of the people using it. AIClinTrack CTMS supports each of these roles."
        />
        <FeatureGrid features={audiences} />
      </Section>

      <Section className="border-t border-white/5">
        <SectionHeading
          eyebrow="Compliance-ready by design"
          title="Controls that support audit-ready clinical operations"
          intro="AIClinTrack CTMS uses 21 CFR Part 11 readiness-aligned and audit-ready workflows, role-based governance and detailed activity history. These controls are designed to support your compliance processes — they are not a substitute for your own validation and inspection preparation."
        />
        <div className="glass-card rounded-2xl p-6 lg:p-8 max-w-3xl">
          <ul className="space-y-3 text-sm text-slate-text">
            <li className="flex gap-3">
              <FileCheck className="w-5 h-5 text-logo-blue flex-shrink-0" aria-hidden="true" />
              <span>Role-based access aligned to study responsibilities.</span>
            </li>
            <li className="flex gap-3">
              <History className="w-5 h-5 text-logo-blue flex-shrink-0" aria-hidden="true" />
              <span>Audit-ready activity history for key actions across the study.</span>
            </li>
            <li className="flex gap-3">
              <ShieldCheck className="w-5 h-5 text-logo-blue flex-shrink-0" aria-hidden="true" />
              <span>Compliance-ready controls that support your validation-ready evidence package.</span>
            </li>
          </ul>
        </div>
      </Section>

      <Section className="border-t border-white/5">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions about our CTMS" />
        <FaqAccordion faqs={CTMS_FAQS} />
      </Section>

      <Section className="border-t border-white/5">
        <SectionHeading title="Continue exploring the platform" />
        <RelatedLinks
          links={[
            { label: 'Learn about the eTMF foundation', to: '/etmf' },
            { label: 'Request an AIClinTrack demo', to: '/demo' },
            { label: 'Contact the AIClinTrack team', to: '/contact' },
          ]}
        />
      </Section>

      <CtaBand
        title="See AIClinTrack CTMS in action"
        description="Request a demo to see how sponsors and CROs manage study setup, sites and monitoring oversight in one platform."
        primaryCta={{ label: 'Request an AIClinTrack demo', to: '/demo' }}
        secondaryCta={{ label: 'Explore the eTMF foundation', to: '/etmf' }}
      />
    </>
  );
}
