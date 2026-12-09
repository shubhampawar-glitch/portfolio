import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, Check, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSound: () => void;
}

const SLOTS = [
  { day: 'Thu, Dec 10', times: ['10:30 AM IST', '2:00 PM IST', '5:30 PM IST'] },
  { day: 'Fri, Dec 11', times: ['11:00 AM IST', '3:30 PM IST', '6:00 PM IST'] },
  { day: 'Mon, Dec 14', times: ['10:00 AM IST', '1:30 PM IST', '4:30 PM IST'] },
];

export function BookingModal({ isOpen, onClose, onSound }: BookingModalProps) {
  const [selectedDay, setSelectedDay] = useState(SLOTS[0].day);
  const [selectedTime, setSelectedTime] = useState(SLOTS[0].times[0]);
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setConfirmed(false);
    setError('');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeSlotGroup = SLOTS.find((s) => s.day === selectedDay) ?? SLOTS[0];

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address for the calendar invite.');
      return;
    }
    setError('');
    onSound();
    setConfirmed(true);
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg overflow-hidden shadow-2xl">
        <div className="px-5 py-3.5 border-b border-light-outline dark:border-dark-outline flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-accent" aria-hidden="true" />
            <h2
              id="booking-modal-title"
              className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface"
            >
              Book a 15-minute call
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
            aria-label="Close booking dialog"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {confirmed ? (
          <div className="p-5 space-y-4">
            <div className="p-3.5 rounded-md border border-accent/40 bg-accent/10 flex items-start gap-2.5">
              <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-[12px] leading-[18px] text-light-on-surface dark:text-dark-on-surface">
                <div className="font-medium">
                  Slot requested: {selectedDay} at {selectedTime}
                </div>
                <div className="text-light-secondary dark:text-dark-secondary mt-0.5">
                  Send the invite confirmation directly via your email client or Calendly.
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                  `15-min Call Request: ${selectedDay} at ${selectedTime}`
                )}&body=${encodeURIComponent(
                  `Hi Shubham,\n\nI'd like to book the ${selectedDay} (${selectedTime}) 15-minute slot.\n\nTopic: ${
                    topic || 'Product / AI Engineering collaboration'
                  }\nReply-to: ${email}`
                )}`}
                className="flex-1 py-2 px-3 rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-[12px] font-medium text-center hover:opacity-90 transition-opacity"
              >
                Send Calendar Request
              </a>
              <a
                href={PROFILE.calendlyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 py-2 px-3 rounded-md border border-light-outline dark:border-dark-outline text-[12px] font-medium hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors"
              >
                <span>Calendly</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="p-5 space-y-4">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-2">
                Select Day
              </span>
              <div className="grid grid-cols-3 gap-2">
                {SLOTS.map((slot) => (
                  <button
                    key={slot.day}
                    type="button"
                    onClick={() => {
                      onSound();
                      setSelectedDay(slot.day);
                      setSelectedTime(slot.times[0]);
                    }}
                    className={`py-2 px-2 rounded border text-[11px] font-mono transition-colors cursor-pointer ${
                      selectedDay === slot.day
                        ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                        : 'border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-secondary dark:hover:border-dark-secondary'
                    }`}
                  >
                    {slot.day}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-2">
                Select Time (15 min)
              </span>
              <div className="grid grid-cols-3 gap-2">
                {activeSlotGroup.times.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => {
                      onSound();
                      setSelectedTime(time);
                    }}
                    className={`py-1.5 px-2 rounded border text-[11px] font-mono transition-colors cursor-pointer ${
                      selectedTime === time
                        ? 'border-accent bg-accent/10 text-light-on-surface dark:text-dark-on-surface font-medium'
                        : 'border-light-outline dark:border-dark-outline text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-email"
                className="block text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface mb-1"
              >
                Your email
              </label>
              <input
                id="booking-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-3 py-2 text-[12px] rounded border border-light-outline dark:border-dark-outline bg-transparent text-light-on-surface dark:text-dark-on-surface placeholder:text-light-secondary dark:placeholder:text-dark-secondary focus:outline-none focus:border-light-on-surface dark:focus:border-dark-on-surface"
              />
            </div>

            <div>
              <label
                htmlFor="booking-topic"
                className="block text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface mb-1"
              >
                What are we discussing? (optional)
              </label>
              <input
                id="booking-topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Product role, AI workflow, or freelance build"
                className="w-full px-3 py-2 text-[12px] rounded border border-light-outline dark:border-dark-outline bg-transparent text-light-on-surface dark:text-dark-on-surface placeholder:text-light-secondary dark:placeholder:text-dark-secondary focus:outline-none focus:border-light-on-surface dark:focus:border-dark-on-surface"
              />
            </div>

            {error && <p className="text-[11px] text-error">{error}</p>}

            <div className="flex items-center justify-between gap-2 pt-1">
              <a
                href={PROFILE.calendlyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-mono text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface underline underline-offset-4"
              >
                <span>Open Calendly</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-[12px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
              >
                Confirm slot
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
