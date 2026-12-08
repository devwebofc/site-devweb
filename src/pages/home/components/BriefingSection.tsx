import React, { useEffect, useMemo, useRef, useState } from 'react';
import styles from './BriefingSection.module.css';
import { SITE } from '../../../seo/siteConfig';
import {
  Answers,
  Field,
  ProjectType,
  PROJECT_LABEL,
  buildFlow,
  buildMessage,
  isVisible,
  validateStep,
  CONTACT_STEP_ID,
} from '../data/briefing';

interface BriefingSectionProps {
  onClose: () => void;
}

const DRAFT_KEY = 'dw-briefing-draft';
const MAX_TEXT = 800;

interface Draft {
  answers: Answers;
  step: number;
}

const loadDraft = (): Draft | null => {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw) as Draft;
    return d && typeof d.answers === 'object' && typeof d.step === 'number' ? d : null;
  } catch {
    return null;
  }
};

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" />
  </svg>
);

export const BriefingSection: React.FC<BriefingSectionProps> = ({ onClose }) => {
  const [draft] = useState(loadDraft);
  const [answers, setAnswers] = useState<Answers>(draft?.answers ?? {});
  const [stepIndex, setStepIndex] = useState(draft?.step ?? 0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [resumed, setResumed] = useState(!!draft && draft.step > 0);
  const viewRef = useRef<HTMLDivElement>(null);

  const type = answers.tipo as ProjectType | undefined;
  const flow = useMemo(() => buildFlow(type), [type]);
  const step = flow[Math.min(stepIndex, flow.length - 1)];
  const isLast = step.id === CONTACT_STEP_ID;

  // Antes da escolha do tipo, mostramos um progresso mínimo
  const totalSteps = type ? flow.length : 14;
  const progressPercent = Math.round(((stepIndex + 1) / totalSteps) * 100);

  // Rascunho local: quem fechar no meio não perde as respostas
  useEffect(() => {
    if (sent) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ answers, step: stepIndex }));
    } catch {
      /* armazenamento indisponível */
    }
  }, [answers, stepIndex, sent]);

  const goTo = (index: number) => {
    setErrors({});
    setStepIndex(index);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    requestAnimationFrame(() => viewRef.current?.focus({ preventScroll: true }));
  };

  const setValue = (id: string, value: string | string[]) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: '' }));
  };

  const toggleMulti = (id: string, value: string) => {
    const current = (answers[id] as string[] | undefined) ?? [];
    setValue(id, current.includes(value) ? current.filter((v) => v !== value) : [...current, value]);
  };

  const whatsappUrl = () =>
    `${SITE.whatsapp}?text=${encodeURIComponent(buildMessage(type as ProjectType, answers))}`;

  const handleNext = () => {
    const errs = validateStep(step, answers);
    if (Object.keys(errs).length) {
      setErrors(errs);
      const first = document.getElementById(`bf-${Object.keys(errs)[0]}`);
      first?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (!isLast) {
      goTo(stepIndex + 1);
      return;
    }
    const url = whatsappUrl();
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    else window.location.href = url; // navegador bloqueou a nova aba
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* armazenamento indisponível */
    }
    setSent(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const restart = () => {
    setAnswers({});
    setSent(false);
    setResumed(false);
    goTo(0);
  };

  const renderField = (field: Field) => {
    if (!isVisible(field, answers)) return null;
    const value = answers[field.id];
    const error = errors[field.id];
    const fieldId = `bf-${field.id}`;
    const labelId = `${fieldId}-label`;
    const label = (
      <span className={styles.formLabel} id={labelId}>
        {field.label}
        {field.required ? <span className={styles.req}> *</span> : null}
        {field.kind === 'chips-multi' ? <span className={styles.hintInline}> · escolha quantas quiser</span> : null}
      </span>
    );
    const errorNode = error ? (
      <span className={styles.fieldError} role="alert">
        {error}
      </span>
    ) : null;

    if (field.kind === 'cards') {
      return (
        <div key={field.id} id={fieldId} className={styles.fieldGroup}>
          <div className={styles.optionsGrid} role="group" aria-labelledby={labelId}>
            <span className={styles.srOnly} id={labelId}>
              {field.label}
            </span>
            {field.options!.map((opt) => {
              const v = opt.value ?? opt.label;
              const selected = value === v;
              return (
                <button
                  type="button"
                  key={v}
                  aria-pressed={selected}
                  className={`${styles.optionCard} ${selected ? styles.selected : ''}`}
                  onClick={() => {
                    if (field.id === 'tipo' && value !== v) {
                      // Trocar o tipo descarta as respostas próprias do tipo anterior
                      setAnswers((prev) => {
                        const keep: Answers = {};
                        const common = buildFlow(v as ProjectType).filter(
                          (s) => !/^(lp|inst|sis)-/.test(s.id)
                        );
                        common.forEach((s) =>
                          s.fields.forEach((f) => {
                            if (prev[f.id] !== undefined) keep[f.id] = prev[f.id];
                          })
                        );
                        return { ...keep, tipo: v };
                      });
                      setErrors({});
                    } else {
                      setValue(field.id, v);
                    }
                  }}
                >
                  <span className={styles.optionHeader}>
                    <span className={styles.optionIcon} aria-hidden="true">
                      {opt.icon}
                    </span>
                    <span className={styles.optionCheck}>{selected && <CheckIcon />}</span>
                  </span>
                  <span className={styles.optionLabel}>{opt.label}</span>
                  {opt.desc && <span className={styles.optionDesc}>{opt.desc}</span>}
                </button>
              );
            })}
          </div>
          {errorNode}
        </div>
      );
    }

    if (field.kind === 'chips' || field.kind === 'chips-multi') {
      const multi = field.kind === 'chips-multi';
      return (
        <div key={field.id} id={fieldId} className={styles.fieldGroup}>
          {label}
          <div className={styles.chips} role="group" aria-labelledby={labelId}>
            {field.options!.map((opt) => {
              const v = opt.value ?? opt.label;
              const selected = multi ? ((value as string[] | undefined) ?? []).includes(v) : value === v;
              return (
                <button
                  type="button"
                  key={v}
                  aria-pressed={selected}
                  className={`${styles.chip} ${selected ? styles.chipOn : ''}`}
                  onClick={() => (multi ? toggleMulti(field.id, v) : setValue(field.id, selected ? '' : v))}
                >
                  {multi && <span className={styles.chipBox}>{selected && <CheckIcon />}</span>}
                  {opt.label}
                </button>
              );
            })}
          </div>
          {errorNode}
        </div>
      );
    }

    const common = {
      id: `${fieldId}-input`,
      className: `${styles.formInput} ${error ? styles.inputError : ''}`,
      placeholder: field.placeholder,
      value: (value as string) ?? '',
      maxLength: MAX_TEXT,
      'aria-invalid': !!error,
      'aria-required': !!field.required,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setValue(field.id, e.target.value),
    };

    return (
      <label key={field.id} id={fieldId} className={styles.formRow} htmlFor={common.id}>
        {label}
        {field.kind === 'textarea' ? (
          <textarea {...common} rows={3} className={`${common.className} ${styles.textarea}`} />
        ) : (
          <input
            {...common}
            type={field.kind === 'text' ? 'text' : field.kind}
            inputMode={field.kind === 'tel' ? 'tel' : field.kind === 'email' ? 'email' : undefined}
            autoComplete={
              field.id === 'nome' ? 'name' : field.kind === 'tel' ? 'tel' : field.kind === 'email' ? 'email' : undefined
            }
          />
        )}
        {field.hint && <span className={styles.hint}>{field.hint}</span>}
        {errorNode}
      </label>
    );
  };

  const contactName = ((answers.nome as string) || '').trim();

  return (
    <section className={styles.briefingOverlay} id="briefing">
      <div className={styles.gridFrame}>
        <header className={styles.topNav}>
          <div className={styles.brandWrap}>
            <span className={styles.brandLogo}>DevWeb</span>
            <span className={styles.brandBadge}>
              {type ? `Briefing · ${PROJECT_LABEL[type]}` : 'Briefing'}
            </span>
          </div>
          <button type="button" className={styles.closeBtn} onClick={onClose} title="Voltar ao site">
            ✕ Fechar
          </button>
        </header>

        {!sent && (
          <div className={styles.progressContainer}>
            <div
              className={styles.progressBar}
              style={{ width: `${progressPercent}%` }}
              role="progressbar"
              aria-label="Progresso do briefing"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        )}

        <div className={styles.contentArea}>
          <svg
            className={styles.topoBg}
            viewBox="0 0 600 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M0,100 C150,40 300,160 450,120 C520,100 580,70 600,80" stroke="#2E382E" strokeWidth="1.2" strokeOpacity="0.3" />
            <path d="M0,160 C120,110 280,210 420,170 C500,150 560,110 600,120" stroke="#2E382E" strokeWidth="1.4" strokeOpacity="0.4" />
            <path d="M0,220 C100,170 240,260 400,220 C480,200 550,150 600,160" stroke="#2E382E" strokeWidth="1.8" strokeOpacity="0.5" />
            <path d="M100,280 C200,220 320,140 420,80" stroke="#E8502A" strokeWidth="2.4" strokeDasharray="10 8" />
          </svg>

          {!sent ? (
            <div className={styles.questionView} key={step.id} ref={viewRef} tabIndex={-1}>
              {resumed && stepIndex > 0 && (
                <div className={styles.resumeNote}>
                  <span>Continuamos de onde você parou.</span>
                  <button type="button" onClick={restart}>
                    Começar do zero
                  </button>
                </div>
              )}
              <span className={styles.questionEyebrow}>
                {step.eyebrow}
                {type && (
                  <span className={styles.stepCount}>
                    {' '}
                    · Etapa {stepIndex + 1} de {flow.length}
                  </span>
                )}
              </span>
              <h2 className={styles.questionTitle}>{step.title}</h2>
              <p className={styles.questionSubtitle}>{step.subtitle}</p>

              <div className={styles.fields}>{step.fields.map(renderField)}</div>

              <div className={styles.navActions}>
                {stepIndex > 0 && (
                  <button type="button" className={styles.btnBack} onClick={() => goTo(stepIndex - 1)}>
                    ← Voltar
                  </button>
                )}
                <button type="button" className={styles.btnNext} onClick={handleNext}>
                  {isLast ? 'Enviar pelo WhatsApp →' : 'Avançar →'}
                </button>
              </div>
              {Object.values(errors).some(Boolean) && (
                <p className={styles.formError} role="alert">
                  Confira os campos destacados para continuar.
                </p>
              )}
            </div>
          ) : (
            <div className={styles.resultsView}>
              <header className={styles.resultsHeader}>
                <span className={styles.resultsEyebrow}>Briefing enviado</span>
                <h1 className={styles.resultsTitle}>Obrigado{contactName ? `, ${contactName}` : ''}!</h1>
              </header>

              <div className={styles.ctaBox}>
                <div className={styles.ctaText}>
                  <h3>Seu briefing está pronto no WhatsApp da DevWeb</h3>
                  <p>
                    Abrimos o WhatsApp com todas as suas respostas. Falta só tocar em enviar na
                    conversa. Se o WhatsApp não abriu, use o botão abaixo.
                  </p>
                </div>

                <div className={styles.ctaButtons}>
                  <a className={styles.btnPrimaryWhatsapp} href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                    <span>💬</span> Abrir WhatsApp novamente
                  </a>
                  <button type="button" className={styles.btnSecondaryAction} onClick={onClose}>
                    Voltar ao site
                  </button>
                </div>
              </div>

              <button type="button" className={styles.btnRestart} onClick={restart}>
                ↺ Refazer briefing do início
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BriefingSection;
