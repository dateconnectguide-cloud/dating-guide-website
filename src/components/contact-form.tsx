import { Link } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'

import { Check } from './icons'

type State = 'idle' | 'pending' | 'success' | 'error'

// To add a new reason, add it here AND in public/contact-form.html.
const subjects = [
  'General question',
  'Suggest a topic',
  'Correction or update',
  'Partnership enquiry',
]

const field =
  'mt-2 block w-full rounded-xl border border-mist bg-white px-4 py-3 text-base text-navy-900 placeholder:text-slate/60 focus:border-teal-400 focus:ring-4 focus:ring-teal-300/30 focus:outline-none disabled:opacity-60'
const label = 'block text-[15px] font-semibold text-navy-900'

export function ContactForm() {
  const [state, setState] = useState<State>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'pending') return
    const form = event.currentTarget
    const body = new URLSearchParams()
    new FormData(form).forEach((value, key) => body.append(key, String(value)))
    setState('pending')
    try {
      const response = await fetch('/contact-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Submission failed')
      const isUnprocessedRegistration = /\bdata-netlify\s*=/i.test(
        await response.text(),
      )
      if (isUnprocessedRegistration) throw new Error('Form handling is unavailable')
      form.reset()
      setState('success')
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div role="status" className="rounded-2xl border border-teal-200 bg-teal-100 p-8">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-teal-400 text-navy-950">
          <Check width={24} height={24} />
        </span>
        <h2 className="mt-4 text-2xl font-semibold text-navy-900">
          Thanks — your message was received
        </h2>
        <p className="mt-2 text-navy-800/80">
          We read every message and aim to reply within a few working days.
        </p>
        <button
          type="button"
          className="btn btn-dark mt-6"
          onClick={() => setState('idle')}
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      name="contact"
      method="POST"
      action="/contact-form.html"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
      onChange={() => {
        if (state === 'error') setState('idle')
      }}
      className="rounded-2xl border border-mist bg-white p-6 shadow-[0_20px_50px_-30px_rgba(15,31,61,0.35)] sm:p-8"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Leave this empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <fieldset disabled={state === 'pending'} className="grid gap-5">
        <legend className="sr-only">Your message</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className={label}>
            Your name
            <input name="name" autoComplete="name" required maxLength={100} className={field} />
          </label>
          <label className={label}>
            Email address
            <input
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              maxLength={254}
              className={field}
            />
          </label>
        </div>
        <label className={label}>
          What’s it about?
          <select name="subject" className={field} defaultValue={subjects[0]}>
            {subjects.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          Message
          <textarea
            name="message"
            required
            rows={6}
            maxLength={3000}
            className={field}
            placeholder="Please don’t include passwords, financial details, or other sensitive information."
          />
        </label>
        <label className="flex items-start gap-3 text-[15px] text-slate">
          <input
            name="consent"
            type="checkbox"
            value="yes"
            required
            className="mt-1 h-5 w-5 shrink-0 accent-teal-600"
          />
          <span>
            I am 18 or older and agree that my message will be handled as
            described in the{' '}
            <Link to="/privacy-policy" className="link">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        <div>
          <button type="submit" className="btn btn-dark w-full sm:w-auto">
            {state === 'pending' ? 'Sending…' : 'Send message'}
          </button>
        </div>
        {state === 'error' && (
          <p role="alert" className="rounded-xl bg-red-50 p-4 text-[15px] text-red-800">
            Your message couldn’t be confirmed as sent. Your details are still
            here — please try again in a moment.
          </p>
        )}
      </fieldset>
    </form>
  )
}
