import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, AlertCircle, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { submitLead, CONTACT_EMAIL, type LeadPayload } from '@/lib/forms/submit';

const schema = z.object({
  name: z.string().min(2, 'Please enter your full name.'),
  workEmail: z.string().min(1, 'Work email is required.').email('Enter a valid work email.'),
  organization: z.string().min(2, 'Please enter your organization.'),
  role: z.string().optional(),
  message: z.string().min(10, 'Please add a little more detail (at least 10 characters).'),
  consent: z.boolean().refine((value) => value === true, {
    message: 'Please acknowledge the privacy notice to continue.',
  }),
  // Honeypot — expected to stay empty.
  company_website: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

type Status =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success' }
  | { kind: 'fallback'; mailtoHref: string }
  | { kind: 'error'; message: string };

export default function LeadForm({
  formType,
  messageLabel,
  submitLabel,
}: {
  formType: LeadPayload['formType'];
  messageLabel: string;
  submitLabel: string;
}) {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { company_website: '' },
  });

  const onSubmit = async (values: FormValues) => {
    setStatus({ kind: 'submitting' });
    const result = await submitLead({ ...values, formType });
    if (result.status === 'success') {
      setStatus({ kind: 'success' });
      reset();
    } else if (result.status === 'fallback') {
      setStatus({ kind: 'fallback', mailtoHref: result.mailtoHref });
    } else {
      setStatus({ kind: 'error', message: result.message });
    }
  };

  if (status.kind === 'success') {
    return (
      <div role="status" className="glass-card rounded-2xl p-6 lg:p-8 max-w-xl">
        <div className="flex items-center gap-3 text-white">
          <CheckCircle2 className="w-6 h-6 text-logo-blue" aria-hidden="true" />
          <h2 className="text-lg font-bold">Thank you — your request was sent</h2>
        </div>
        <p className="mt-3 text-sm text-slate-text">
          Our team will be in touch shortly. If you need us sooner, email{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-logo-light underline underline-offset-4"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    );
  }

  const fieldError = (id: keyof FormValues) =>
    errors[id] ? (
      <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-400">
        {errors[id]?.message as string}
      </p>
    ) : null;

  const describedBy = (id: keyof FormValues) => (errors[id] ? `${id}-error` : undefined);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="glass-card rounded-2xl p-6 lg:p-8 max-w-xl">
      {/* Honeypot: visually hidden, ignored by humans, tempting to bots. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="company_website">Company website</label>
        <input
          id="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('company_website')}
        />
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-white mb-1.5">
            Full name <span className="text-red-400">*</span>
          </Label>
          <Input
            id="name"
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
            className="bg-white/5 border-white/15 text-white"
            {...register('name')}
          />
          {fieldError('name')}
        </div>

        <div>
          <Label htmlFor="workEmail" className="text-white mb-1.5">
            Work email <span className="text-red-400">*</span>
          </Label>
          <Input
            id="workEmail"
            type="email"
            autoComplete="email"
            aria-required="true"
            aria-invalid={!!errors.workEmail}
            aria-describedby={describedBy('workEmail')}
            className="bg-white/5 border-white/15 text-white"
            {...register('workEmail')}
          />
          {fieldError('workEmail')}
        </div>

        <div>
          <Label htmlFor="organization" className="text-white mb-1.5">
            Organization <span className="text-red-400">*</span>
          </Label>
          <Input
            id="organization"
            autoComplete="organization"
            aria-required="true"
            aria-invalid={!!errors.organization}
            aria-describedby={describedBy('organization')}
            className="bg-white/5 border-white/15 text-white"
            {...register('organization')}
          />
          {fieldError('organization')}
        </div>

        <div>
          <Label htmlFor="role" className="text-white mb-1.5">
            Role / job title
          </Label>
          <Input
            id="role"
            autoComplete="organization-title"
            className="bg-white/5 border-white/15 text-white"
            {...register('role')}
          />
        </div>

        <div>
          <Label htmlFor="message" className="text-white mb-1.5">
            {messageLabel} <span className="text-red-400">*</span>
          </Label>
          <Textarea
            id="message"
            rows={4}
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={describedBy('message')}
            className="bg-white/5 border-white/15 text-white"
            {...register('message')}
          />
          {fieldError('message')}
        </div>

        <div className="flex items-start gap-2.5">
          <input
            id="consent"
            type="checkbox"
            aria-required="true"
            aria-invalid={!!errors.consent}
            aria-describedby={describedBy('consent')}
            className="mt-1 h-4 w-4 rounded border-white/30 bg-white/5 accent-logo-blue"
            {...register('consent')}
          />
          <div>
            <Label htmlFor="consent" className="text-slate-text font-normal">
              I agree that AIClinTrack may use these details to respond to my enquiry, in line with
              its privacy practices. <span className="text-red-400">*</span>
            </Label>
            {fieldError('consent')}
          </div>
        </div>
      </div>

      {status.kind === 'error' && (
        <p role="alert" className="mt-4 flex items-center gap-2 text-sm text-red-400">
          <AlertCircle className="w-4 h-4" aria-hidden="true" />
          {status.message}
        </p>
      )}

      {status.kind === 'fallback' && (
        <div role="status" className="mt-4 text-sm text-slate-text">
          <p className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-logo-blue" aria-hidden="true" />
            Your request is ready to send by email.
          </p>
          <a
            href={status.mailtoHref}
            className="mt-2 inline-block text-logo-light underline underline-offset-4"
          >
            Open your email client to finish sending
          </a>
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={status.kind === 'submitting'}
        className="mt-6 w-full bg-logo-blue hover:bg-logo-light text-white font-semibold rounded-lg hover:shadow-glow"
      >
        {status.kind === 'submitting' ? 'Sending…' : submitLabel}
      </Button>

      <p className="mt-4 text-xs text-slate-text/70">
        Prefer email? Reach us directly at{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-logo-light underline underline-offset-4">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </form>
  );
}
