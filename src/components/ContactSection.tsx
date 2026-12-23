import { useState } from 'react';
import { Send } from 'lucide-react';
import { withBase } from '@/lib/base';

const FORM_URL = 'https://formspree.io/f/mbdvaajj';
const EMAIL = 'asimalipeerzada@gmail.com';
const NAME_MAX = 50;
// Room for a pasted job description or short spec.
const MESSAGE_MAX = 1500;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

const TOPICS = [
  'Full-Time / Contract Role',
  'New System',
  'Existing System',
  'Backend Development',
  'Automation',
  'API / Integration',
  'Not sure yet',
];

type Field = 'name' | 'email' | 'message';
type Errors = Partial<Record<Field, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'failed';

function validate(data: FormData): Errors {
  const text = (key: Field) => String(data.get(key) ?? '').trim();
  const errors: Errors = {};
  if (!text('name')) errors.name = 'Enter your name.';
  if (!text('email')) errors.email = 'Enter your email address so I can reply.';
  else if (!EMAIL_REGEX.test(text('email')))
    errors.email = 'Check the email address. It should look like name@example.com.';
  if (!text('message')) errors.message = 'Write a short message.';
  return errors;
}

const LABEL = 'text-[13px] font-medium text-white/75 font-inter';
const control = (invalid: boolean) =>
  `bg-surface-input text-white rounded-lg px-3.5 text-[16px] sm:text-[14.5px] font-inter placeholder:text-[#A6A6A6] w-full border transition-[border-color,box-shadow] outline-none focus:ring-2 ${
    invalid
      ? 'border-[#FF6B52] focus:ring-[#FF6B52]/40'
      : 'border-white/12 focus:border-orange focus:ring-orange/40'
  }`;

function FieldError({ id, message }: { readonly id: string; readonly message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-[13px] text-[#FF8A75] font-inter">
      {message}
    </p>
  );
}

const ContactSection = () => {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [length, setLength] = useState(0);

  const clearError = (field: Field) =>
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));

  const describe = (field: Field) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
  });

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    const firstInvalid = (['name', 'email', 'message'] as const).find((f) => found[f]);
    if (firstInvalid) {
      setStatus('idle');
      form.querySelector<HTMLElement>(`#contact-${firstInvalid}`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(FORM_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (!response.ok) throw new Error(`Form service answered ${response.status}`);
      form.reset();
      setLength(0);
      setStatus('sent');
    } catch {
      // The text stays in the form, and the message offers email instead.
      setStatus('failed');
    }
  };

  return (
    <section
      id="contact-form-section"
      className="w-full flex flex-col items-start pt-22.5 lg:pt-30 pb-10 scroll-mt-18 sm:scroll-mt-24"
    >
      <h2 className="text-[34px] xs:text-[38px] sm:text-[64px] lg:text-[84px] font-bold text-white text-left leading-[100%] tracking-normal font-display">
        LET’S BUILD <br />
        <span className="text-ghost">YOUR NEXT SYSTEM</span>
      </h2>

      <p className="text-[15px] sm:text-[16px] text-muted leading-[155%] font-inter max-w-150 mt-5 w-full text-pretty">
        Available for full-time and contract backend engineering roles. Share the
        position, project scope or technical requirements, and I will respond by
        email.
      </p>

      {/* `action` and `method` keep the form working if JavaScript never loads. */}
      <form
        action={FORM_URL}
        method="POST"
        noValidate
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-5 mt-9 sm:mt-10"
      >
        <div className="flex flex-col sm:flex-row gap-5 min-w-0">
          <div className="flex flex-1 min-w-0 flex-col gap-2">
            <label htmlFor="contact-name" className={LABEL}>
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={NAME_MAX}
              onChange={() => clearError('name')}
              className={`${control(!!errors.name)} h-11.5`}
              {...describe('name')}
            />
            <FieldError id="contact-name-error" message={errors.name} />
          </div>

          <div className="flex flex-1 min-w-0 flex-col gap-2">
            <label htmlFor="contact-email" className={LABEL}>
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@company.com"
              onChange={() => clearError('email')}
              className={`${control(!!errors.email)} h-11.5`}
              {...describe('email')}
            />
            <FieldError id="contact-email-error" message={errors.email} />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contact-looking-for" className={LABEL}>
            What are you looking for?{' '}
            <span className="text-muted font-normal">(optional)</span>
          </label>
          <div className="relative w-full">
            <select
              id="contact-looking-for"
              name="lookingFor"
              defaultValue=""
              className={`${control(false)} h-11.5 appearance-none pr-10 cursor-pointer`}
            >
              <option value="" className="bg-canvas text-white">
                Select…
              </option>
              {TOPICS.map((topic) => (
                <option key={topic} value={topic} className="bg-canvas text-white">
                  {topic}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <label htmlFor="contact-message" className={LABEL}>
              Message
            </label>
            {/* Only worth showing once the limit is in sight. */}
            {length > MESSAGE_MAX - 300 && (
              <span className="text-[12px] tabular-nums text-muted font-inter">
                {MESSAGE_MAX - length} characters left
              </span>
            )}
          </div>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            maxLength={MESSAGE_MAX}
            placeholder="Position, project scope or technical requirements"
            onChange={(e) => {
              setLength(e.target.value.length);
              clearError('message');
            }}
            className={`${control(!!errors.message)} py-3 min-h-32 resize-y`}
            {...describe('message')}
          />
          <FieldError id="contact-message-error" message={errors.message} />
        </div>

        <button
          type="submit"
          disabled={status === 'sending'}
          className="h-12 w-full sm:w-fit sm:px-8 rounded-xl bg-cta hover:bg-[#b23d13] font-inter text-[14.5px] font-semibold text-white shadow-cta transition-[background-color,transform] active:scale-[0.99] cursor-pointer disabled:opacity-60 disabled:cursor-default inline-flex items-center justify-center gap-2"
        >
          {status === 'sending' ? (
            'Sending…'
          ) : (
            <>
              Send message
              <Send size={15} strokeWidth={2.2} aria-hidden="true" />
            </>
          )}
        </button>

        {/* Always mounted, so screen readers announce the change. */}
        <div role="status" className="empty:hidden text-[14.5px] leading-[155%] font-inter">
          {status === 'sent' && (
            <p className="text-white">Message sent. Thank you, I will respond by email.</p>
          )}
          {status === 'failed' && (
            <p className="text-[#FF8A75]">
              The message could not be sent, and your text is still here. Try again, or write to{' '}
              <a href={`mailto:${EMAIL}`} className="underline underline-offset-3 text-white">
                {EMAIL}
              </a>
              .
            </p>
          )}
        </div>
      </form>

      <p className="mt-6 text-[14px] text-muted font-inter">
        Prefer email? Write to{' '}
        <a href={`mailto:${EMAIL}`} className="text-orange hover:underline underline-offset-3">
          {EMAIL}
        </a>{' '}
        or{' '}
        <a
          href={withBase('/Asim_Ali_Resume.pdf')}
          download
          className="text-orange hover:underline underline-offset-3"
        >
          download my resume
        </a>
        .
      </p>
    </section>
  );
};

export default ContactSection;
