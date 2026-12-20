import { useMemo, useState } from 'react';
import {
  BookOpen,
  CalendarCheck,
  Check,
  ClipboardCopy,
  Clock,
  Eye,
  Hand,
  Headphones,
  Home,
  Lightbulb,
  ListChecks,
  Printer,
  RotateCcw,
  Scale,
} from 'lucide-react';
import { LearningStyle, QuizQuestion, STYLE_PROFILES } from '../data/questions';
import {
  AnswerMap,
  QuizResultSummary,
  buildResultShareText,
  buildStudyPlan,
} from '../utils/quizLogic';

interface ResultViewProps {
  profile: {
    name: string;
    email: string;
  };
  result: QuizResultSummary;
  answers: AnswerMap;
  questions: QuizQuestion[];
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
    chipClass: string;
    stroke: string;
  }
> = {
  visual: {
    icon: Eye,
    barClass: 'bg-blue-700',
    iconClass: 'text-blue-700',
    chipClass: 'bg-blue-50 text-blue-800 border-blue-200',
    stroke: '#1d4ed8',
  },
  auditori: {
    icon: Headphones,
    barClass: 'bg-teal-700',
    iconClass: 'text-teal-700',
    chipClass: 'bg-teal-50 text-teal-800 border-teal-200',
    stroke: '#0f766e',
  },
  kinestetik: {
    icon: Hand,
    barClass: 'bg-amber-600',
    iconClass: 'text-amber-700',
    chipClass: 'bg-amber-50 text-amber-900 border-amber-200',
    stroke: '#d97706',
  },
};

