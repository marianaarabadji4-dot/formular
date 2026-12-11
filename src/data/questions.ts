export const STORAGE_KEY = 'feedback_m6_v1';

export type QuestionType = 'text' | 'choice';

export interface QuestionDef {
  id: string;
  index: number;
  shortLabel: string;
  prompt: string;
  type: QuestionType;
  placeholder?: string;
  options?: readonly string[];
}

export const QUESTIONS: readonly QuestionDef[] = [
  {
    id: 'q0',
    index: 1,
    shortLabel: 'Nume elev',
    prompt: 'Numele, prenumele elevului',
    type: 'text',
    placeholder: 'ex. Popescu Andrei sau un cod de anonimizare',
  },
  {
    id: 'q1',
    index: 2,
    shortLabel: 'Echipă',
    prompt: 'Denumirea echipei',
    type: 'text',
    placeholder: 'ex. Echipa Stejarul',
  },
  {
    id: 'q2',
    index: 3,
    shortLabel: 'Rol',
    prompt: 'Ce rol ai avut?',
    type: 'choice',
    options: ['Observator', 'Analist', 'Reporter'],
  },
  {
    id: 'q3',
    index: 4,
    shortLabel: 'Experiență',
    prompt: 'Cum m-am simțit în acest proiect?',
    type: 'choice',
    options: ['Excelent', 'Bine', 'Așa și așa'],
  },
  {
    id: 'q4',
    index: 5,
    shortLabel: 'Învățare',
    prompt: 'Ce ai învățat nou?',
    type: 'choice',
    options: [
      'Știu să folosesc diverse instrumente',
      'A fost cea mai interesantă descoperire despre natură',
    ],
  },
  {
    id: 'q5',
    index: 6,
    shortLabel: 'Propuneri',
    prompt: 'Dacă am mai face acest proiect la anul, ce ar trebui să schimbăm sau să adăugăm?',
    type: 'choice',
    options: [
      'Să adăugăm mai multe instrumente de lucru',
      'să participăm mai des',
      'nu doresc așa proiecte',
    ],
  },
] as const;

export type FeedbackRow = [
  string, // ISO timestamp
  string, // q0: student name/code
  string, // q1: team name
  string, // q2: role
  string, // q3: feeling
  string, // q4: learned
  string, // q5: future suggestion
];

export type FormAnswers = {
  q0: string;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string;
};

export const EMPTY_ANSWERS: FormAnswers = {
  q0: '',
  q1: '',
  q2: '',
  q3: '',
  q4: '',
  q5: '',
};

export function loadStoredFeedback(): { rows: FeedbackRow[]; error: boolean } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { rows: [], error: false };
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return { rows: [], error: false };
    const validRows = parsed.filter(
      (row): row is FeedbackRow =>
        Array.isArray(row) &&
        row.length >= 7 &&
        row.every((cell) => typeof cell === 'string')
    );
    return { rows: validRows, error: false };
  } catch {
    return { rows: [], error: true };
  }
}

export function saveStoredFeedback(rows: FeedbackRow[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
    return true;
  } catch {
    return false;
  }
}

export function exportFeedbackCsv(rows: FeedbackRow[]): void {
  const esc = (value: string) =>
    '"' +
    String(value)
      .replace(/^[=+\-@\t\r]/, "'$&")
      .replaceAll('"', '""') +
    '"';

  const headerRow = ['Data', ...QUESTIONS.map((q) => q.prompt)];
  const csvContent = [headerRow, ...rows]
    .map((row) => row.map(esc).join(';'))
    .join('\r\n');

  const blob = new Blob(['\ufeff' + csvContent], {
    type: 'text/csv;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Feedback_elevi.csv';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function formatRomanianDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('ro-RO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}
