import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

const EVENT_TYPES = [
  'Wedding', 'Engagement', 'Reception', 'Birthday', 'Baby Shower',
  'Anniversary', 'Corporate Event', 'Private Party', 'Other',
]
const GUEST_COUNTS = ['Under 50', '50–100', '100–250', '250–500', '500–1000', '1000+']

const INIT = { name: '', phone: '', email: '', eventType: '', eventDate: '', guestCount: '', location: '', message: '' }

function validate(f) {
  const e = {}
  if (!f.name.trim())  e.name  = 'Please enter your name.'
  if (!f.phone.trim()) e.phone = 'Please enter your phone number.'
  else if (!/^[+\d\s()-]{7,15}$/.test(f.phone)) e.phone = 'Enter a valid phone number.'
  if (!f.email.trim()) e.email = 'Please enter your email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Enter a valid email.'
  if (!f.eventType)    e.eventType = 'Please select an event type.'
  if (!f.message.trim()) e.message = 'Tell us about your event.'
  return e
}

export default function Contact() {
  const [form, setForm]       = useState(INIT)
  const [errors, setErrors]   = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { ref, hasEntered }   = useInView({ threshold: 0.05 })

  const set = (field) => (e) => {
    setForm(v => ({ ...v, [field]: e.target.value }))
    if (errors[field]) setErrors(v => ({ ...v, [field]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1400))
    setSubmitting(false)
    setSubmitted(true)
  }

  const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
  const rise    = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22,1,0.36,1] } } }

  return (
    <section id="contact"
      className="relative section-py overflow-hidden"
      style={{ background: '#F7F3EE' }}
      aria-label="Contact section"
    >
      <div className="gold-rule-full absolute top-0 left-0 right-0" aria-hidden="true" />

      <div className="section-px" ref={ref}>
        <motion.div variants={stagger} initial="hidden" animate={hasEntered ? 'show' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-start">

          {/* ── Left info ─────────────────────────────────────────────── */}
          <div>
            <motion.div variants={rise} className="flex items-center gap-3 mb-6">
              <span className="gold-rule" />
              <span className="label" style={{ color: '#B98289', letterSpacing: '0.28em', fontSize: '0.6rem' }}>Get In Touch</span>
            </motion.div>

            <motion.h2 variants={rise} className="h-section mb-5" style={{ color: '#4A1F2A' }}>
              Let's Plan<br />
              <em style={{ color: '#B98289', fontStyle: 'italic' }}>Your Event.</em>
            </motion.h2>

            <motion.p variants={rise} className="body-lg mb-10" style={{ color: '#5a4a44', maxWidth: 380 }}>
              Reach out to us and our team will respond within 24 hours.
              Based in <strong style={{ color: '#4A1F2A' }}>Garividi, Vizianagaram</strong> — serving across Andhra Pradesh & Odisha.
            </motion.p>

            {/* Contact cards */}
            <motion.div variants={rise} className="flex flex-col gap-3 mb-8">
              <ContactCard icon={<PhoneIcon />} label="Call Us"
                value="+91 93475 87455" href="tel:+919347587455" />
              <ContactCard icon={<EmailIcon />} label="Email Us"
                value="hello@sriramlightings.com" href="mailto:hello@sriramlightings.com" />
              <ContactCard icon={<LocationIcon />} label="Our Location"
                value="Garividi, Vizianagaram, Andhra Pradesh" href="#" />
            </motion.div>

            {/* WhatsApp */}
            <motion.div variants={rise}>
              <a href="https://wa.me/919347587455" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 transition-all duration-300 hover:opacity-80"
                style={{
                  fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.68rem',
                  fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase',
                  padding: '11px 20px', color: '#fff', background: '#25D366',
                  textDecoration: 'none', display: 'inline-flex', alignItems: 'center',
                }}
                aria-label="Chat on WhatsApp">
                <WAIcon />
                Chat on WhatsApp
              </a>
            </motion.div>

            {/* Google Maps embed — Garividi, Vizianagaram */}
            <motion.div variants={rise}
              className="mt-8 relative overflow-hidden"
              style={{ aspectRatio: '16/9', border: '1px solid rgba(74,31,42,0.1)' }}
              aria-label="Google Maps — Garividi, Vizianagaram">
              <iframe
                title="Sriram Lightings Location — Garividi, Vizianagaram"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15164.228!2d83.4983!3d18.5504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3c4a1c1c1c1c1c%3A0x1c1c1c1c1c1c1c1c!2sGarividi%2C%20Vizianagaram%2C%20Andhra%20Pradesh%20535101!5e0!3m2!1sen!2sin!4v1691000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>

          {/* ── Right form ────────────────────────────────────────────── */}
          <motion.div variants={rise}>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div key="success"
                  initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center gap-6 text-center p-12 min-h-[520px]"
                  style={{ background: '#EDE5DC', border: '1px solid rgba(198,161,91,0.2)' }}>
                  <div className="w-14 h-14 flex items-center justify-center"
                    style={{ background: 'rgba(74,31,42,0.08)', border: '1px solid rgba(74,31,42,0.2)', borderRadius: 2 }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4A1F2A" strokeWidth="1.5" strokeLinecap="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem',
                      fontWeight: 300, color: '#4A1F2A', marginBottom: 10 }}>
                      Message Received!
                    </h3>
                    <p className="body-lg" style={{ color: '#5a4a44', maxWidth: 300 }}>
                      Thank you for reaching out. Our team will contact you within 24 hours to begin planning your perfect event.
                    </p>
                  </div>
                  <button onClick={() => { setSubmitted(false); setForm(INIT) }}
                    className="btn-outline-dark">
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} noValidate
                  className="flex flex-col gap-4 p-8 md:p-10"
                  style={{ background: '#EDE5DC', border: '1px solid rgba(198,161,91,0.15)' }}
                  aria-label="Event enquiry form">

                  <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem',
                    fontWeight: 400, color: '#4A1F2A', marginBottom: 6 }}>
                    Tell Us About Your Event
                  </h3>

                  {/* Row 1 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Full Name *" error={errors.name}>
                      <input type="text" value={form.name} onChange={set('name')}
                        placeholder="Your full name" className={inp(errors.name)}
                        aria-required="true" aria-invalid={!!errors.name} />
                    </Field>
                    <Field label="Phone Number *" error={errors.phone}>
                      <input type="tel" value={form.phone} onChange={set('phone')}
                        placeholder="+91 93475 87455" className={inp(errors.phone)}
                        aria-required="true" aria-invalid={!!errors.phone} />
                    </Field>
                  </div>

                  {/* Email */}
                  <Field label="Email Address *" error={errors.email}>
                    <input type="email" value={form.email} onChange={set('email')}
                      placeholder="your@email.com" className={inp(errors.email)}
                      aria-required="true" aria-invalid={!!errors.email} />
                  </Field>

                  {/* Row 3 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Event Type *" error={errors.eventType}>
                      <select value={form.eventType} onChange={set('eventType')}
                        className={inp(errors.eventType)} aria-required="true">
                        <option value="">Select event type</option>
                        {EVENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </Field>
                    <Field label="Event Date">
                      <input type="date" value={form.eventDate} onChange={set('eventDate')}
                        className={inp()} />
                    </Field>
                  </div>

                  {/* Row 4 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Expected Guests">
                      <select value={form.guestCount} onChange={set('guestCount')} className={inp()}>
                        <option value="">Select range</option>
                        {GUEST_COUNTS.map(g => <option key={g} value={g}>{g}</option>)}
                      </select>
                    </Field>
                    <Field label="Venue / Location">
                      <input type="text" value={form.location} onChange={set('location')}
                        placeholder="City or venue name" className={inp()} />
                    </Field>
                  </div>

                  {/* Message */}
                  <Field label="About Your Event *" error={errors.message}>
                    <textarea value={form.message} onChange={set('message')}
                      placeholder="Share your vision, theme, special requirements…"
                      rows={4} className={`${inp(errors.message)} resize-none`}
                      aria-required="true" />
                  </Field>

                  {/* Submit */}
                  <button type="submit" disabled={submitting}
                    className="btn-primary w-full justify-center mt-1 disabled:opacity-70"
                    aria-busy={submitting}>
                    {submitting ? (
                      <><Spinner /> Sending…</>
                    ) : 'Send Your Enquiry'}
                  </button>

                  <p className="body-sm text-center" style={{ color: 'rgba(74,31,42,0.35)', fontSize: '0.68rem' }}>
                    We respect your privacy. Your details will never be shared.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// ── Helpers ──────────────────────────────────────────────────────────────────

