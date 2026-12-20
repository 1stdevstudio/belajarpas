import { useState } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { validateDummyProfile } from '../utils/quizLogic';

interface DummyProfileFormProps {
  initialName: string;
  initialEmail: string;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onBack: () => void;
  onSubmit: (profile: { name: string; email: string }) => void;
}

export function DummyProfileForm({
  initialName,
  initialEmail,
  headingRef,
  onBack,
  onSubmit,
}: DummyProfileFormProps) {
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateDummyProfile(name, email);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    onSubmit(validation.sanitized);
  };

  return (
    <section className="animate-step-enter py-6 sm:py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-8">
            <p className="text-sm font-medium text-teal-800 mb-2 tabular-nums">
              8 dari 8 Pertanyaan Selesai · Satu Langkah Sebelum Hasil
            </p>

            <h1
              ref={headingRef}
              tabIndex={-1}
              className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug mb-3 focus:outline-none"
            >
              Isi nama &amp; email dummy dulu
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              Data contoh ini hanya dipakai untuk menyapamu di halaman hasil. Kamu cukup memakai
              nama panggilan dan alamat email fiktif—tidak ada data yang dikirim atau disimpan.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="dummy-name"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Nama (atau nama contoh)
                </label>
                <input
                  id="dummy-name"
                  name="dummyName"
                  type="text"
                  autoComplete="off"
                  placeholder="Contoh: Nadia Pratama"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'dummy-name-error' : undefined}
                  className={`w-full px-4 py-3 min-h-[48px] rounded-xl border text-base text-slate-900 placeholder:text-slate-400 bg-white transition-colors ${
                    errors.name
                      ? 'border-red-400 bg-red-50/40'
                      : 'border-slate-300 hover:border-slate-400'
                  }`}
                />
                {errors.name && (
                  <p
                    id="dummy-name-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-sm text-red-700"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="dummy-email"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Email dummy
                </label>
                <input
                  id="dummy-email"
                  name="dummyEmail"
                  type="email"
                  autoComplete="off"
                  inputMode="email"
                  placeholder="Contoh: nadia.dummy@contoh.id"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'dummy-email-error' : 'dummy-email-hint'}
                  className={`w-full px-4 py-3 min-h-[48px] rounded-xl border text-base text-slate-900 placeholder:text-slate-400 bg-white transition-colors ${
                    errors.email
                      ? 'border-red-400 bg-red-50/40'
                      : 'border-slate-300 hover:border-slate-400'
                  }`}
                />
                {errors.email ? (
                  <p
                    id="dummy-email-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-sm text-red-700"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                ) : (
                  <p id="dummy-email-hint" className="mt-1.5 text-xs text-slate-500">
                    Tidak perlu email asli—cukup pakai format email contoh seperti siswa@contoh.id.
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 min-h-[48px] rounded-xl border border-slate-200 bg-white text-slate-700 text-sm sm:text-base font-medium hover:bg-slate-50 hover:text-slate-900 active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Kembali</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 min-h-[48px] rounded-xl bg-teal-700 text-white text-sm sm:text-base font-semibold hover:bg-teal-800 active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
                >
                  <span>Lihat Hasil</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>

          <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-slate-900">
              <ShieldCheck className="w-5 h-5 text-teal-700 shrink-0" aria-hidden="true" />
              <h2 className="text-base font-semibold">Kenapa data ini tidak disimpan?</h2>
            </div>

            <div className="divide-y divide-slate-100 text-sm text-slate-600">
              <p className="pb-3.5 leading-relaxed">
                <strong className="font-semibold text-slate-800">100% di memori sementara:</strong>{' '}
                BelajarPas tidak terhubung ke database, API, atau layanan eksternal apa pun.
              </p>
              <p className="py-3.5 leading-relaxed">
                <strong className="font-semibold text-slate-800">Langsung bersih saat ulangi:</strong>{' '}
                Begitu kamu menekan tombol Ulangi atau memuat ulang halaman, nama, email contoh, dan
                seluruh jawaban langsung terhapus.
              </p>
              <p className="pt-3.5 leading-relaxed">
                <strong className="font-semibold text-slate-800">Fokus eksplorasi mandiri:</strong>{' '}
                Tujuan utama kuis ini adalah membantu kamu mencoba cara belajar yang lebih sesuai
                untuk tugas dan ujian.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
