import { Download, Sprout } from 'lucide-react';

interface HeaderProps {
  totalResponses: number;
  onExportCsv: () => void;
}

export function Header({ totalResponses, onExportCsv }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE7E0] bg-[#F6F9F7]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#132A24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706] rounded-md"
        >
          <Sprout className="h-5 w-5 text-[#0F6E5B]" aria-hidden="true" />
          <span className="font-display">Reflecție Elevi</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navigare principală"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#425B53]"
        >
          <a
            href="#formular"
            className="hover:text-[#0F6E5B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706] rounded-sm"
          >
            Formular
          </a>
          <a
            href="#progres"
            className="hover:text-[#0F6E5B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706] rounded-sm"
          >
            Progres
          </a>
          <a
            href="#rezultate"
            className="hover:text-[#0F6E5B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706] rounded-sm"
          >
            Rezultate locale ({totalResponses})
          </a>
          <a
            href="#confidentialitate"
            className="hover:text-[#0F6E5B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706] rounded-sm"
          >
            Confidențialitate
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onExportCsv}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F6E5B] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B5546] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Exportă CSV</span>
          </button>
        </div>
      </div>
    </header>
  );
}
