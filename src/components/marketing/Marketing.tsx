import type { ComponentType, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { FaqItem } from '@/lib/seo/config';

/* ------------------------------------------------------------------ */
/* Breadcrumbs (visible + accessible)                                  */
/* ------------------------------------------------------------------ */

export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  const items = [{ name: 'Home', path: '/' }, ...trail];
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-text">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {isLast ? (
                <span aria-current="page" className="text-white">
                  {item.name}
                </span>
              ) : (
                <Link to={item.path} className="hover:text-logo-light transition-colors">
                  {item.name}
                </Link>
              )}
              {!isLast && <ChevronRight className="w-3 h-3 text-slate-text/60" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Marketing hero                                                      */
/* ------------------------------------------------------------------ */

type Cta = { label: string; to: string };

export function MarketingHero({
  eyebrow,
  title,
  lead,
  primaryCta,
  secondaryCta,
  status,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
  status?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative w-full bg-navy overflow-hidden pt-28 lg:pt-36 pb-12 lg:pb-16">
      <div className="absolute inset-0 dot-grid opacity-40" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at 25% 40%, rgba(13, 114, 179, 0.12) 0%, transparent 55%)',
        }}
      />
      <div className="relative z-10 px-4 sm:px-6 lg:px-[7vw] max-w-4xl">
        <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.08em] text-logo-light block mb-3">
          {eyebrow}
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white leading-[1.08] tracking-tight text-balance">
          {title}
        </h1>
        {status && (
          <p className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-logo-blue/10 border border-logo-blue/30 text-xs text-logo-light font-mono">
            {status}
          </p>
        )}
        <p className="mt-5 text-base sm:text-lg text-slate-text leading-relaxed max-w-2xl">{lead}</p>
        <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
          <Button
            asChild
            size="lg"
            className="bg-logo-blue hover:bg-logo-light text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-glow"
          >
            <Link to={primaryCta.to}>
              {primaryCta.label}
              <ArrowRight className="ml-1 w-4 h-4" aria-hidden="true" />
            </Link>
          </Button>
          {secondaryCta && (
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/20 text-white bg-transparent hover:bg-white/10 hover:text-white font-medium rounded-lg transition-all duration-300"
            >
              <Link to={secondaryCta.to}>{secondaryCta.label}</Link>
            </Button>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section wrapper + heading                                           */
/* ------------------------------------------------------------------ */

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`relative w-full bg-navy py-14 lg:py-20 ${className ?? ''}`}>
      <div className="relative z-10 px-4 sm:px-6 lg:px-[7vw]">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-3xl mb-8 lg:mb-10">
      {eyebrow && (
        <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.08em] text-logo-light block mb-2">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white text-balance">{title}</h2>
      {intro && <p className="mt-4 text-sm sm:text-base text-slate-text leading-relaxed">{intro}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Feature grid                                                        */
/* ------------------------------------------------------------------ */

export type Feature = {
  icon?: LucideIcon | ComponentType<{ className?: string }>;
  title: string;
  description: string;
};

export function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <div
            key={feature.title}
            className="glass-card rounded-xl p-5 relative overflow-hidden h-full"
          >
            <div className="absolute top-0 left-0 w-full h-[3px] bg-logo-blue" aria-hidden="true" />
            {Icon && (
              <div className="w-10 h-10 rounded-lg bg-logo-blue/10 flex items-center justify-center mb-3">
                <Icon className="w-5 h-5 text-logo-blue" />
              </div>
            )}
            <h3 className="text-base lg:text-lg font-bold text-white mb-1.5">{feature.title}</h3>
            <p className="text-sm text-slate-text leading-relaxed">{feature.description}</p>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Numbered workflow                                                   */
/* ------------------------------------------------------------------ */

export function WorkflowSteps({ steps }: { steps: { title: string; description: string }[] }) {
  return (
    <ol className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
      {steps.map((step, index) => (
        <li key={step.title} className="glass-card rounded-xl p-5 flex gap-4">
          <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-logo-blue/15 text-logo-light font-mono font-semibold flex items-center justify-center">
            {index + 1}
          </span>
          <div>
            <h3 className="text-base font-bold text-white mb-1">{step.title}</h3>
            <p className="text-sm text-slate-text leading-relaxed">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ (visible content that mirrors FAQPage JSON-LD)                  */
/* ------------------------------------------------------------------ */

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  return (
    <Accordion type="single" collapsible className="max-w-3xl">
      {faqs.map((faq, index) => (
        <AccordionItem
          key={faq.question}
          value={`faq-${index}`}
          className="border-white/10 glass-card rounded-xl mb-3 px-4"
        >
          <AccordionTrigger className="text-white hover:no-underline text-base font-semibold">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-slate-text text-sm leading-relaxed">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

/* ------------------------------------------------------------------ */
/* CTA band + contextual link row                                      */
/* ------------------------------------------------------------------ */

export function CtaBand({
  title,
  description,
  primaryCta,
  secondaryCta,
}: {
  title: string;
  description: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
}) {
  return (
    <Section className="border-t border-white/5">
      <div className="glass-card rounded-2xl p-8 lg:p-12 text-center max-w-3xl mx-auto">
        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">{title}</h2>
        <p className="text-sm lg:text-base text-slate-text mb-6">{description}</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <Button
            asChild
            size="lg"
            className="bg-logo-blue hover:bg-logo-light text-white font-semibold rounded-lg hover:shadow-glow"
          >
            <Link to={primaryCta.to}>
              {primaryCta.label}
              <ArrowRight className="ml-1 w-4 h-4" aria-hidden="true" />
            </Link>
          </Button>
          {secondaryCta && (
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/20 text-white bg-transparent hover:bg-white/10 hover:text-white font-medium rounded-lg"
            >
              <Link to={secondaryCta.to}>{secondaryCta.label}</Link>
            </Button>
          )}
        </div>
      </div>
    </Section>
  );
}

export function RelatedLinks({ links }: { links: { label: string; to: string }[] }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          className="inline-flex items-center gap-1 text-sm text-logo-light hover:text-white transition-colors underline underline-offset-4 decoration-logo-blue/40"
        >
          {link.label}
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}
