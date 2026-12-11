import React, { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';

interface ContactSectionProps {
  prefillSummary?: string;
  sectionLabel?: string;
}

interface FormErrors {
  institution?: string;
  email?: string;
  summary?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefillSummary = '',
  sectionLabel = '(06) NUEVOS ENCARGOS',
}) => {
  const [institution, setInstitution] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState('IDENTIDAD DE MARCA');
  const [summary, setSummary] = useState(prefillSummary);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [referenceCode, setReferenceCode] = useState('');

  useEffect(() => {
    if (prefillSummary) {
      setSummary(prefillSummary);
      setSubmitted(false);
      setErrors({});
    }
  }, [prefillSummary]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (institution.trim().length < 2) {
      nextErrors.institution = 'Ingresá tu nombre o el de tu institución (mín. 2 caracteres).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Ingresá una casilla de correo electrónico válida.';
    }
    if (summary.trim().length < 15) {
      nextErrors.summary = 'Contanos brevemente sobre el proyecto y los plazos (mín. 15 caracteres).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    const code = `ATL-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setReferenceCode(code);
    setSubmitted(true);
    setInstitution('');
    setEmail('');
    setSummary('');
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="relative px-gutter-md md:px-page-margin py-section border-b border-outline"
    >
      <span
        aria-hidden="true"
        className="absolute top-3 left-4 md:left-6 font-label text-label-sm text-on-surface select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="absolute top-3 right-4 md:right-6 font-label text-label-sm text-on-surface select-none"
      >
        +
      </span>

      <div className="grid grid-cols-12 gap-gutter-md mb-gutter-lg">
        <div className="col-span-12">
          <span className="font-label text-label-md uppercase text-on-surface">
            {sectionLabel}
          </span>
        </div>
      </div>

      {/* Giant Email Headline */}
      <div className="pb-gutter-xl border-b border-outline">
        <a
          href="mailto:hola@atlas-estudio.example"
          className="block atlas-display-lg uppercase text-on-surface hover:text-accent transition-colors duration-state-change ease-state-change break-all"
        >
          HOLA@ATLAS-ESTUDIO.EXAMPLE
        </a>
      </div>

      {/* Minimal Inquiry Form */}
      <div className="grid grid-cols-12 gap-x-0 gap-y-gutter-xl md:gap-x-gutter-xl pt-gutter-xl">
        <div className="col-span-12 md:col-span-5 min-w-0 flex flex-col gap-gutter-md">
          <p className="font-body text-body-md text-on-surface max-w-md">
            Para identidades de museos, plataformas web culturales o encargos de movimiento para exhibiciones, escribinos directamente o dejanos tu consulta aquí abajo.
          </p>
          <div className="flex flex-col gap-gutter-xs pt-gutter-sm">
            <span className="font-label text-label-sm uppercase text-muted">
              ESTUDIO PALERMO — HONDURAS 4882, BUENOS AIRES
            </span>
            <span className="font-label text-label-sm uppercase text-muted">
              ESTUDIO SAN TELMO — DEFENSA 742, BUENOS AIRES
            </span>
          </div>
        </div>

        <div className="col-span-12 md:col-span-7 min-w-0">
          <form
            id="atlas-contact-form"
            onSubmit={handleSubmit}
            noValidate
            className="grid w-full min-w-0 grid-cols-1 md:grid-cols-2 gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-xs w-full min-w-0">
              <label htmlFor="contact-institution" className="font-label text-label-md uppercase text-on-surface">
                NOMBRE / INSTITUCIÓN
              </label>
              <input
                id="contact-institution"
                type="text"
                required
                aria-invalid={Boolean(errors.institution)}
                aria-describedby={errors.institution ? 'error-institution' : undefined}
                value={institution}
                onChange={(e) => {
                  setInstitution(e.target.value);
                  if (errors.institution) setErrors((prev) => ({ ...prev, institution: undefined }));
                }}
                placeholder="Fundación Casa del Astillero"
                className={`w-full px-gutter-md py-gutter-md bg-surface text-on-surface placeholder:text-muted border rounded-none font-body text-body-md focus:outline-none ${
                  errors.institution ? 'border-accent' : 'border-outline focus:border-accent'
                }`}
              />
              {errors.institution && (
                <span id="error-institution" className="font-label text-[11px] uppercase text-accent-ink">
                  {errors.institution}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-gutter-xs w-full min-w-0">
              <label htmlFor="contact-email" className="font-label text-label-md uppercase text-on-surface">
                CORREO ELECTRÓNICO
              </label>
              <div
                className={`relative flex items-center border bg-surface focus-within:border-accent ${
                  errors.email ? 'border-accent' : 'border-outline'
                }`}
              >
                <span aria-hidden="true" className="pl-gutter-md text-on-surface">
                  <Mail className="w-4 h-4 stroke-[1.5]" />
                </span>
                <input
                  id="contact-email"
                  type="email"
                  required
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="curaduria@institucion.example"
                  inputMode="email"
                  className="w-full min-w-0 px-gutter-md py-gutter-md bg-transparent text-on-surface placeholder:text-muted border-0 rounded-none font-body text-body-md focus:ring-0 focus:outline-none"
                />
              </div>
              {errors.email && (
                <span id="error-email" className="font-label text-[11px] uppercase text-accent-ink">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-gutter-xs w-full min-w-0 md:col-span-2">
              <span className="font-label text-label-md uppercase text-on-surface">
                DISCIPLINA PRINCIPAL
              </span>
              <div className="grid w-full min-w-0 grid-cols-2 sm:grid-cols-4 border-t border-l border-outline">
                {[
                  'IDENTIDAD DE MARCA',
                  'ARCHIVO DIGITAL',
                  'MOVIMIENTO CINÉTICO',
                  'DIRECCIÓN DE ARTE',
                ].map((item) => {
                  const active = discipline === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setDiscipline(item)}
                      className={`min-h-[40px] min-w-0 px-gutter-sm py-gutter-sm break-words leading-tight border-r border-b border-outline font-label text-[11px] tracking-[0.06em] uppercase transition-colors duration-state-change cursor-pointer ${
                        active
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface text-on-surface hover:bg-accent hover:text-on-accent'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs w-full min-w-0 md:col-span-2">
              <label htmlFor="contact-summary" className="font-label text-label-md uppercase text-on-surface">
                RESUMEN DEL PROYECTO / PLAZOS
              </label>
              <textarea
                id="contact-summary"
                rows={3}
                required
                aria-invalid={Boolean(errors.summary)}
                aria-describedby={errors.summary ? 'error-summary' : undefined}
                value={summary}
                onChange={(e) => {
                  setSummary(e.target.value);
                  if (errors.summary) setErrors((prev) => ({ ...prev, summary: undefined }));
                }}
                placeholder="Identidad de exhibición, archivo digital y dirección de movimiento para otoño de 2026..."
                className={`w-full px-gutter-md py-gutter-md bg-surface text-on-surface placeholder:text-muted border rounded-none font-body text-body-md focus:outline-none resize-none ${
                  errors.summary ? 'border-accent' : 'border-outline focus:border-accent'
                }`}
              />
              {errors.summary && (
                <span id="error-summary" className="font-label text-[11px] uppercase text-accent-ink">
                  {errors.summary}
                </span>
              )}
            </div>

            {Object.keys(errors).length > 0 && (
              <div
                role="alert"
                className="md:col-span-2 border border-outline bg-surface-inverted text-on-surface-inverted px-gutter-md py-gutter-sm font-label text-label-sm uppercase"
              >
                ERROR EN EL FORMULARIO: REVISÁ LOS CAMPOS MARCADOS ANTES DE ENVIAR.
              </div>
            )}

            <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm">
              <button
                type="submit"
                className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-gutter-md bg-primary text-on-primary border border-outline rounded-none font-label text-label-lg uppercase tracking-widest transition-colors duration-state-change ease-state-change hover:bg-accent hover:text-on-accent hover:border-outline cursor-pointer whitespace-nowrap shrink-0"
              >
                ENVIAR CONSULTA
              </button>

              {submitted ? (
                <div
                  role="status"
                  className="flex flex-wrap items-center gap-gutter-sm"
                >
                  <span className="font-label text-label-sm uppercase bg-accent text-on-accent px-gutter-sm py-gutter-xs font-medium tabular-nums">
                    CONSULTA REGISTRADA [{referenceCode}] — RESPONDEREMOS DENTRO DE LAS 48 HS
                  </span>
                </div>
              ) : (
                <span className="font-label text-label-sm uppercase text-muted">
                  RESPUESTA DENTRO DE LAS 48 HORAS
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
