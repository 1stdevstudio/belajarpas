import { useState } from 'react';
import { ArrowRight, Eye, Hand, Headphones } from 'lucide-react';

interface WelcomeViewProps {
  onStart: () => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}

const HERO_IMAGE_PATH = '/src/assets/images/belajarpas_hero_study_1797742828010.jpg';

const STYLE_LENSES = [
  {
    key: 'visual',
    name: 'Visual',
    icon: Eye,
    colorClass: 'text-style-visual',
    description: 'Peta konsep, diagram, warna penanda, dan tata letak ringkasan.',
  },
  {
    key: 'auditori',
    name: 'Auditori',
    icon: Headphones,
    colorClass: 'text-style-auditori',
    description: 'Menyimak penjelasan, diskusi aktif, dan mengulang poin secara lisan.',
  },
  {
    key: 'kinestetik',
    name: 'Kinestetik',
    icon: Hand,
    colorClass: 'text-style-kinestetik',
    description: 'Latihan soal langsung, contoh nyata, dan sesi belajar aktif.',
  },
] as const;

export function WelcomeView({ onStart, headingRef }: WelcomeViewProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="animate-step-enter">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 lg:pt-20 pb-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <div className="lg:col-span-7">
            <p className="kicker flex flex-wrap items-center gap-x-3 gap-y-1 mb-7">
              <span>Untuk Siswa SMA &amp; Mahasiswa</span>
              <span aria-hidden="true" className="text-rule-strong">/</span>
              <span className="tabular-nums">8 Pertanyaan</span>
              <span aria-hidden="true" className="text-rule-strong">/</span>
              <span>Sekitar 2 Menit</span>
            </p>

            <h1
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-[2.5rem] leading-[1.04] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.02] font-medium tracking-[-0.025em] text-ink mb-7 focus:outline-none"
            >
              Temukan pola belajar yang paling <em className="italic text-pine">nyaman</em> untukmu.
            </h1>

            <p className="text-[1.0625rem] sm:text-lg text-ink-soft leading-[1.65] max-w-[34rem] mb-10">
              BelajarPas membantumu mengamati kecenderungan belajar lewat 8 situasi sehari-hari di
              sekolah maupun kampus—mulai dari mencatat, menghadapi materi sulit, sampai persiapan
              ujian.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <button type="button" onClick={onStart} className="btn btn-primary min-h-[56px] px-7 text-base">
                <span>Mulai Kuis Sekarang</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <p className="text-sm text-muted">
                Ramah HP &amp; bisa dinavigasi penuh lewat keyboard.
              </p>
            </div>
          </div>

          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-rule">
              {!imageFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Ilustrasi meja belajar dengan buku peta konsep visual, headphone untuk belajar auditori, dan balok kayu serta catatan untuk praktik kinestetik"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-sheet">
                  <div className="flex items-center gap-5 text-pine mb-3">
                    <Eye className="w-7 h-7" aria-hidden="true" />
                    <Headphones className="w-7 h-7" aria-hidden="true" />
                    <Hand className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-ink-soft">
                    Eksplorasi Visual, Auditori &amp; Kinestetik
                  </p>
                </div>
              )}
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 kicker">
              <span>Fig. 01</span>
              <span className="normal-case tracking-normal font-sans text-xs text-faint">
                Tiga cara menyerap materi
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="border-t border-rule bg-sheet">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="kicker mb-3">Yang diamati</p>
              <p className="font-display text-2xl sm:text-[1.75rem] leading-snug text-ink tracking-[-0.01em]">
                Tiga kecenderungan, satu titik awal untuk mencoba strategi baru.
              </p>
            </div>

            <ol className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-0 sm:gap-8">
              {STYLE_LENSES.map((lens, idx) => {
                const Icon = lens.icon;
                return (
                  <li
                    key={lens.key}
                    className="py-5 sm:py-0 border-t border-rule sm:border-t-0 sm:border-l sm:pl-6 first:border-t-0 sm:first:border-l-0 sm:first:pl-0"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs text-faint tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <Icon className={`w-[18px] h-[18px] ${lens.colorClass}`} aria-hidden="true" />
                    </div>
                    <h2 className={`font-display text-xl font-semibold mb-1.5 ${lens.colorClass}`}>
                      {lens.name}
                    </h2>
                    <p className="text-sm text-ink-soft leading-relaxed">{lens.description}</p>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-12 sm:mt-16 pt-8 border-t border-rule grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-14 text-sm text-ink-soft leading-relaxed">
            <p>
              <strong className="block font-semibold text-ink mb-1">
                Bahan eksplorasi, bukan diagnosis
              </strong>
              Hasil kuis ini bukan label tetap atau penilaian kemampuan, melainkan titik awal
              untuk mencoba strategi belajar baru.
            </p>
            <p>
              <strong className="block font-semibold text-ink mb-1">Privasi terjaga penuh</strong>
              Tanpa login, tanpa database, dan tanpa mengirim atau menyimpan jawaban maupun data
              contoh ke mana pun.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
