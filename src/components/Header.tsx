import { RotateCcw } from 'lucide-react';

export type AppScreen = 'welcome' | 'quiz' | 'profile' | 'result';

interface HeaderProps {
  screen: AppScreen;
  currentQuestionNumber: number;
  totalQuestions: number;
  onGoHome: () => void;
  onStartQuiz: () => void;
  onRestart: () => void;
}

export function Header({
  screen,
  currentQuestionNumber,
  totalQuestions,
  onGoHome,
  onStartQuiz,
  onRestart,
}: HeaderProps) {
  const stepLabel =
    screen === 'welcome'
      ? 'Eksplorasi Gaya Belajar'
      : screen === 'quiz'
        ? `Pertanyaan ${currentQuestionNumber} dari ${totalQuestions}`
        : screen === 'profile'
          ? 'Data Contoh Sebelum Hasil'
          : 'Ringkasan Eksplorasi';

  return (
    <header className="print:hidden sticky top-0 z-30 bg-paper/90 backdrop-blur-md border-b border-rule">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={onGoHome}
          className="group flex items-baseline gap-2 min-h-[44px] whitespace-nowrap shrink-0"
          aria-label="BelajarPas, kembali ke beranda"
        >
          <span className="font-display text-[1.375rem] font-semibold tracking-[-0.01em] text-ink leading-none">
            Belajar<span className="italic text-pine">Pas</span>
          </span>
        </button>

        <p className="hidden sm:block kicker tabular-nums whitespace-nowrap truncate">
          {stepLabel}
        </p>

        <div className="shrink-0 flex items-center">
          {screen === 'welcome' ? (
            <button type="button" onClick={onStartQuiz} className="btn btn-quiet min-h-[40px] px-4 text-sm">
              Mulai Kuis
            </button>
          ) : (
            <button type="button" onClick={onRestart} className="btn btn-quiet min-h-[40px] px-4 text-sm">
              <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Ulangi</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