function StyleDonut({ result }: { result: QuizResultSummary }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const gap = result.breakdown.filter((b) => b.count > 0).length > 1 ? 3 : 0;
  let offset = 0;

  const centerLabel = result.isTie
    ? 'Seri'
    : result.topStyles[0]
      ? STYLE_PROFILES[result.topStyles[0]].name
      : '—';

  return (
    <figure className="flex flex-col items-center gap-3">
      <div className="relative w-40 h-40 sm:w-44 sm:h-44">
        <svg viewBox="0 0 128 128" className="w-full h-full -rotate-90" aria-hidden="true">
          <circle cx="64" cy="64" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="14" />
          {result.totalAnswered > 0 &&
            result.breakdown.map((item) => {
              if (item.count === 0) return null;
              const length = (item.count / result.totalAnswered) * circumference;
              const dash = Math.max(length - gap, 0);
              const segment = (
                <circle
                  key={item.style}
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  stroke={STYLE_VISUALS[item.style].stroke}
                  strokeWidth="14"
                  strokeDasharray={`${dash} ${circumference - dash}`}
                  strokeDashoffset={-offset}
                  className="donut-segment"
                />
              );
              offset += length;
              return segment;
            })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[11px] uppercase tracking-wider text-slate-500">
            {result.isTie ? 'Hasil' : 'Terbanyak'}
          </span>
          <span className="text-lg font-bold text-slate-900 leading-tight">{centerLabel}</span>
          <span className="text-xs text-slate-500 tabular-nums">
            {result.maxCount}/{result.totalAnswered} pilihan
          </span>
        </div>
      </div>
      <figcaption className="sr-only">
        Sebaran jawaban:{' '}
        {result.breakdown.map((b) => `${b.name} ${b.count} dari ${result.totalAnswered}`).join(', ')}.
      </figcaption>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-slate-600" aria-hidden="true">
        {result.breakdown.map((item) => (
          <li key={item.style} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: STYLE_VISUALS[item.style].stroke }}
            />
            <span>
              {item.name} <span className="tabular-nums">{item.percentage}%</span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function ResultView({
  profile,
  result,
  answers,
  questions,
  headingRef,
  onRestart,
  onGoHome,
}: ResultViewProps) {
  const studyPlan = useMemo(() => buildStudyPlan(result.topStyles), [result.topStyles]);
  const [doneDays, setDoneDays] = useState<Set<number>>(() => new Set());
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const totalMinutes = studyPlan.reduce((sum, d) => sum + d.minutes, 0);

  const toggleDay = (index: number) => {
    setDoneDays((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const handleCopy = async () => {
    const text = buildResultShareText(profile.name, result);
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
    window.setTimeout(() => setCopyStatus('idle'), 2500);
  };

  return (
    <section className="animate-step-enter py-6 sm:py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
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

          <StyleDonut result={result} />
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


        <section
          aria-labelledby="rencana-belajar"
          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 print:break-inside-avoid"
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <CalendarCheck className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                <h2 id="rencana-belajar" className="text-lg font-bold text-slate-900">
                  Rencana Belajar 5 Hari
                </h2>
              </div>
              <p className="text-sm text-slate-500">
                Disusun dari hasilmu. Centang sesi yang sudah dicoba—hanya tersimpan selama halaman
                ini terbuka.
              </p>
            </div>
            <div className="flex items-center gap-4 text-sm shrink-0">
              <span className="inline-flex items-center gap-1.5 text-slate-600 tabular-nums">
                <Clock className="w-4 h-4" aria-hidden="true" />
                {totalMinutes} menit/minggu
              </span>
              <span
                className="font-semibold text-teal-800 tabular-nums"
                aria-live="polite"
              >
                {doneDays.size}/{studyPlan.length} selesai
              </span>
            </div>
          </div>

          <div
            className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mb-5"
            aria-hidden="true"
          >
            <div
              className="h-full bg-teal-700 rounded-full transition-all duration-300"
              style={{ width: `${(doneDays.size / studyPlan.length) * 100}%` }}
            />
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {studyPlan.map((item, idx) => {
              const visual = STYLE_VISUALS[item.style];
              const Icon = visual.icon;
              const isDone = doneDays.has(idx);
              return (
                <li key={item.day}>
                  <label
                    className={`h-full flex flex-col gap-2.5 p-4 rounded-xl border cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-teal-700 focus-within:ring-offset-2 ${
                      isDone
                        ? 'border-teal-300 bg-teal-50/60'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {item.day}
                      </span>
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggleDay(idx)}
                        className="sr-only"
                        aria-label={`Tandai sesi ${item.day}: ${item.focus} sebagai selesai`}
                      />
                      <span
                        aria-hidden="true"
                        className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors print:hidden ${
                          isDone
                            ? 'border-teal-700 bg-teal-700 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                    </div>
                    <span
                      className={`self-start inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-medium ${visual.chipClass}`}
                    >
                      <Icon className="w-3 h-3" aria-hidden="true" />
                      {STYLE_PROFILES[item.style].name}
                    </span>
                    <span
                      className={`font-semibold text-sm text-slate-900 ${isDone ? 'line-through decoration-teal-700/60' : ''}`}
                    >
                      {item.focus}
                    </span>
                    <span className="text-sm text-slate-600 leading-relaxed flex-1">
                      {item.activity}
                    </span>
                    <span className="text-xs text-slate-500 tabular-nums">± {item.minutes} menit</span>
                  </label>
                </li>
              );
            })}
          </ol>
        </section>

        <details className="group bg-white border border-slate-200 rounded-2xl print:hidden">
          <summary className="flex items-center justify-between gap-3 p-6 sm:p-7 cursor-pointer list-none rounded-2xl focus-visible:outline-2">
            <span className="flex items-center gap-2">
              <ListChecks className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
              <span className="text-lg font-bold text-slate-900">Tinjau Jawabanmu</span>
            </span>
            <span className="text-sm text-teal-800 font-medium">
              <span className="group-open:hidden">Tampilkan</span>
              <span className="hidden group-open:inline">Sembunyikan</span>
            </span>
          </summary>
          <ol className="px-6 sm:px-7 pb-6 sm:pb-7 divide-y divide-slate-100">
            {questions.map((q, idx) => {
              const chosenStyle = answers[q.id];
              const chosen = q.options.find((o) => o.style === chosenStyle);
              const visual = chosenStyle ? STYLE_VISUALS[chosenStyle] : null;
              return (
                <li key={q.id} className="py-3.5 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
                  <span className="font-mono text-xs text-slate-500 tabular-nums sm:mt-1 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900">{q.context}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {chosen ? chosen.label : 'Belum dijawab'}
                    </p>
                  </div>
                  {chosenStyle && visual && (
                    <span
                      className={`self-start shrink-0 px-2 py-0.5 rounded-full border text-xs font-medium ${visual.chipClass}`}
                    >
                      {STYLE_PROFILES[chosenStyle].name}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </details>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col gap-6">
          <div className="flex items-start gap-3.5 max-w-3xl">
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

          <div className="flex flex-wrap items-center sm:justify-end gap-3 pt-5 border-t border-slate-100 print:hidden">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 hover:text-slate-900 active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
            >
              {copyStatus === 'copied' ? (
                <Check className="w-4 h-4 shrink-0 text-teal-700" aria-hidden="true" />
              ) : (
                <ClipboardCopy className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {copyStatus === 'copied'
                  ? 'Tersalin!'
                  : copyStatus === 'failed'
                    ? 'Gagal menyalin'
                    : 'Salin Ringkasan'}
              </span>
            </button>
            <span className="sr-only" aria-live="polite">
              {copyStatus === 'copied' ? 'Ringkasan hasil tersalin ke clipboard.' : ''}
              {copyStatus === 'failed' ? 'Browser tidak mengizinkan penyalinan.' : ''}
            </span>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 hover:text-slate-900 active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Cetak / PDF</span>
            </button>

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
