import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ClipboardCopy,
  Eye,
  Hand,
  Headphones,
  Home,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { LearningStyle, QuizQuestion, STYLE_PROFILES } from '../data/questions';
import {
  AnswerMap,
  QuizResultSummary,
  buildResultShareText,
  buildStudyPlan,
  formatSharePercentages,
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
    barClass: 'bg-style-visual',
    iconClass: 'text-style-visual',
    chipClass: 'bg-style-visual-wash text-style-visual',
    stroke: '#2f3e8f',
  },
  auditori: {
    icon: Headphones,
    barClass: 'bg-style-auditori',
    iconClass: 'text-style-auditori',
    chipClass: 'bg-style-auditori-wash text-style-auditori',
    stroke: '#1e5e4e',
  },
  kinestetik: {
    icon: Hand,
    barClass: 'bg-style-kinestetik',
    iconClass: 'text-style-kinestetik',
    chipClass: 'bg-style-kinestetik-wash text-style-kinestetik',
    stroke: '#9a4f16',
  },
};

function SectionHead({
  number,
  id,
  title,
  children,
}: {
  number: string;
  id?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-7">
      <p className="kicker mb-2.5 tabular-nums">{number}</p>
      <h2
        id={id}
        className="font-display text-2xl sm:text-[1.75rem] leading-tight font-medium tracking-[-0.01em] text-ink"
      >
        {title}
      </h2>
      {children}
    </div>
  );
}

