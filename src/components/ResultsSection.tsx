import { useState } from 'react';
import {
  BarChart2,
  Download,
  FileSpreadsheet,
  Trash2,
  Users,
} from 'lucide-react';
import {
  FeedbackRow,
  formatRomanianDate,
  QUESTIONS,
} from '../data/questions';

interface ResultsSectionProps {
  rows: FeedbackRow[];
  onExportCsv: () => void;
  onDeleteRow: (index: number) => void;
  onClearAll: () => void;
}

function getTopChoice(rows: FeedbackRow[], colIndex: number) {
  if (rows.length === 0) return { label: '—', pct: 0 };
  const counts = new Map<string, number>();
  for (const row of rows) {
    const val = row[colIndex] || '';
    counts.set(val, (counts.get(val) ?? 0) + 1);
  }
  let topLabel = '—';
  let topCount = 0;
  for (const [label, count] of counts.entries()) {
    if (count > topCount) {
      topCount = count;
      topLabel = label;
    }
  }
  return {
    label: topLabel,
    pct: Math.round((topCount / rows.length) * 100),
  };
}

export function ResultsSection({
  rows,
  onExportCsv,
  onDeleteRow,
  onClearAll,
}: ResultsSectionProps) {
  const [confirmClear, setConfirmClear] = useState(false);

  const choiceQuestions = QUESTIONS.slice(2); // q2, q3, q4, q5 -> row indices 3, 4, 5, 6
  const topRole = getTopChoice(rows, 3);
  const topMood = getTopChoice(rows, 4);

  return (
    <section
      id="rezultate"
      aria-labelledby="results-heading"
      className="scroll-mt-24 border-t border-[#DCE7E0] pt-12 sm:pt-16"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wider text-[#0F6E5B]">
            Centralizare locală · Browser
          </p>
          <h2
            id="results-heading"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#132A24]"
          >
            Centralizarea rezultatelor locale
          </h2>
          <p className="text-sm sm:text-base text-[#425B53]">
            Statistici calculate instantaneu din formularele salvate pe acest dispozitiv.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {rows.length > 0 && !confirmClear && (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#DCE7E0] bg-white px-4 py-2 text-sm font-medium text-[#526B62] transition-colors hover:border-[#E5B8B5] hover:bg-[#FDF4F3] hover:text-[#991B1B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Golește lista</span>
            </button>
          )}

          {confirmClear && (
            <div className="flex items-center gap-2 rounded-xl border border-[#F2C6C2] bg-[#FDF4F3] px-3 py-1.5">
              <span className="text-xs font-semibold text-[#991B1B]">
                Ștergi toate cele {rows.length} răspunsuri?
              </span>
              <button
                type="button"
                onClick={() => {
                  onClearAll();
                  setConfirmClear(false);
                }}
                className="rounded-lg bg-[#B91C1C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#991B1B] cursor-pointer"
              >
                Da, șterge
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-[#132A24] border border-[#DCE7E0] hover:bg-[#F4F7F5] cursor-pointer"
              >
                Anulează
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onExportCsv}
            disabled={rows.length === 0}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0F6E5B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B5546] disabled:opacity-45 disabled:pointer-events-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
          >
            <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
            <span>Export CSV pentru Excel</span>
          </button>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-[#C7D9D0] bg-white p-8 sm:p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF5F1] text-[#0F6E5B]">
            <BarChart2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-display text-xl font-semibold text-[#132A24]">
            Niciun răspuns salvat local momentan
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#4A635B]">
            După ce un elev trimite formularul de mai sus, graficele de distribuție și tabelul pentru export CSV vor apărea automat aici.
          </p>
          <a
            href="#formular"
            className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#DCE7E0] bg-[#F6F9F7] px-5 py-2 text-sm font-semibold text-[#132A24] transition-colors hover:bg-[#E9F1EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
          >
            Completează primul feedback
          </a>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {/* 3-Metric Summary Strip */}
          <div className="grid grid-cols-1 divide-y divide-[#DCE7E0] rounded-2xl border border-[#DCE7E0] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="p-6">
              <p className="text-xs font-medium text-[#5A746B]">
                Răspunsuri salvate local
              </p>
              <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#132A24]">
                {rows.length}
              </p>
            </div>
            <div className="p-6">
              <p className="text-xs font-medium text-[#5A746B]">
                Cel mai frecvent rol
              </p>
              <p className="mt-2 text-xl font-semibold text-[#132A24]">
                {topRole.label}{' '}
                <span className="font-mono text-sm font-medium tabular-nums text-[#0F6E5B]">
                  ({topRole.pct}%)
                </span>
              </p>
            </div>
            <div className="p-6">
              <p className="text-xs font-medium text-[#5A746B]">
                Stare dominantă
              </p>
              <p className="mt-2 text-xl font-semibold text-[#132A24]">
                {topMood.label}{' '}
                <span className="font-mono text-sm font-medium tabular-nums text-[#0F6E5B]">
                  ({topMood.pct}%)
                </span>
              </p>
            </div>
          </div>

          {/* 2x2 Breakdown Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {choiceQuestions.map((q, qIdx) => {
              const colIdx = qIdx + 3;
              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-[#DCE7E0] bg-white p-6"
                >
                  <h3 className="text-base font-semibold leading-snug text-[#132A24]">
                    <span className="mr-2 font-mono text-xs font-medium tabular-nums text-[#0F6E5B]">
                      0{q.index}.
                    </span>
                    {q.prompt}
                  </h3>

                  <div className="mt-5 space-y-4">
                    {q.options?.map((opt) => {
                      const count = rows.filter((r) => r[colIdx] === opt).length;
                      const pct = Math.round((count / rows.length) * 100);

                      return (
                        <div key={opt} className="space-y-1.5">
                          <div className="flex items-baseline justify-between gap-4 text-sm">
                            <span className="text-[#26423A]">{opt}</span>
                            <span className="font-mono text-xs font-medium tabular-nums text-[#4A635B] shrink-0">
                              {count} · {pct}%
                            </span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E6EFEA]">
                            <div
                              className="h-full rounded-full bg-[#0F6E5B] transition-all duration-300 ease-out"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Recorded Entries Table */}
          <div className="overflow-hidden rounded-2xl border border-[#DCE7E0] bg-white">
            <div className="flex items-center justify-between gap-4 border-b border-[#E6EFEA] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <Users className="h-4 w-4 text-[#0F6E5B]" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[#132A24]">
                  Registru răspunsuri înregistrate
                </h3>
              </div>
              <button
                type="button"
                onClick={onExportCsv}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6E5B] hover:underline underline-offset-4 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Descarcă CSV</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E6EFEA] bg-[#F8FBFA] text-xs font-semibold text-[#4A635B]">
                  <tr>
                    <th className="px-6 py-3 whitespace-nowrap">Data</th>
                    <th className="px-6 py-3 whitespace-nowrap">Elev / Cod</th>
                    <th className="px-6 py-3 whitespace-nowrap">Echipă</th>
                    <th className="px-6 py-3 whitespace-nowrap">Rol</th>
                    <th className="px-6 py-3 whitespace-nowrap">Stare</th>
                    <th className="px-6 py-3 text-right whitespace-nowrap">
                      Acțiune
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF4F0]">
                  {[...rows].reverse().map((row, revIdx) => {
                    const originalIdx = rows.length - 1 - revIdx;
                    return (
                      <tr
                        key={`${row[0]}-${originalIdx}`}
                        className="hover:bg-[#F8FBFA] transition-colors"
                      >
                        <td className="px-6 py-3.5 font-mono text-xs tabular-nums text-[#5A746B] whitespace-nowrap">
                          {formatRomanianDate(row[0])}
                        </td>
                        <td className="px-6 py-3.5 font-medium text-[#132A24]">
                          {row[1]}
                        </td>
                        <td className="px-6 py-3.5 text-[#37524A]">{row[2]}</td>
                        <td className="px-6 py-3.5 text-[#37524A]">{row[3]}</td>
                        <td className="px-6 py-3.5 text-[#37524A]">{row[4]}</td>
                        <td className="px-6 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => onDeleteRow(originalIdx)}
                            aria-label={`Șterge răspunsul pentru ${row[1]}`}
                            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-[#6B7F78] transition-colors hover:bg-[#FDF4F3] hover:text-[#991B1B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Șterge</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
