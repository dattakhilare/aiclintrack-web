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
  ClipboardCheck,
  AlertTriangle,
  SlidersHorizontal,
  Radar,
  FileText,
  GraduationCap,
  Wrench,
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
  {
    icon: ClipboardCheck,
    title: 'QMS (within CTMS)',
    description:
      'Quality management workflows — controlled documents, CAPAs, deviations and audit tracking — are built into the CTMS.',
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

const rbqmFeatures: Feature[] = [
  {
    icon: Radar,
    title: 'Centralized risk assessment',
    description:
      'Maintain a study-level risk register so operational, quality and safety risks are identified and tracked in one place.',
  },
  {
    icon: Activity,
    title: 'Key Risk Indicators (KRIs)',
    description:
      'Monitor KRIs with thresholds so emerging risk signals at the site and study level surface early.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Quality Tolerance Limits (QTLs)',
    description:
      'Define QTLs for critical-to-quality factors and watch for breaches that may need action.',
  },
  {
    icon: AlertTriangle,
    title: 'Risk-based monitoring & escalation',
    description:
      'Prioritize monitoring effort using site risk scoring and escalate issues to the right owners.',
  },
];

const qmsFeatures: Feature[] = [
  {
    icon: FileText,
    title: 'Controlled document & SOP management',
    description:
      'Manage SOPs and controlled documents with versioning so teams always work from the current, approved version.',
  },
  {
    icon: Wrench,
    title: 'CAPA & deviation management',
    description:
      'Log deviations and manage corrective and preventive actions (CAPA) through to resolution with an auditable trail.',
  },
  {
    icon: FileCheck,
    title: 'Audit & inspection readiness',
    description:
      'Plan audits, track findings and keep evidence organized to support inspection-ready quality operations.',
  },
  {
    icon: GraduationCap,
    title: 'Training & quality events',
    description:
      'Track training records and quality events so responsibilities and follow-ups stay visible across the study.',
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
        image={{ src: '/photos/page-ctms.jpg', alt: 'Clinical operations team reviewing study performance' }}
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
          eyebrow="RBQM & QMS — included in CTMS"
          title="Risk-based quality management and QMS, built into the CTMS"
          intro="RBQM and QMS are part of AIClinTrack CTMS — not separate tools to license and integrate. Here is what they add on top of core study, site and monitoring management."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <div className="glass-card rounded-2xl p-6 lg:p-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-logo-blue/10 flex items-center justify-center flex-shrink-0">
                <Gauge className="w-5 h-5 text-logo-blue" aria-hidden="true" />
              </div>
              <h3 className="text-lg lg:text-xl font-bold text-white">
                RBQM — Risk-Based Quality Management
              </h3>
            </div>
            <p className="text-sm text-slate-text mb-4">
              The RBQM Center adds a risk lens across the study, so monitoring effort follows the
              risk instead of a flat, one-size-fits-all approach.
            </p>
            <ul className="space-y-3">
              {rbqmFeatures.map((f) => (
                <li key={f.title} className="flex gap-3">
                  {f.icon ? (
                    <f.icon className="w-5 h-5 text-logo-blue flex-shrink-0 mt-0.5" aria-hidden="true" />
                  ) : null}
                  <span className="text-sm text-slate-text">
                    <span className="text-white font-medium">{f.title}.</span> {f.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card rounded-2xl p-6 lg:p-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-logo-blue/10 flex items-center justify-center flex-shrink-0">
                <ClipboardCheck className="w-5 h-5 text-logo-blue" aria-hidden="true" />
              </div>
              <h3 className="text-lg lg:text-xl font-bold text-white">
                QMS — Quality Management System
              </h3>
            </div>
            <p className="text-sm text-slate-text mb-4">
              The QMS adds structured quality workflows — controlled documents, CAPAs, deviations and
              audit readiness — connected to the same audit-ready activity history.
            </p>
            <ul className="space-y-3">
              {qmsFeatures.map((f) => (
                <li key={f.title} className="flex gap-3">
                  {f.icon ? (
                    <f.icon className="w-5 h-5 text-logo-blue flex-shrink-0 mt-0.5" aria-hidden="true" />
                  ) : null}
                  <span className="text-sm text-slate-text">
                    <span className="text-white font-medium">{f.title}.</span> {f.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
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