function StyleDonut({ result }: { result: QuizResultSummary }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const gap = result.breakdown.filter((b) => b.count > 0).length > 1 ? 3 : 0;
  const shareLabels = formatSharePercentages(result.breakdown.map((b) => b.count));
  let offset = 0;

  const centerLabel = result.isTie
    ? 'Seri'
    : result.topStyles[0]
      ? STYLE_PROFILES[result.topStyles[0]].name
      : '—';

  return (
    <figure className="flex flex-col items-center gap-4">
      <div className="relative w-44 h-44 sm:w-52 sm:h-52">
        <svg viewBox="0 0 128 128" className="w-full h-full -rotate-90" aria-hidden="true">
          <circle cx="64" cy="64" r={radius} fill="none" stroke="#e2ddd0" strokeWidth="10" />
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
                  strokeWidth="10"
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
          <span className="kicker text-[0.625rem]">
            {result.isTie ? 'Hasil' : 'Terbanyak'}
          </span>
          <span className="font-display text-2xl font-medium text-ink leading-tight my-0.5">{centerLabel}</span>
          <span className="font-mono text-[0.6875rem] text-muted tabular-nums">
            {result.maxCount}/{result.totalAnswered} pilihan
          </span>
        </div>
      </div>
      <figcaption className="sr-only">
        Sebaran jawaban:{' '}
        {result.breakdown.map((b) => `${b.name} ${b.count} dari ${result.totalAnswered}`).join(', ')}.
      </figcaption>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-ink-soft" aria-hidden="true">
        {result.breakdown.map((item, idx) => (
          <li key={item.style} className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: STYLE_VISUALS[item.style].stroke }}
            />
            <span>
              {item.name} <span className="tabular-nums">{shareLabels[idx]}</span>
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

  const btnRow = 'btn btn-quiet';

  return (
    <section className="animate-step-enter">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-12 sm:pb-16 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 md:gap-16 items-center">
        <div>
          <p className="kicker flex flex-wrap items-center gap-x-3 gap-y-1 mb-6 normal-case tracking-[0.04em]">
            <span className="text-ink">Halo, {profile.name}</span>
            <span aria-hidden="true" className="text-rule-strong">/</span>
            <span className="break-all">{profile.email}</span>
            <span aria-hidden="true" className="text-rule-strong">/</span>
            <span>Data contoh tidak disimpan</span>
          </p>

          <h1
            ref={headingRef}
            tabIndex={-1}
            className="scroll-mt-24 font-display text-[2.125rem] leading-[1.08] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04] font-medium tracking-[-0.025em] text-ink mb-6 focus:outline-none"
          >
            {result.headline}
          </h1>

          <p className="text-[1.0625rem] text-ink-soft leading-[1.65] max-w-[38rem]">{result.summary}</p>

          {result.isTie && result.tieExplanation && (
            <div
              role="region"
              aria-label="Penjelasan hasil seri"
              className="mt-7 pl-5 border-l-2 border-pine max-w-[38rem]"
            >
              <h2 className="kicker text-pine mb-1.5">Penjelasan Hasil Seri</h2>
              <p className="text-sm text-ink-soft leading-relaxed">{result.tieExplanation}</p>
            </div>
          )}
        </div>

        <StyleDonut result={result} />
      </div>

      <div className="border-t border-rule">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0">
          <div className="lg:pr-14">
            <SectionHead number="01 · Sebaran" title="Jumlah Pilihan per Kategori">
              <p className="mt-2 font-mono text-xs text-muted tabular-nums">
                Total {result.totalAnswered} soal
              </p>
            </SectionHead>

            <div className="space-y-6">
              {result.breakdown.map((item) => {
                const visual = STYLE_VISUALS[item.style];
                const Icon = visual.icon;

                return (
                  <div key={item.style}>
                    <div className="flex items-baseline justify-between gap-3 mb-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon className={`w-4 h-4 shrink-0 self-center ${visual.iconClass}`} aria-hidden="true" />
                        <span className="font-semibold text-ink">{item.name}</span>
                        {item.isTop && (
                          <span className="kicker text-pine text-[0.625rem]">
                            {result.isTie ? 'Seri tertinggi' : 'Terbanyak'}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-sm text-ink tabular-nums whitespace-nowrap">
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
                      className="h-1.5 w-full bg-rule overflow-hidden"
                    >
                      <div
                        className={`h-full transition-[width] duration-500 ${visual.barClass}`}
                        style={{
                          width: `${result.totalAnswered > 0 ? (item.count / result.totalAnswered) * 100 : 0}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:pl-14 lg:border-l lg:border-rule pt-12 lg:pt-0 border-t border-rule lg:border-t-0">
            <SectionHead number="02 · Coba Minggu Ini" title="2 Tips Singkat untuk Dicoba">
              <p className="mt-2 text-sm text-muted leading-relaxed">
                Langkah praktis yang bisa langsung kamu uji saat belajar untuk ulangan atau kuliah.
              </p>
            </SectionHead>

            <ol className="space-y-6">
              {result.tips.map((tip, idx) => (
                <li key={idx} className="grid grid-cols-[2.5rem_1fr] gap-2 items-baseline">
                  <span className="font-display italic text-2xl text-pine leading-none tabular-nums">
                    {idx + 1}.
                  </span>
                  <p className="text-base text-ink-soft leading-[1.65]">{tip}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <section
        aria-labelledby="rencana-belajar"
        className="bg-sheet border-y border-rule print:break-inside-avoid"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
            <SectionHead number="03 · Rencana" id="rencana-belajar" title="Rencana Belajar 5 Hari">
              <p className="mt-2 text-sm text-muted leading-relaxed max-w-[34rem]">
                Disusun dari hasilmu. Centang sesi yang sudah dicoba—hanya tersimpan selama halaman
                ini terbuka.
              </p>
            </SectionHead>
            <dl className="flex items-end gap-8 md:mb-7 shrink-0">
              <div>
                <dt className="kicker text-[0.625rem] mb-1">Durasi</dt>
                <dd className="font-mono text-sm text-ink tabular-nums">{totalMinutes} menit/minggu</dd>
              </div>
              <div>
                <dt className="kicker text-[0.625rem] mb-1">Progres</dt>
                <dd className="font-mono text-sm text-pine font-semibold tabular-nums" aria-live="polite">
                  {doneDays.size}/{studyPlan.length} selesai
                </dd>
              </div>
            </dl>
          </div>

          <div className="h-[3px] w-full bg-rule overflow-hidden mb-0" aria-hidden="true">
            <div
              className="h-full bg-pine transition-[width] duration-300"
              style={{ width: `${(doneDays.size / studyPlan.length) * 100}%` }}
            />
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {studyPlan.map((item, idx) => {
              const visual = STYLE_VISUALS[item.style];
              const Icon = visual.icon;
              const isDone = doneDays.has(idx);
              return (
                <li
                  key={item.day}
                  className="border-b border-rule lg:border-b-0 lg:border-r lg:last:border-r-0 sm:odd:border-r lg:odd:border-r sm:[&:nth-child(5)]:border-r-0"
                >
                  <label
                    className={`h-full flex flex-col gap-3 px-1 sm:px-5 py-6 cursor-pointer transition-colors focus-within:outline focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-pine ${
                      isDone ? 'bg-pine-wash/60' : 'hover:bg-paper/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="kicker text-ink">{item.day}</span>
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggleDay(idx)}
                        className="sr-only"
                        aria-label={`Tandai sesi ${item.day}: ${item.focus} sebagai selesai`}
                      />
                      <span
                        aria-hidden="true"
                        className={`w-5 h-5 rounded flex items-center justify-center transition-colors print:hidden ${
                          isDone
                            ? 'bg-pine text-sheet'
                            : 'shadow-[inset_0_0_0_1.5px_var(--color-faint)]'
                        }`}
                      >
                        {isDone && <Check className="w-3 h-3 stroke-[3.5]" />}
                      </span>
                    </div>
                    <span
                      className={`self-start inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[0.6875rem] font-medium ${visual.chipClass}`}
                    >
                      <Icon className="w-3 h-3" aria-hidden="true" />
                      {STYLE_PROFILES[item.style].name}
                    </span>
                    <span
                      className={`font-display text-lg leading-snug text-ink ${isDone ? 'line-through decoration-pine/50' : ''}`}
                    >
                      {item.focus}
                    </span>
                    <span className="text-sm text-ink-soft leading-relaxed flex-1">
                      {item.activity}
                    </span>
                    <span className="font-mono text-xs text-muted tabular-nums">± {item.minutes} menit</span>
                  </label>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-4">
        <details className="group border-b border-rule print:hidden">
          <summary className="flex items-center justify-between gap-3 py-7 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <span>
              <span className="kicker block mb-2">04 · Jawaban</span>
              <span className="font-display text-2xl sm:text-[1.75rem] font-medium tracking-[-0.01em] text-ink">
                Tinjau Jawabanmu
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-ink-soft font-medium">
              <span className="group-open:hidden">Tampilkan</span>
              <span className="hidden group-open:inline">Sembunyikan</span>
              <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" aria-hidden="true" />
            </span>
          </summary>
          <ol className="pb-8">
            {questions.map((q, idx) => {
              const chosenStyle = answers[q.id];
              const chosen = q.options.find((o) => o.style === chosenStyle);
              const visual = chosenStyle ? STYLE_VISUALS[chosenStyle] : null;
              return (
                <li
                  key={q.id}
                  className="py-4 border-t border-rule first:border-t-0 grid grid-cols-[2.25rem_1fr] sm:grid-cols-[2.5rem_1fr_auto] gap-x-3 gap-y-2"
                >
                  <span className="font-mono text-xs text-faint tabular-nums pt-1">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">{q.context}</p>
                    <p className="text-sm text-ink-soft leading-relaxed">
                      {chosen ? chosen.label : 'Belum dijawab'}
                    </p>
                  </div>
                  {chosenStyle && visual && (
                    <span
                      className={`col-start-2 sm:col-start-3 self-start justify-self-start px-2 py-0.5 rounded-full text-xs font-medium ${visual.chipClass}`}
                    >
                      {STYLE_PROFILES[chosenStyle].name}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </details>

        <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <h2 className="kicker text-ink mb-2.5">Catatan: Bahan Eksplorasi, Bukan Diagnosis</h2>
            <p className="text-sm text-ink-soft leading-relaxed">
              Hasil BelajarPas bukan diagnosis psikologis, tes klinis, atau label tetap. Cara
              belajar setiap orang bisa berubah sesuai mata pelajaran, dosen, dan target ujian—kamu
              bebas memadukan Visual, Auditori, dan Kinestetik kapan saja.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-3 print:hidden">
            <button type="button" onClick={handleCopy} className={btnRow}>
              {copyStatus === 'copied' ? (
                <Check className="w-4 h-4 shrink-0 text-pine" aria-hidden="true" />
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

            <button type="button" onClick={() => window.print()} className={btnRow}>
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Cetak / PDF</span>
            </button>

            <button type="button" onClick={onGoHome} className={btnRow}>
              <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ke Beranda</span>
            </button>

            <button type="button" onClick={onRestart} className="btn btn-primary">
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ulangi Kuis</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
