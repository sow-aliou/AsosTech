import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import Icon from '../components/Icon'

const initialForm = { name: '', email: '', subject: '', message: '' }
const formspreeEndpoint = 'https://formspree.io/f/mljnpngj'

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setSubmitted(false)
    setSubmitError('')
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }))
  }

  async function submit(event) {
    event.preventDefault()
    if (isSubmitting) return

    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Veuillez indiquer votre nom.'
    if (!form.email.trim()) nextErrors.email = 'Veuillez indiquer votre adresse e-mail.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Veuillez saisir une adresse e-mail valide.'
    if (!form.subject.trim()) nextErrors.subject = 'Veuillez renseigner le sujet.'
    if (!form.message.trim()) nextErrors.message = 'Veuillez décrire votre projet.'
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    setSubmitted(false)
    setSubmitError('')
    setIsSubmitting(true)

    try {
      let response
      try {
        response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(form),
        })
      } catch {
        setSubmitError('Impossible de joindre le service d’envoi. Vérifiez votre connexion, puis réessayez.')
        return
      }

      let result
      try {
        result = await response.json()
      } catch {
        setSubmitError(response.ok
          ? 'Le service a renvoyé une réponse illisible. Votre message n’a pas été confirmé.'
          : 'L’envoi a échoué. Veuillez réessayer.')
        return
      }

      if (!response.ok || result?.ok === false) {
        const details = Array.isArray(result?.errors)
          ? result.errors.map((error) => error?.message).filter(Boolean).join(' ')
          : ''
        setSubmitError(details || 'L’envoi a échoué. Veuillez vérifier les informations et réessayer.')
        return
      }

      setForm(initialForm)
      setErrors({})
      setSubmitted(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="contact section" id="contact">
      <div className="container contact__grid">
        <div className="contact__info" data-reveal="left">
          <SectionTitle
            eyebrow="Contact"
            icon="mail"
            title="Parlons de votre projet."
            description="Présentez-nous vos besoins. Nous vous aiderons à identifier une solution adaptée."
          />
          <div className="contact-detail">
            <span><Icon name="mail" size={20} /></span>
            <div><small>E-mail professionnel</small><strong>À définir</strong></div>
          </div>
          <div className="contact-detail">
            <span><Icon name="pin" size={20} /></span>
            <div><small>WhatsApp</small><strong>À définir</strong></div>
          </div>
        </div>
        <form className="contact-form" data-reveal="right" onSubmit={submit} noValidate>
          <div className="form-row">
            <label>
              Nom complet
              <input name="name" value={form.name} onChange={updateField} placeholder="Votre nom" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
              {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
            </label>
            <label>
              Adresse e-mail
              <input name="email" type="email" value={form.email} onChange={updateField} placeholder="vous@exemple.com" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
              {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
            </label>
          </div>
          <label>
            Sujet
            <input name="subject" value={form.subject} onChange={updateField} placeholder="Objet de votre demande" required aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'subject-error' : undefined} />
            {errors.subject && <span className="field-error" id="subject-error">{errors.subject}</span>}
          </label>
          <label>
            Message
            <textarea name="message" rows="5" value={form.message} onChange={updateField} placeholder="Décrivez votre besoin..." required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />
            {errors.message && <span className="field-error" id="message-error">{errors.message}</span>}
          </label>
          {submitError && <p className="form-error" role="alert">{submitError}</p>}
          {submitted && <p className="form-success" role="status">Merci pour votre message ! Il a bien été envoyé.</p>}
          <button className="btn btn-primary contact-form__submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Envoi en cours...' : 'Envoyer la demande'} <Icon name="arrow" size={18} />
          </button>
        </form>
      </div>
    </section>
  )
}