const inp = (err) =>
  `w-full px-3.5 py-2.5 outline-none transition-all duration-300 body-sm`
  + ` bg-[#F7F3EE] text-[#24201E] placeholder-[rgba(74,31,42,0.3)]`
  + ` border ${err ? 'border-[#B98289]' : 'border-[rgba(74,31,42,0.15)]'}`
  + ` focus:border-[rgba(74,31,42,0.45)] focus:bg-white`

function Field({ label, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="label" style={{ fontSize: '0.58rem', letterSpacing: '0.16em', color: 'rgba(74,31,42,0.55)' }}>
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }} role="alert"
            style={{ fontSize: '0.68rem', color: '#B98289', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function ContactCard({ icon, label, value, href }) {
  return (
    <a href={href}
      className="flex items-center gap-4 group transition-all duration-300 p-4"
      style={{ background: '#EDE5DC', border: '1px solid rgba(74,31,42,0.08)' }}
      aria-label={`${label}: ${value}`}>
      <span style={{ color: '#B98289' }} className="group-hover:text-[#4A1F2A] transition-colors flex-shrink-0">
        {icon}
      </span>
      <div>
        <p className="label" style={{ color: 'rgba(74,31,42,0.4)', fontSize: '0.56rem', letterSpacing: '0.16em' }}>{label}</p>
        <p className="body-sm mt-0.5" style={{ color: '#24201E', fontSize: '0.78rem' }}>{value}</p>
      </div>
    </a>
  )
}

function Spinner() {
  return (
    <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" strokeOpacity="0.2"/>
      <path d="M12 2A10 10 0 0 1 22 12"/>
    </svg>
  )
}
function PhoneIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6.24 6.24l1.17-1.17a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
}
function EmailIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
}
function LocationIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
}
function WAIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
}
