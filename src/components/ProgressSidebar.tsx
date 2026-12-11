import { Check, Lock } from 'lucide-react';
import { FormAnswers, QUESTIONS } from '../data/questions';

interface ProgressSidebarProps {
  answers: FormAnswers;
  isSubmitted: boolean;
}

export function ProgressSidebar({ answers, isSubmitted }: ProgressSidebarProps) {
  const completedCount = isSubmitted
    ? QUESTIONS.length
    : QUESTIONS.filter(
        (q) => answers[q.id as keyof FormAnswers].trim().length > 0
      ).length;

  const pct = Math.round((completedCount / QUESTIONS.length) * 100);

  const handleJump = (questionId: string) => {
    const el = document.getElementById(`question-${questionId}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <aside className="lg:sticky lg:top-24 space-y-8">
      {/* Editorial Intro */}
      <div className="space-y-3">
        <p className="text-xs font-semibold tracking-wider text-[#0F6E5B]">
          Feedback · Reflecție de proiect
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.15] tracking-tight text-[#132A24]">
          Formular de feedback pentru elevi
        </h1>
        <p className="text-base leading-relaxed text-[#425B53]">
          Experiența ta contează! Spune-ne cum ai trăit acest proiect și ce ai descoperit pe parcurs.
        </p>
      </div>

      {/* Live Progress Card (single-elevation, hairline border) */}
      <section
        id="progres"
        aria-label="Progres completare formular"
        className="scroll-mt-24 rounded-2xl border border-[#DCE7E0] bg-white p-6"
      >
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-semibold text-[#132A24]">
            Progres completare
          </span>
          <span className="font-mono text-sm font-medium tabular-nums text-[#0F6E5B]">
            {completedCount} din {QUESTIONS.length}
          </span>
        </div>

        <div
          role="progressbar"
          aria-valuenow={completedCount}
          aria-valuemin={0}
          aria-valuemax={QUESTIONS.length}
          aria-label={`${completedCount} din ${QUESTIONS.length} întrebări completate`}
          className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#E3EEE8]"
        >
          <div
            className="h-full rounded-full bg-[#0F6E5B] transition-all duration-300 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>

        <ol className="mt-5 divide-y divide-[#EEF4F0]">
          {QUESTIONS.map((q) => {
            const val = answers[q.id as keyof FormAnswers].trim();
            const done = isSubmitted || val.length > 0;

            return (
              <li key={q.id}>
                <button
                  type="button"
                  onClick={() => handleJump(q.id)}
                  disabled={isSubmitted}
                  className="flex w-full items-center justify-between gap-3 py-2.5 text-left text-sm transition-colors hover:text-[#0F6E5B] disabled:pointer-events-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706] rounded-md"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-mono tabular-nums ${
                        done
                          ? 'bg-[#0F6E5B] text-white'
                          : 'bg-[#EDF3F0] text-[#4A635B]'
                      }`}
                    >
                      {done ? (
                        <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                      ) : (
                        q.index
                      )}
                    </span>
                    <span
                      className={`truncate ${
                        done
                          ? 'font-medium text-[#132A24]'
                          : 'text-[#4A635B]'
                      }`}
                    >
                      {q.shortLabel}
                    </span>
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#637D74] shrink-0">
                    {done ? 'Complet' : 'Necesar'}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Privacy / Local storage explanation */}
      <section
        id="confidentialitate"
        className="scroll-mt-24 rounded-2xl border border-[#DCE7E0] bg-[#EEF5F1] p-5"
      >
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#0F6E5B]" aria-hidden="true" />
          <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed text-[#2D473F]">
            <p className="font-semibold text-[#132A24]">
              Salvare exclusiv locală
            </p>
            <p>
              Răspunsurile sunt salvate numai pe acest dispozitiv și nu sunt transmise automat profesorului. Folosește un cod în locul numelui dacă este necesară anonimizarea.
            </p>
          </div>
        </div>
      </section>
    </aside>
  );
}
