'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle2 } from 'lucide-react'

const demoSchema = z.object({
  nome: z.string().min(2, 'Campo obbligatorio'),
  cognome: z.string().min(2, 'Campo obbligatorio'),
  organizzazione: z.string().min(2, 'Campo obbligatorio'),
  ruolo: z.string().min(2, 'Campo obbligatorio'),
  email: z.string().email('Email non valida'),
  telefono: z.string().min(8, 'Numero non valido'),
  note: z.string().optional(),
})

type DemoFormData = z.infer<typeof demoSchema>

const techSchema = z.object({
  nome: z.string().min(2, 'Campo obbligatorio'),
  email: z.string().email('Email non valida'),
  ruolo: z.string().min(2, 'Campo obbligatorio'),
  argomento: z.string().min(5, 'Descrivi l\'argomento'),
})

type TechFormData = z.infer<typeof techSchema>

function FormField({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-dark uppercase tracking-wide">{label}</label>
      {children}
      {error && <span className="text-xs text-error">{error}</span>}
    </div>
  )
}

const inputClass = "w-full px-4 py-3 rounded-md border text-sm text-dark placeholder-text-muted focus:outline-none focus:border-primary transition-colors"
const inputStyle = { borderColor: '#D8DEE8', background: '#ffffff' }

export function DemoForm() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<DemoFormData>({
    resolver: zodResolver(demoSchema),
  })

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800))
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: '#2A7D4F' }}>
          <CheckCircle2 size={32} color="white" />
        </div>
        <h3 className="font-semibold text-dark mb-2" style={{ fontSize: '20px' }}>Richiesta inviata correttamente</h3>
        <p className="text-text-muted text-sm">Un membro del nostro team ti contatterà entro 24 ore lavorative.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Nome" error={errors.nome?.message}>
          <input
            {...register('nome')}
            className={inputClass}
            style={inputStyle}
            placeholder="Mario"
          />
        </FormField>
        <FormField label="Cognome" error={errors.cognome?.message}>
          <input
            {...register('cognome')}
            className={inputClass}
            style={inputStyle}
            placeholder="Rossi"
          />
        </FormField>
      </div>
      <FormField label="Organizzazione" error={errors.organizzazione?.message}>
        <input
          {...register('organizzazione')}
          className={inputClass}
          style={inputStyle}
          placeholder="Autostrade S.p.A."
        />
      </FormField>
      <FormField label="Ruolo" error={errors.ruolo?.message}>
        <input
          {...register('ruolo')}
          className={inputClass}
          style={inputStyle}
          placeholder="Responsabile Ufficio Sinistri"
        />
      </FormField>
      <FormField label="Email aziendale" error={errors.email?.message}>
        <input
          {...register('email')}
          type="email"
          className={inputClass}
          style={inputStyle}
          placeholder="mario.rossi@autostrade.it"
        />
      </FormField>
      <FormField label="Telefono" error={errors.telefono?.message}>
        <input
          {...register('telefono')}
          type="tel"
          className={inputClass}
          style={inputStyle}
          placeholder="+39 02 1234567"
        />
      </FormField>
      <FormField label="Note (opzionale)" error={errors.note?.message}>
        <textarea
          {...register('note')}
          rows={3}
          className={inputClass}
          style={inputStyle}
          placeholder="Descrivi brevemente le tue esigenze o il numero di utenti coinvolti..."
        />
      </FormField>
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full justify-center mt-2"
      >
        {isSubmitting ? 'Invio in corso...' : 'Richiedi Demo'}
      </button>
      <p className="text-xs text-text-muted text-center">
        Trattamento dati secondo la nostra{' '}
        <a href="#" className="text-primary hover:underline">Privacy Policy</a>
      </p>
    </form>
  )
}

export function TechForm() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<TechFormData>({
    resolver: zodResolver(techSchema),
  })

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 600))
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4" style={{ background: '#2A7D4F' }}>
          <CheckCircle2 size={28} color="white" />
        </div>
        <h3 className="font-semibold text-dark mb-2">Messaggio inviato</h3>
        <p className="text-text-muted text-sm">Il team tecnico risponderà entro 24 ore lavorative.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <FormField label="Nome" error={errors.nome?.message}>
        <input
          {...register('nome')}
          className={inputClass}
          style={inputStyle}
          placeholder="Mario Rossi"
        />
      </FormField>
      <FormField label="Email" error={errors.email?.message}>
        <input
          {...register('email')}
          type="email"
          className={inputClass}
          style={inputStyle}
          placeholder="email@organizzazione.it"
        />
      </FormField>
      <FormField label="Ruolo" error={errors.ruolo?.message}>
        <input
          {...register('ruolo')}
          className={inputClass}
          style={inputStyle}
          placeholder="Responsabile IT"
        />
      </FormField>
      <FormField label="Argomento" error={errors.argomento?.message}>
        <textarea
          {...register('argomento')}
          rows={4}
          className={inputClass}
          style={inputStyle}
          placeholder="Descrivi la tua domanda tecnica..."
        />
      </FormField>
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-outline-primary w-full justify-center mt-2"
      >
        {isSubmitting ? 'Invio...' : 'Contatta il Team Tecnico'}
      </button>
    </form>
  )
}
