import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import {
  Breadcrumbs,
  MarketingHero,
  Section,
  SectionHeading,
  RelatedLinks,
} from '@/components/marketing/Marketing';
import LeadForm from '@/components/marketing/LeadForm';
import { CONTACT_EMAIL } from '@/lib/forms/submit';

export default function Contact() {
  return (
    <>
      <MarketingHero
        eyebrow="Contact"
        title="Contact the AIClinTrack team"
        lead="Have a question about our clinical trial management software, the eTMF foundation or an evolving capability? Send us a message and we’ll get back to you."
        primaryCta={{ label: 'Request an AIClinTrack demo', to: '/demo' }}
        secondaryCta={{ label: 'Explore AIClinTrack CTMS', to: '/ctms' }}
        image={{ src: '/photos/page-contact.jpg', alt: 'Global clinical operations and reach' }}
      >
        <div className="mt-8">
          <Breadcrumbs trail={[{ name: 'Contact', path: '/contact' }]} />
        </div>
      </MarketingHero>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <SectionHeading
              title="Send us a message"
              intro="Tell us how we can help. We support sponsors, CROs and clinical operations teams evaluating AIClinTrack."
            />
            <div className="glass-card rounded-2xl p-6 max-w-md">
              <p className="text-sm text-slate-text mb-4">Prefer to reach us directly?</p>
              <ul className="space-y-3">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-3 text-logo-light hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    <span className="font-mono text-sm">{CONTACT_EMAIL}</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919834539070"
                    className="inline-flex items-center gap-3 text-slate-text hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    <span className="font-mono text-sm">+91 98345 39070</span>
                  </a>
                </li>
                <li className="flex items-center gap-3 text-slate-text">
                  <MapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  <span className="text-sm">Pune, India</span>
                </li>
                <li className="flex items-center gap-3 text-slate-text">
                  <Globe className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  <span className="text-sm">Sales representatives available in Dubai and Vietnam</span>
                </li>
              </ul>
            </div>
          </div>

          <LeadForm
            formType="contact"
            messageLabel="How can we help?"
            submitLabel="Send message"
          />
        </div>
      </Section>

      <Section className="border-t border-white/5">
        <SectionHeading title="Explore the platform" />
        <RelatedLinks
          links={[
            { label: 'Explore AIClinTrack CTMS', to: '/ctms' },
            { label: 'Learn about the eTMF foundation', to: '/etmf' },
            { label: 'Request an AIClinTrack demo', to: '/demo' },
            { label: 'Back to the AIClinTrack homepage', to: '/' },
          ]}
        />
      </Section>
    </>
  );
}
