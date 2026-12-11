import { useEffect, useState } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { FeedbackForm } from './components/FeedbackForm';
import { Header } from './components/Header';
import { ProgressSidebar } from './components/ProgressSidebar';
import { ResultsSection } from './components/ResultsSection';
import {
  EMPTY_ANSWERS,
  exportFeedbackCsv,
  FeedbackRow,
  FormAnswers,
  loadStoredFeedback,
  saveStoredFeedback,
} from './data/questions';

interface BannerNotice {
  type: 'success' | 'info';
  text: string;
}

export default function App() {
  const [rows, setRows] = useState<FeedbackRow[]>(() => loadStoredFeedback().rows);
  const [answers, setAnswers] = useState<FormAnswers>(EMPTY_ANSWERS);
  const [lastSubmitted, setLastSubmitted] = useState<FormAnswers | null>(null);
  const [notice, setNotice] = useState<BannerNotice | null>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleChangeAnswer = (key: keyof FormAnswers, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetAnswers = () => {
    setAnswers(EMPTY_ANSWERS);
  };

  const handleSubmitFeedback = () => {
    const newRow: FeedbackRow = [
      new Date().toISOString(),
      answers.q0.trim(),
      answers.q1.trim(),
      answers.q2.trim(),
      answers.q3.trim(),
      answers.q4.trim(),
      answers.q5.trim(),
    ];

    const nextRows = [...rows, newRow];
    const saved = saveStoredFeedback(nextRows);
    if (!saved) {
      return {
        ok: false,
        errorMsg: 'Salvarea locală nu este disponibilă în acest browser.',
      };
    }

    setRows(nextRows);
    setLastSubmitted({
      q0: newRow[1],
      q1: newRow[2],
      q2: newRow[3],
      q3: newRow[4],
      q4: newRow[5],
      q5: newRow[6],
    });
    return { ok: true };
  };

  const handleStartNewForm = () => {
    setAnswers(EMPTY_ANSWERS);
    setLastSubmitted(null);
  };

  const handleExportCsv = () => {
    if (rows.length === 0) {
      setNotice({
        type: 'info',
        text: 'Completează cel puțin un formular înainte de a exporta fișierul CSV.',
      });
      document.getElementById('formular')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    exportFeedbackCsv(rows);
    setNotice({
      type: 'success',
      text: `Fișierul Feedback_elevi.csv (${rows.length} ${
        rows.length === 1 ? 'răspuns' : 'răspunsuri'
      }) a fost descărcat.`,
    });
  };

  const handleDeleteRow = (index: number) => {
    const nextRows = rows.filter((_, i) => i !== index);
    if (saveStoredFeedback(nextRows)) {
      setRows(nextRows);
    }
  };

  const handleClearAll = () => {
    if (saveStoredFeedback([])) {
      setRows([]);
      setNotice({
        type: 'info',
        text: 'Toate răspunsurile locale au fost șterse din acest browser.',
      });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F6F9F7] text-[#132A24]">
      <Header totalResponses={rows.length} onExportCsv={handleExportCsv} />

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="mx-auto mt-4 max-w-6xl px-4 sm:px-6 lg:px-8"
        >
          <div
            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium ${
              notice.type === 'success'
                ? 'border-[#B6DACB] bg-[#EAF4F0] text-[#0D3D33]'
                : 'border-[#DCE7E0] bg-white text-[#2D473F]'
            }`}
          >
            <span className="flex items-center gap-2.5">
              {notice.type === 'success' ? (
                <CheckCircle2 className="h-4 w-4 text-[#0F6E5B] shrink-0" aria-hidden="true" />
              ) : (
                <Info className="h-4 w-4 text-[#0F6E5B] shrink-0" aria-hidden="true" />
              )}
              <span>{notice.text}</span>
            </span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Închide notificarea"
              className="rounded-lg p-1 text-[#4A635B] hover:bg-black/5 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14 space-y-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <ProgressSidebar
              answers={answers}
              isSubmitted={lastSubmitted !== null}
            />
          </div>

          <div className="lg:col-span-8">
            <FeedbackForm
              answers={answers}
              onChangeAnswer={handleChangeAnswer}
              onResetAnswers={handleResetAnswers}
              onSubmitFeedback={handleSubmitFeedback}
              lastSubmitted={lastSubmitted}
              onStartNewForm={handleStartNewForm}
            />
          </div>
        </div>

        <ResultsSection
          rows={rows}
          onExportCsv={handleExportCsv}
          onDeleteRow={handleDeleteRow}
          onClearAll={handleClearAll}
        />
      </main>

      <footer className="border-t border-[#DCE7E0] bg-white/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-xs sm:text-sm text-[#4A635B] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            Răspunsurile sunt salvate numai pe acest dispozitiv. Nu sunt transmise automat profesorului.
          </p>
          <p className="text-[#5A746B]">
            Folosește un cod în locul numelui dacă este necesară anonimizarea.
          </p>
        </div>
      </footer>
    </div>
  );
}
