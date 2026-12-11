import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Check,
  CheckCircle2,
  Compass,
  Eye,
  FileText,
  KeyRound,
  Meh,
  MinusCircle,
  PlusCircle,
  RotateCcw,
  Send,
  Smile,
  Sprout,
  Sun,
  Wrench,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EMPTY_ANSWERS,
  FormAnswers,
  QUESTIONS,
} from '../data/questions';

interface FeedbackFormProps {
  answers: FormAnswers;
  onChangeAnswer: (key: keyof FormAnswers, value: string) => void;
  onResetAnswers: () => void;
  onSubmitFeedback: () => { ok: boolean; errorMsg?: string };
  lastSubmitted: FormAnswers | null;
  onStartNewForm: () => void;
}

function getOptionIcon(questionId: string, option: string) {
  if (questionId === 'q2') {
    if (option === 'Observator') return <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />;
    if (option === 'Analist') return <BarChart3 className="h-4 w-4 shrink-0" aria-hidden="true" />;
    return <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  if (questionId === 'q3') {
    if (option === 'Excelent') return <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />;
    if (option === 'Bine') return <Smile className="h-4 w-4 shrink-0" aria-hidden="true" />;
    return <Meh className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  if (questionId === 'q4') {
    if (option.includes('instrumente')) return <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />;
    return <Sprout className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  if (questionId === 'q5') {
    if (option.includes('instrumente')) return <PlusCircle className="h-4 w-4 shrink-0" aria-hidden="true" />;
    if (option.includes('des')) return <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />;
    return <MinusCircle className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  return null;
}

export function FeedbackForm({
  answers,
  onChangeAnswer,
  onResetAnswers,
  onSubmitFeedback,
  lastSubmitted,
  onStartNewForm,
}: FeedbackFormProps) {
  const [validationError, setValidationError] = useState<string | null>(null);
  const [missingKeys, setMissingKeys] = useState<string[]>([]);
  const firstInputRef = useRef<HTMLInputElement | null>(null);

  const completedCount = QUESTIONS.filter(
    (q) => answers[q.id as keyof FormAnswers].trim().length > 0
  ).length;

  const handleGenerateAnonCode = () => {
    const randomNum = Math.floor(100 + Math.random() * 900);
    onChangeAnswer('q0', `Elev-${randomNum}`);
    setMissingKeys((prev) => prev.filter((k) => k !== 'q0'));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const missing = QUESTIONS.filter(
      (q) => answers[q.id as keyof FormAnswers].trim().length === 0
    ).map((q) => q.id);

    if (missing.length > 0) {
      setMissingKeys(missing);
      setValidationError(
        `Te rugăm să completezi toate întrebările (${missing.length} ${
          missing.length === 1 ? 'întrebare rămasă' : 'întrebări rămase'
        }).`
      );
      const firstEl = document.getElementById(`question-${missing[0]}`);
      firstEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const res = onSubmitFeedback();
    if (!res.ok) {
      setValidationError(
        res.errorMsg || 'Salvarea locală nu este disponibilă în acest browser.'
      );
      return;
    }

    setValidationError(null);
    setMissingKeys([]);
  };

  const handleReset = () => {
    onResetAnswers();
    setValidationError(null);
    setMissingKeys([]);
  };

  const handleNewFormClick = () => {
    onStartNewForm();
    setValidationError(null);
    setMissingKeys([]);
    requestAnimationFrame(() => {
      firstInputRef.current?.focus();
    });
  };

  return (
    <div id="formular" className="scroll-mt-24">
      <AnimatePresence mode="wait">
        {lastSubmitted ? (
          <motion.section
            key="thanks-panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-live="polite"
            className="rounded-2xl border border-[#C6DDD4] bg-white p-6 sm:p-10 shadow-xs"
          >
            <div className="flex flex-col items-start gap-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6F4EF] text-[#0F6E5B]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-[#0F6E5B]">
                  Feedback înregistrat local
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#132A24]">
                  Mulțumim pentru feedback!
                </h2>
                <p className="max-w-xl text-base leading-relaxed text-[#425B53]">
                  Răspunsul tău a fost salvat în siguranță în memoria acestui browser și adăugat la centralizarea locală.
                </p>
              </div>

              <dl className="grid w-full grid-cols-1 gap-4 border-y border-[#E6EFEA] py-5 sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-medium text-[#5A746B]">Elev / Cod</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#132A24] truncate">
                    {lastSubmitted.q0}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#5A746B]">Echipă</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#132A24] truncate">
                    {lastSubmitted.q1}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#5A746B]">Rol și stare</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#132A24] truncate">
                    {lastSubmitted.q2} · {lastSubmitted.q3}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleNewFormClick}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0F6E5B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B5546] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                >
                  Completează un nou formular
                </button>
                <a
                  href="#rezultate"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#DCE7E0] bg-white px-5 py-2.5 text-sm font-semibold text-[#132A24] transition-colors hover:bg-[#F1F6F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                >
                  Vezi rezultatele locale
                </a>
              </div>
            </div>
          </motion.section>
        ) : (
          <motion.form
            key="feedback-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#DCE7E0] bg-white p-6 sm:p-10 shadow-xs"
          >
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E6EFEA] pb-6">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#132A24]">
                  Chestionar de reflecție
                </h2>
                <p className="mt-1 text-sm text-[#4A635B]">
                  Toate cele 6 întrebări sunt obligatorii pentru salvare.
                </p>
              </div>
              <span className="font-mono text-sm font-medium tabular-nums text-[#0F6E5B]">
                {completedCount} / {QUESTIONS.length} completate
              </span>
            </div>

            {validationError && (
              <div
                role="alert"
                className="mb-8 flex items-start gap-3 rounded-xl border border-[#F2C6C2] bg-[#FDF4F3] p-4 text-sm text-[#991B1B]"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Formular incomplet</p>
                  <p className="mt-0.5 text-[#7F1D1D]">{validationError}</p>
                </div>
              </div>
            )}

            <div className="space-y-8">
              {QUESTIONS.map((q, idx) => {
                const key = q.id as keyof FormAnswers;
                const val = answers[key];
                const hasError = missingKeys.includes(q.id) && val.trim().length === 0;
                const isGridThree = q.id === 'q2' || q.id === 'q3';

                return (
                  <fieldset
                    key={q.id}
                    id={`question-${q.id}`}
                    className={`scroll-mt-28 ${
                      idx > 0 ? 'border-t border-[#E6EFEA] pt-8' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <legend className="text-base font-semibold leading-snug text-[#132A24]">
                        <span className="mr-2 font-mono text-sm font-medium tabular-nums text-[#0F6E5B]">
                          0{q.index}.
                        </span>
                        {q.prompt}
                      </legend>

                      {q.id === 'q0' && (
                        <button
                          type="button"
                          onClick={handleGenerateAnonCode}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6E5B] hover:text-[#0B5546] hover:underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706] rounded-sm"
                        >
                          <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Generează cod anonim</span>
                        </button>
                      )}
                    </div>

                    {q.type === 'text' ? (
                      <div className="mt-3.5">
                        <input
                          ref={q.id === 'q0' ? firstInputRef : undefined}
                          type="text"
                          name={q.id}
                          value={val}
                          placeholder={q.placeholder}
                          aria-label={q.prompt}
                          aria-invalid={hasError}
                          onChange={(e) => {
                            onChangeAnswer(key, e.target.value);
                            if (e.target.value.trim()) {
                              setMissingKeys((prev) => prev.filter((k) => k !== q.id));
                            }
                          }}
                          className={`w-full rounded-xl border bg-[#FAFCFB] px-4 py-3.5 text-base text-[#132A24] placeholder:text-[#7D948C] transition-colors focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6E5B] ${
                            hasError
                              ? 'border-[#DC2626] bg-[#FDF4F3]'
                              : 'border-[#C8D8D0] hover:border-[#8DB2A5]'
                          }`}
                        />
                        {hasError && (
                          <p className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                            Câmp obligatoriu — introdu numele sau un cod.
                          </p>
                        )}
                      </div>
                    ) : (
                      <div
                        className={`mt-4 grid gap-3 ${
                          isGridThree
                            ? 'grid-cols-1 sm:grid-cols-3'
                            : 'grid-cols-1'
                        }`}
                      >
                        {q.options?.map((option) => {
                          const selected = val === option;
                          const icon = getOptionIcon(q.id, option);

                          return (
                            <label
                              key={option}
                              className={`group relative flex min-h-[52px] cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-sm sm:text-[15px] font-medium transition-all duration-150 select-none focus-within:ring-2 focus-within:ring-[#D97706] focus-within:ring-offset-1 ${
                                selected
                                  ? 'border-[#0F6E5B] bg-[#EAF4F0] text-[#0D3D33]'
                                  : hasError
                                  ? 'border-[#F2C6C2] bg-[#FDF8F7] text-[#132A24] hover:border-[#0F6E5B]/60'
                                  : 'border-[#DCE7E0] bg-[#F8FBFA] text-[#1D3B33] hover:border-[#8FB7A9] hover:bg-[#F0F7F4]'
                              }`}
                            >
                              <input
                                type="radio"
                                name={q.id}
                                value={option}
                                checked={selected}
                                onChange={() => {
                                  onChangeAnswer(key, option);
                                  setMissingKeys((prev) =>
                                    prev.filter((k) => k !== q.id)
                                  );
                                }}
                                className="sr-only"
                              />
                              <span className="flex items-center gap-2.5 leading-snug">
                                {icon && (
                                  <span
                                    className={
                                      selected
                                        ? 'text-[#0F6E5B]'
                                        : 'text-[#5D7A70] group-hover:text-[#0F6E5B]'
                                    }
                                  >
                                    {icon}
                                  </span>
                                )}
                                <span>{option}</span>
                              </span>

                              <span
                                aria-hidden="true"
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                  selected
                                    ? 'border-[#0F6E5B] bg-[#0F6E5B] text-white'
                                    : 'border-[#B4C9C0] bg-white group-hover:border-[#0F6E5B]'
                                }`}
                              >
                                {selected && <Check className="h-3 w-3 stroke-[3]" />}
                              </span>
                            </label>
                          );
                        })}
                        {hasError && (
                          <p className="col-span-full text-xs font-medium text-[#B91C1C]">
                            Selectează una dintre opțiunile de mai sus.
                          </p>
                        )}
                      </div>
                    )}
                  </fieldset>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6EFEA] pt-6">
              <button
                type="button"
                onClick={handleReset}
                disabled={
                  JSON.stringify(answers) === JSON.stringify(EMPTY_ANSWERS)
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#DCE7E0] bg-white px-4 py-2.5 text-sm font-medium text-[#425B53] transition-colors hover:bg-[#F3F7F5] hover:text-[#132A24] disabled:opacity-45 disabled:pointer-events-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Resetează</span>
              </button>

              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#0F6E5B] px-6 py-3 text-sm sm:text-base font-semibold text-white transition-all hover:bg-[#0B5546] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Trimite feedbackul</span>
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
