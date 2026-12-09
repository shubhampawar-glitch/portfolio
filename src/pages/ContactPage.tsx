import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  Check,
  Copy,
  Send,
} from 'lucide-react';
import { PageRoute, PROFILE } from '../data/portfolioData';

interface ContactPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenBooking: () => void;
  onSound: () => void;
}

export function ContactPage({
  onNavigate,
  onOpenBooking,
  onSound,
}: ContactPageProps) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [messageError, setMessageError] = useState(false);
  const [statusState, setStatusState] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let isValid = true;

    const emailVal = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
      setEmailError(true);
      isValid = false;
    } else {
      setEmailError(false);
    }

    const msgVal = message.trim();
    if (msgVal.length < 5) {
      setMessageError(true);
      isValid = false;
    } else {
      setMessageError(false);
    }

    if (!isValid) return;

    onSound();
    setStatusState('submitting');

    const subject = encodeURIComponent(`Portfolio Contact from ${emailVal}`);
    const body = encodeURIComponent(
      `${msgVal}\n\n--\nSent from portfolio contact form by: ${emailVal}`
    );
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      window.location.href = mailtoUrl;
      setStatusState('sent');
    }, 350);
  };

  const handleCopyEmail = async () => {
    onSound();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored in sandbox
    }
  };

  return (
    <>
      {/* PAGE HEADER SECTION */}
      <div className="p-5 border-b border-light-outline dark:border-dark-outline">
        <h1 className="text-[12px] font-mono uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-1">
          Contact
        </h1>
        <p className="text-[20px] leading-[26px] tracking-[-0.3px] font-semibold text-light-on-surface dark:text-dark-on-surface">
          Let&apos;s talk about what you&apos;re building
        </p>
      </div>

      {/* SUB-NAVIGATION ROW */}
      <div className="px-5 py-3 border-b border-light-outline dark:border-dark-outline flex items-center justify-between gap-3 bg-light-surface-container/40 dark:bg-dark-surface-container/40">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 text-[12px] text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors font-medium whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Home</span>
        </button>

        <span className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full border border-light-outline dark:border-dark-outline text-[11px] font-medium text-light-secondary dark:text-dark-secondary bg-light-surface dark:bg-dark-surface whitespace-nowrap">
          <span className="inline-flex rounded-full h-2 w-2 bg-accent" aria-hidden="true" />
          <span>Open to work</span>
        </span>
      </div>

      {/* FASTEST ROUTES SECTION */}
      <section className="p-5 border-b border-light-outline dark:border-dark-outline">
        <h2 className="text-[11px] font-mono font-medium uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-3">
          Fastest routes
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              onSound();
              onOpenBooking();
            }}
            className="group p-4 rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary flex flex-col justify-between text-left transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3 w-full">
              <Calendar className="w-5 h-5" aria-hidden="true" />
              <ArrowUpRight
                className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </div>
            <div>
              <div className="font-medium text-[13px] mb-0.5">
                Book a 15-minute call
              </div>
              <div className="text-[11px] opacity-80">
                Calendly – pick any open slot
              </div>
            </div>
          </button>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            onClick={onSound}
            className="group p-4 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface flex flex-col justify-between transition-all duration-150 hover:border-light-on-surface dark:hover:border-dark-on-surface hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between mb-3">
              <BadgeCheck className="w-5 h-5" aria-hidden="true" />
              <ArrowUpRight
                className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-light-secondary dark:text-dark-secondary"
                aria-hidden="true"
              />
            </div>
            <div>
              <div className="font-medium text-[13px] mb-0.5">
                Connect on LinkedIn
              </div>
              <div className="text-[11px] text-light-secondary dark:text-dark-secondary font-mono">
                {PROFILE.linkedinHandle}
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* SEND A MESSAGE FORM SECTION */}
      <section className="p-5">
        <h2 className="text-[15px] leading-5 tracking-[-0.2px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-1">
          Send a message
        </h2>
        <p className="text-[12px] leading-4 text-light-secondary dark:text-dark-secondary mb-4">
          Write here and it lands in my inbox. Roles, freelance work, or a question about something
          I&apos;ve built – all welcome.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="user-email"
              className="block text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface mb-1.5"
            >
              Your email
            </label>
            <input
              id="user-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError(false);
              }}
              placeholder="you@company.com"
              className={`w-full px-3.5 py-2 text-[12px] rounded border bg-transparent text-light-on-surface dark:text-dark-on-surface placeholder:text-light-secondary dark:placeholder:text-dark-secondary focus:outline-none transition-colors ${
                emailError
                  ? 'border-error'
                  : 'border-light-outline dark:border-dark-outline focus:border-light-on-surface dark:focus:border-dark-on-surface'
              }`}
            />
            {emailError && (
              <span className="block text-[11px] text-error mt-1">
                Please enter a valid email address.
              </span>
            )}
          </div>

          <div>
            <label
              htmlFor="user-message"
              className="block text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface mb-1.5"
            >
              Your message
            </label>
            <textarea
              id="user-message"
              rows={5}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (messageError) setMessageError(false);
              }}
              placeholder="Hey Shubham, let's collaborate on..."
              className={`w-full px-3.5 py-2 text-[12px] rounded border bg-transparent text-light-on-surface dark:text-dark-on-surface placeholder:text-light-secondary dark:placeholder:text-dark-secondary focus:outline-none transition-colors resize-y ${
                messageError
                  ? 'border-error'
                  : 'border-light-outline dark:border-dark-outline focus:border-light-on-surface dark:focus:border-dark-on-surface'
              }`}
            />
            {messageError && (
              <span className="block text-[11px] text-error mt-1">
                Please enter a message (at least 5 characters).
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={statusState === 'submitting'}
            className={`w-full py-2.5 px-4 rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-medium text-[12px] hover:opacity-90 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer ${
              statusState === 'submitting' ? 'opacity-75' : ''
            }`}
          >
            <span>
              {statusState === 'submitting'
                ? 'Opening mail client...'
                : statusState === 'sent'
                ? 'Message Prepared'
                : 'Send message'}
            </span>
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <div className="flex items-center justify-center gap-2 pt-1 text-[11px] text-light-secondary dark:text-dark-secondary font-mono flex-wrap">
            <span>
              Goes straight to{' '}
              <a
                href={`mailto:${PROFILE.email}`}
                className="underline hover:text-light-on-surface dark:hover:text-dark-on-surface"
              >
                {PROFILE.email}
              </a>
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-light-outline dark:border-dark-outline text-[10px] hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors cursor-pointer"
              title="Copy email address"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-2.5 h-2.5 text-accent" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-2.5 h-2.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {statusState === 'sent' && (
            <div className="p-3 rounded border border-accent bg-accent/10 text-light-on-surface dark:text-dark-on-surface text-[12px] text-center">
              Opening your email client to send to {PROFILE.email}. Thank you!
            </div>
          )}
        </form>
      </section>
    </>
  );
}
