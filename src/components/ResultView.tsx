import {
  BookOpen,
  Eye,
  Hand,
  Headphones,
  Home,
  Lightbulb,
  RotateCcw,
  Scale,
} from 'lucide-react';
import { LearningStyle } from '../data/questions';
import { QuizResultSummary } from '../utils/quizLogic';

interface ResultViewProps {
  profile: {
    name: string;
    email: string;
  };
  result: QuizResultSummary;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onRestart: () => void;
  onGoHome: () => void;
}

const STYLE_VISUALS: Record<
  LearningStyle,
  {
    icon: typeof Eye;
    barClass: string;
    iconClass: string;
  }
> = {
  visual: {
    icon: Eye,
    barClass: 'bg-blue-700',
    iconClass: 'text-blue-700',
  },
  auditori: {
    icon: Headphones,
    barClass: 'bg-teal-700',
    iconClass: 'text-teal-700',
  },
  kinestetik: {
    icon: Hand,
    barClass: 'bg-amber-600',
    iconClass: 'text-amber-700',
  },
};

export function ResultView({
  profile,
  result,
  headingRef,
  onRestart,
  onGoHome,
}: ResultViewProps) {
  return (
    <section className="animate-step-enter py-6 sm:py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <p className="text-sm text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1 mb-3">
            <span>Halo, {profile.name}</span>
            <span aria-hidden="true">·</span>
            <span className="break-all">{profile.email}</span>
            <span aria-hidden="true">·</span>
            <span>Data contoh tidak disimpan</span>
          </p>

          <h1
            ref={headingRef}
            tabIndex={-1}
            className="scroll-mt-20 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 leading-tight mb-3 focus:outline-none"
          >
            {result.headline}
          </h1>

          <p className="text-base text-slate-600 leading-relaxed max-w-3xl">{result.summary}</p>

          {result.isTie && result.tieExplanation && (
            <div
              role="region"
              aria-label="Penjelasan hasil seri"
              className="mt-5 p-4 sm:p-5 rounded-xl bg-teal-50/70 border border-teal-200 flex items-start gap-3.5"
            >
              <Scale className="w-5 h-5 text-teal-800 mt-0.5 shrink-0" aria-hidden="true" />
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-teal-950">Penjelasan Hasil Seri</h2>
                <p className="text-sm text-teal-900 leading-relaxed">{result.tieExplanation}</p>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
            <div className="flex items-baseline justify-between gap-4 mb-5">
              <h2 className="text-lg font-bold text-slate-900">Jumlah Pilihan per Kategori</h2>
              <span className="text-xs text-slate-500 tabular-nums">
                Total {result.totalAnswered} soal
              </span>
            </div>

            <div className="space-y-5">
              {result.breakdown.map((item) => {
                const visual = STYLE_VISUALS[item.style];
                const Icon = visual.icon;

                return (
                  <div key={item.style} className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon className={`w-4 h-4 shrink-0 ${visual.iconClass}`} aria-hidden="true" />
                        <span className="font-semibold text-slate-900 text-sm sm:text-base">
                          {item.name}
                        </span>
                        {item.isTop && (
                          <span className="text-xs font-medium text-teal-800">
                            · {result.isTie ? 'Seri tertinggi' : 'Terbanyak'}
                          </span>
                        )}
                      </div>
                      <span className="text-sm font-semibold text-slate-800 tabular-nums whitespace-nowrap">
                        {item.count} dari {result.totalAnswered}
                      </span>
                    </div>

                    <div
                      role="progressbar"
                      aria-label={`Skor kategori ${item.name}`}
                      aria-valuemin={0}
                      aria-valuemax={result.totalAnswered}
                      aria-valuenow={item.count}
                      aria-valuetext={`${item.count} dari ${result.totalAnswered} pilihan`}
                      className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden"
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${visual.barClass}`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Lightbulb className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                <h2 className="text-lg font-bold text-slate-900">2 Tips Singkat untuk Dicoba</h2>
              </div>
              <p className="text-sm text-slate-500 mb-5">
                Langkah praktis yang bisa langsung kamu uji saat belajar untuk ulangan atau kuliah.
              </p>

              <ol className="divide-y divide-slate-100">
                {result.tips.map((tip, idx) => (
                  <li key={idx} className="py-4 first:pt-0 last:pb-0 flex items-start gap-3.5">
                    <span className="font-mono text-sm font-semibold text-teal-800 tabular-nums mt-0.5 shrink-0">
                      0{idx + 1}.
                    </span>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{tip}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-start gap-3.5 max-w-2xl">
            <BookOpen className="w-5 h-5 text-slate-600 mt-0.5 shrink-0" aria-hidden="true" />
            <div className="space-y-1">
              <h2 className="text-sm font-semibold text-slate-900">
                Catatan: Bahan Eksplorasi, Bukan Diagnosis
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Hasil BelajarPas bukan diagnosis psikologis, tes klinis, atau label tetap. Cara
                belajar setiap orang bisa berubah sesuai mata pelajaran, dosen, dan target ujian—kamu
                bebas memadukan Visual, Auditori, dan Kinestetik kapan saja.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 hover:text-slate-900 active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
            >
              <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ke Beranda</span>
            </button>

            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-xl bg-teal-700 text-white text-sm sm:text-base font-semibold hover:bg-teal-800 active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ulangi Kuis</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
