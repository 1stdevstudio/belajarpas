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
    <header className="print:hidden sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={onGoHome}
          className="text-lg font-bold tracking-tight text-slate-900 hover:text-teal-700 transition-colors whitespace-nowrap shrink-0 min-h-[40px] flex items-center"
          aria-label="BelajarPas, kembali ke beranda"
        >
          BelajarPas
        </button>

        <p className="hidden sm:block text-sm text-slate-500 tabular-nums whitespace-nowrap truncate">
          {stepLabel}
        </p>

        <div className="shrink-0 flex items-center">
          {screen === 'welcome' ? (
            <button
              type="button"
              onClick={onStartQuiz}
              className="px-4 py-2 min-h-[40px] rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
            >
              Mulai Kuis
            </button>
          ) : (
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 hover:text-slate-900 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ulangi</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
