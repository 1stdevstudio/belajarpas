import { useState } from 'react';
import { ArrowRight, BookOpen, Eye, Hand, Headphones, ShieldCheck } from 'lucide-react';

interface WelcomeViewProps {
  onStart: () => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}

const HERO_IMAGE_PATH = '/src/assets/images/belajarpas_hero_study_1797742828010.jpg';

export function WelcomeView({ onStart, headingRef }: WelcomeViewProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="animate-step-enter py-8 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1 mb-4">
              <span>Untuk Siswa SMA &amp; Mahasiswa</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">8 Pertanyaan</span>
              <span aria-hidden="true">·</span>
              <span>Sekitar 2 Menit</span>
            </p>

            <h1
              ref={headingRef}
              tabIndex={-1}
              className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-slate-900 leading-[1.16] mb-5 focus:outline-none"
            >
              Temukan pola belajar yang paling nyaman untukmu.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-7">
              BelajarPas membantumu mengamati kecenderungan belajar lewat 8 situasi sehari-hari di
              sekolah maupun kampus—mulai dari mencatat, menghadapi materi sulit, sampai persiapan
              ujian.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-xl bg-teal-700 text-white text-base font-semibold hover:bg-teal-800 active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
              >
                <span>Mulai Kuis Sekarang</span>
                <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </button>

              <p className="text-sm text-slate-500">
                Ramah HP &amp; bisa dinavigasi penuh lewat keyboard.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-3 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <BookOpen className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" aria-hidden="true" />
                <p>
                  <strong className="font-semibold text-slate-800">Bahan eksplorasi, bukan diagnosis:</strong>{' '}
                  Hasil kuis ini bukan label tetap atau penilaian kemampuan, melainkan titik awal
                  untuk mencoba strategi belajar baru.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" aria-hidden="true" />
                <p>
                  <strong className="font-semibold text-slate-800">Privasi terjaga penuh:</strong>{' '}
                  Tanpa login, tanpa database, dan tanpa mengirim atau menyimpan jawaban maupun data
                  contoh ke mana pun.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="aspect-[4/3] w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
              {!imageFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Ilustrasi meja belajar dengan buku peta konsep visual, headphone untuk belajar auditori, dan balok kayu serta catatan untuk praktik kinestetik"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-50">
                  <div className="flex items-center gap-4 text-teal-700 mb-3">
                    <Eye className="w-7 h-7" aria-hidden="true" />
                    <Headphones className="w-7 h-7" aria-hidden="true" />
                    <Hand className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-slate-700">
                    Eksplorasi Visual, Auditori &amp; Kinestetik
                  </p>
                </div>
              )}
            </div>

            <div className="p-6 divide-y divide-slate-100">
              <div className="pb-4 flex items-start gap-3">
                <Eye className="w-5 h-5 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">Visual</h2>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Peta konsep, diagram, warna penanda, dan tata letak ringkasan.
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Headphones className="w-5 h-5 text-teal-700 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">Auditori</h2>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Menyimak penjelasan, diskusi aktif, dan mengulang poin secara lisan.
                  </p>
                </div>
              </div>

              <div className="pt-4 flex items-start gap-3">
                <Hand className="w-5 h-5 text-amber-700 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">Kinestetik</h2>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Latihan soal langsung, contoh nyata, dan sesi belajar aktif.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
