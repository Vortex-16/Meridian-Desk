import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  Clock,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type {
  BookingFormInput,
  BookingRequest,
  BookingStatus,
  SessionType,
  UserProfile,
} from '../types/workspace';
import { validateBookingInput } from '../utils/workspaceLogic';

interface BookingsViewProps {
  bookings: BookingRequest[];
  activeProfile: UserProfile | null;
  onCreateBooking: (input: BookingFormInput) => BookingRequest;
  onUpdateBookingStatus: (bookingId: string, status: BookingStatus) => void;
}

const SESSION_TYPES: SessionType[] = [
  'Design Critique',
  'Architecture Review',
  'Discovery Call',
  'Operations Audit',
];

const TIME_SLOTS = ['09:30 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM'];

export function BookingsView({
  bookings,
  activeProfile,
  onCreateBooking,
  onUpdateBookingStatus,
}: BookingsViewProps) {
  const [form, setForm] = useState<BookingFormInput>({
    sessionType: 'Design Critique',
    date: '2026-12-16',
    timeSlot: '10:00 AM',
    fullName: activeProfile?.name ?? '',
    email: activeProfile?.email ?? '',
    company: '',
    notes: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<'fullName' | 'email' | 'date' | 'timeSlot' | 'notes', string>>
  >({});
  const [submittedBooking, setSubmittedBooking] = useState<BookingRequest | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validateBookingInput(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedBooking(null);
      return;
    }

    const created = onCreateBooking(form);
    setErrors({});
    setSubmittedBooking(created);
    setForm((prev) => ({
      ...prev,
      company: '',
      notes: '',
    }));
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-[#E2E8F0] pb-5">
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] text-balance">
          Consultation &amp; Intake Desk
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Book a technical architecture review, design critique, or advisory session and manage upcoming workspace reservations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <section
          aria-labelledby="booking-form-heading"
          className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-6 lg:col-span-6"
        >
          <h2 id="booking-form-heading" className="font-display text-lg font-semibold text-[#0F172A]">
            Schedule a Session or Submit Inquiry
          </h2>
          <p className="mt-1 text-xs text-[#64748B]">
            All fields marked required are validated before confirming your time slot.
          </p>

          {submittedBooking && (
            <div
              role="status"
              className="mt-4 flex items-start gap-3 rounded-md border border-[#15803D] bg-[#F0FDF4] p-3.5 text-xs text-[#14532D]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
              <div>
                <p className="font-semibold">
                  Booking {submittedBooking.code} confirmed for {submittedBooking.date} at{' '}
                  {submittedBooking.timeSlot}
                </p>
                <p className="mt-0.5 text-[#166534]">
                  {submittedBooking.sessionType} scheduled for {submittedBooking.fullName}. Added to the upcoming ledger.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="booking-session-type"
                className="block text-xs font-medium text-[#0F172A]"
              >
                Session Type
              </label>
              <select
                id="booking-session-type"
                value={form.sessionType}
                onChange={(e) =>
                  setForm({ ...form, sessionType: e.target.value as SessionType })
                }
                className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
              >
                {SESSION_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-medium text-[#0F172A]"
                >
                  Preferred Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  aria-invalid={Boolean(errors.date)}
                  className={`mt-1.5 w-full rounded-md border px-3 py-2 font-mono text-sm text-[#0F172A] focus:outline-none ${
                    errors.date
                      ? 'border-[#B91C1C] bg-[#FEF2F2]'
                      : 'border-[#CBD5E1] bg-white focus:border-[#1D4ED8]'
                  }`}
                />
                {errors.date && (
                  <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.date}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-time-slot"
                  className="block text-xs font-medium text-[#0F172A]"
                >
                  Time Slot (PST)
                </label>
                <select
                  id="booking-time-slot"
                  value={form.timeSlot}
                  onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                  aria-invalid={Boolean(errors.timeSlot)}
                  className={`mt-1.5 w-full rounded-md border px-3 py-2 font-mono text-sm text-[#0F172A] focus:outline-none ${
                    errors.timeSlot
                      ? 'border-[#B91C1C] bg-[#FEF2F2]'
                      : 'border-[#CBD5E1] bg-white focus:border-[#1D4ED8]'
                  }`}
                >
                  <option value="">Select time...</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.timeSlot && (
                  <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.timeSlot}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-full-name"
                  className="block text-xs font-medium text-[#0F172A]"
                >
                  Full Name
                </label>
                <input
                  id="booking-full-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Alex Rivera"
                  aria-invalid={Boolean(errors.fullName)}
                  className={`mt-1.5 w-full rounded-md border px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none ${
                    errors.fullName
                      ? 'border-[#B91C1C] bg-[#FEF2F2]'
                      : 'border-[#CBD5E1] bg-white focus:border-[#1D4ED8]'
                  }`}
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-xs font-medium text-[#0F172A]"
                >
                  Email Address
                </label>
                <input
                  id="booking-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`mt-1.5 w-full rounded-md border px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none ${
                    errors.email
                      ? 'border-[#B91C1C] bg-[#FEF2F2]'
                      : 'border-[#CBD5E1] bg-white focus:border-[#1D4ED8]'
                  }`}
                />
                {errors.email && (
                  <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-company"
                className="block text-xs font-medium text-[#0F172A]"
              >
                Company or Team <span className="text-[#64748B] font-normal">(Optional)</span>
              </label>
              <input
                id="booking-company"
                type="text"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Northstar Labs"
                className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-xs font-medium text-[#0F172A]"
              >
                Project Scope &amp; Session Goals
              </label>
              <textarea
                id="booking-notes"
                rows={4}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Summarize what you want to review, key decisions needed, or timeline constraints..."
                aria-invalid={Boolean(errors.notes)}
                className={`mt-1.5 w-full rounded-md border px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none ${
                  errors.notes
                    ? 'border-[#B91C1C] bg-[#FEF2F2]'
                    : 'border-[#CBD5E1] bg-white focus:border-[#1D4ED8]'
                }`}
              />
              {errors.notes && (
                <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.notes}</span>
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Confirm Booking Request</span>
              </button>
            </div>
          </form>
        </section>

        <section
          aria-labelledby="bookings-ledger-heading"
          className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] lg:col-span-6"
        >
          <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
            <div>
              <h2 id="bookings-ledger-heading" className="font-display text-lg font-semibold text-[#0F172A]">
                Bookings Ledger
              </h2>
              <p className="text-xs text-[#64748B]">
                <span className="font-mono tabular-nums">{bookings.length}</span> total scheduled records
              </p>
            </div>
            <CalendarClock className="h-4 w-4 text-[#64748B]" />
          </div>

          {bookings.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-medium text-[#0F172A]">No bookings logged yet</p>
              <p className="mt-1 text-xs text-[#64748B]">
                Submit the consultation form to add your first scheduled session.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2E8F0]">
              {bookings.map((booking) => (
                <li key={booking.id} className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-[#64748B]">
                      <span className="font-mono tabular-nums font-semibold text-[#0F172A]">
                        {booking.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {booking.date} at {booking.timeSlot}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        booking.status === 'Confirmed'
                          ? 'text-[#15803D]'
                          : booking.status === 'Pending Review'
                          ? 'text-[#B45309]'
                          : 'text-[#B91C1C]'
                      }`}
                    >
                      {booking.status === 'Confirmed' && <CheckCircle2 className="h-3.5 w-3.5" />}
                      {booking.status === 'Pending Review' && <Clock className="h-3.5 w-3.5" />}
                      {booking.status === 'Cancelled' && <XCircle className="h-3.5 w-3.5" />}
                      <span>{booking.status}</span>
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-semibold text-[#0F172A]">
                    {booking.sessionType}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    {booking.fullName} · {booking.company} · {booking.email}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">{booking.notes}</p>

                  <div className="mt-3 flex items-center justify-end gap-2">
                    {booking.status !== 'Cancelled' ? (
                      <button
                        type="button"
                        onClick={() => onUpdateBookingStatus(booking.id, 'Cancelled')}
                        aria-label={`Cancel booking ${booking.code}`}
                        className="inline-flex items-center gap-1 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#475569] hover:border-[#B91C1C] hover:text-[#B91C1C]"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        <span>Cancel Booking</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onUpdateBookingStatus(booking.id, 'Confirmed')}
                        aria-label={`Restore booking ${booking.code}`}
                        className="inline-flex items-center gap-1 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Restore Booking</span>
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
