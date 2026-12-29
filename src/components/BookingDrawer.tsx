'use client';

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { CLINIC_PROFILE } from '@/data/clinic';
import type { TreatmentNavItem } from '@/types/clinic';
import { useSmoothScroll } from './SmoothScrollProvider';

type Props = {
  open: boolean;
  presetSlug?: string;
  onClose: () => void;
  devices: TreatmentNavItem[];
};

type Fields = {
  name: string;
  contact: string;
  channel: 'KakaoTalk' | 'WhatsApp' | 'Email' | 'Phone';
  treatment: string;
  dates: string;
  note: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: '', contact: '', channel: 'KakaoTalk', treatment: '', dates: '', note: '' };

/**
 * Consultation inquiry drawer. There is no form backend on a static export, so nothing is
 * claimed as "booked": the note is composed here and handed to a real channel the visitor picks.
 */
export default function BookingDrawer({ open, presetSlug, onClose, devices }: Props) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [composed, setComposed] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const lenis = useSmoothScroll();
  const titleId = useId();

  // Preset treatment when opened from a detail page.
  useEffect(() => {
    if (!open) return;
    setFields((f) => ({ ...f, treatment: presetSlug ?? f.treatment }));
    setComposed(null);
    setCopied(false);
  }, [open, presetSlug]);

  // Scroll lock, focus management, Escape and a simple focus trap.
  useEffect(() => {
    if (!open) return;
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    lenis.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => firstFieldRef.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      lenis.start();
      returnFocusRef.current?.focus?.();
    };
  }, [open, onClose, lenis]);

  const update = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (fields.name.trim().length < 2) next.name = 'Please add the name we should use.';
    if (fields.contact.trim().length < 5) next.contact = 'Add a KakaoTalk ID, WhatsApp number, email or phone.';
    else if (fields.channel === 'Email' && !/^\S+@\S+\.\S+$/.test(fields.contact.trim()))
      next.contact = 'That email address looks incomplete.';
    return next;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstKey = Object.keys(found)[0];
      panelRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }
    const device = devices.find((d) => d.slug === fields.treatment);
    const lines = [
      `Consultation inquiry for ${CLINIC_PROFILE.brandName}`,
      `Name: ${fields.name.trim()}`,
      `Reply via ${fields.channel}: ${fields.contact.trim()}`,
      `Interest: ${device ? device.name : 'Not sure yet, please advise after diagnosis'}`,
      fields.dates.trim() ? `Preferred dates: ${fields.dates.trim()}` : '',
      fields.note.trim() ? `Note: ${fields.note.trim()}` : '',
    ].filter(Boolean);
    setComposed(lines.join('\n'));
  };

  const copy = async () => {
    if (!composed) return;
    try {
      await navigator.clipboard.writeText(composed);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80]" role="presentation">
      <button
        type="button"
        aria-label="Close consultation inquiry"
        className="absolute inset-0 h-full w-full cursor-default bg-ink/45"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-lenis-prevent
        className="absolute inset-y-0 right-0 flex w-full max-w-[36rem] flex-col overflow-y-auto bg-bg"
      >
        <div className="flex items-start justify-between gap-6 px-6 pb-2 pt-7 md:px-10 md:pt-10">
          <h2 id={titleId} className="text-h3 leading-tight">
            Request a consultation
          </h2>
          <button type="button" onClick={onClose} className="-mr-2 -mt-1 p-2 text-ink hover:text-bronze" aria-label="Close">
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>

        {composed ? (
          <div className="flex flex-1 flex-col gap-6 px-6 pb-10 pt-4 md:px-10" aria-live="polite">
            <p className="text-body text-muted">
              Your note is ready. Nothing has been sent yet: choose how you would like to reach the concierge, and paste
              the note if the channel asks for it. Appointments are confirmed only by the clinic.
            </p>
            <pre className="whitespace-pre-wrap font-sans rounded-[2px] bg-porcelain p-5 text-[15px] leading-relaxed text-ink">
              {composed}
            </pre>
            <div className="flex flex-col gap-3">
              <button type="button" onClick={copy} className="btn-ink">
                {copied ? 'Copied to clipboard' : 'Copy note'}
              </button>
              <a href={CLINIC_PROFILE.kakaoUrl} target="_blank" rel="noopener noreferrer" className="btn-paper bg-surface">
                Open KakaoTalk channel
              </a>
              <a href={CLINIC_PROFILE.naverBookingUrl} target="_blank" rel="noopener noreferrer" className="btn-paper bg-surface">
                Book on Naver Reservation
              </a>
              <a href={CLINIC_PROFILE.phoneHref} className="link-quiet mt-2 self-start text-body">
                Or call {CLINIC_PROFILE.phoneDisplay}
              </a>
            </div>
            <button type="button" onClick={() => setComposed(null)} className="link-quiet self-start text-small text-muted">
              Edit the note
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} className="flex flex-1 flex-col gap-6 px-6 pb-10 pt-4 md:px-10">
            <p className="text-body text-muted">
              Every plan begins with an in-person diagnosis by a board-certified dermatologist. Tell us a little, and we
              will prepare your visit.
            </p>

            <Field label="Your name" error={errors.name} htmlFor="bk-name">
              <input
                ref={firstFieldRef}
                id="bk-name"
                name="name"
                autoComplete="name"
                className="field-input"
                value={fields.name}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'bk-name-err' : undefined}
                onChange={(e) => update('name', e.target.value)}
              />
            </Field>

            <fieldset>
              <legend className="mb-3 text-label font-medium text-ink">Preferred reply channel</legend>
              <div className="flex flex-wrap gap-2">
                {(['KakaoTalk', 'WhatsApp', 'Email', 'Phone'] as const).map((c) => (
                  <label
                    key={c}
                    className={`cursor-pointer rounded-[2px] px-4 py-2.5 text-small transition-colors ${
                      fields.channel === c ? 'bg-ink text-bg' : 'bg-surface text-ink hover:bg-[#e1d8cd]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="channel"
                      value={c}
                      className="sr-only"
                      checked={fields.channel === c}
                      onChange={() => update('channel', c)}
                    />
                    {c}
                  </label>
                ))}
              </div>
            </fieldset>

            <Field label={`${fields.channel} contact`} error={errors.contact} htmlFor="bk-contact">
              <input
                id="bk-contact"
                name="contact"
                inputMode={fields.channel === 'Email' ? 'email' : fields.channel === 'KakaoTalk' ? 'text' : 'tel'}
                className="field-input"
                value={fields.contact}
                aria-invalid={Boolean(errors.contact)}
                aria-describedby={errors.contact ? 'bk-contact-err' : undefined}
                onChange={(e) => update('contact', e.target.value)}
              />
            </Field>

            <Field label="Treatment of interest" htmlFor="bk-treatment">
              <select
                id="bk-treatment"
                name="treatment"
                className="field-input"
                value={fields.treatment}
                onChange={(e) => update('treatment', e.target.value)}
              >
                <option value="">Not sure yet, advise after diagnosis</option>
                {devices.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Dates you are in Seoul (optional)" htmlFor="bk-dates">
              <input
                id="bk-dates"
                name="dates"
                placeholder="e.g. 12 to 18 March"
                className="field-input"
                value={fields.dates}
                onChange={(e) => update('dates', e.target.value)}
              />
            </Field>

            <Field label="Anything we should know (optional)" htmlFor="bk-note">
              <textarea
                id="bk-note"
                name="note"
                rows={4}
                className="field-input resize-y"
                value={fields.note}
                onChange={(e) => update('note', e.target.value)}
              />
            </Field>

            <button type="submit" className="btn-ink mt-2">
              Prepare my inquiry
            </button>
            <p className="text-label text-muted">
              Your details stay in this browser until you choose a channel. {CLINIC_PROFILE.addressEnglish}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-label font-medium text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-err`} role="alert" className="mt-2 text-label text-[#8a2f22]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
