import { actions, isInputError } from 'astro:actions';
import { useState, type FormEvent } from 'react';

type Status = 'idle' | 'sending' | 'sent';
type FieldErrors = Partial<Record<'name' | 'email' | 'message', string[]>>;

const inputClass =
  'mt-1 block w-full rounded border border-skin-line bg-skin-fill p-2 focus:border-skin-accent focus:outline-none';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setStatus('sending');
    setFormError('');
    setFieldErrors({});

    try {
      const { error } = await actions.contact(formData);
      if (!error) {
        setStatus('sent');
        return;
      }
      if (isInputError(error)) setFieldErrors(error.fields);
      else setFormError(error.message);
    } catch {
      setFormError('Your message could not be sent. Please try again later.');
    }
    setStatus('idle');
  }

  if (status === 'sent') {
    return <p role="status">Success. Thank you!</p>;
  }

  const errorFor = (field: keyof FieldErrors) =>
    fieldErrors[field] && (
      <span id={`${field}-error`} role="alert" className="text-sm">
        {fieldErrors[field].join(' ')}
      </span>
    );

  const describe = (field: keyof FieldErrors) => ({
    'aria-invalid': Boolean(fieldErrors[field]),
    'aria-describedby': fieldErrors[field] ? `${field}-error` : undefined,
  });

  return (
    <form method="POST" onSubmit={handleSubmit}>
      <div hidden>
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p>
        <label>
          Name
          <input
            type="text"
            name="name"
            autoComplete="name"
            maxLength={100}
            required
            className={inputClass}
            {...describe('name')}
          />
        </label>
        {errorFor('name')}
      </p>
      <p>
        <label>
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            maxLength={254}
            required
            className={inputClass}
            {...describe('email')}
          />
        </label>
        {errorFor('email')}
      </p>
      <p>
        <label>
          Message
          <textarea
            name="message"
            rows={6}
            maxLength={5000}
            required
            className={inputClass}
            {...describe('message')}
          />
        </label>
        {errorFor('message')}
      </p>
      {formError && <p role="alert">{formError}</p>}
      <p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="rounded border border-skin-line px-4 py-2 hover:text-skin-accent disabled:opacity-50"
        >
          {status === 'sending' ? 'Sending…' : 'Send'}
        </button>
      </p>
    </form>
  );
}
