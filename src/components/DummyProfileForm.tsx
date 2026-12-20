import { useState } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight } from 'lucide-react';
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

  const inputClass = (hasError: boolean) =>
    `w-full px-0 py-3 min-h-[52px] bg-transparent border-0 border-b-[1.5px] rounded-none text-lg text-ink placeholder:text-faint transition-colors ${
      hasError
        ? 'border-danger'
        : 'border-faint hover:border-ink focus:border-pine'
    }`;

  return (
    <section className="animate-step-enter">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <p className="kicker text-pine mb-4 tabular-nums">
              8 dari 8 Pertanyaan Selesai · Satu Langkah Sebelum Hasil
            </p>

            <h1
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-[2rem] leading-[1.12] sm:text-[2.75rem] sm:leading-[1.08] font-medium tracking-[-0.02em] text-ink mb-5 focus:outline-none"
            >
              Isi nama &amp; email dummy dulu
            </h1>

            <p className="text-base sm:text-[1.0625rem] text-ink-soft leading-[1.65] max-w-[34rem] mb-10">
              Data contoh ini hanya dipakai untuk menyapamu di halaman hasil. Kamu cukup memakai
              nama panggilan dan alamat email fiktif—tidak ada data yang dikirim atau disimpan.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-8 max-w-[34rem]">
              <div>
                <label htmlFor="dummy-name" className="kicker text-ink-soft block">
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
                  className={inputClass(Boolean(errors.name))}
                />
                {errors.name && (
                  <p
                    id="dummy-name-error"
                    role="alert"
                    className="mt-2.5 flex items-center gap-1.5 text-sm text-danger"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="dummy-email" className="kicker text-ink-soft block">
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
                  className={inputClass(Boolean(errors.email))}
                />
                {errors.email ? (
                  <p
                    id="dummy-email-error"
                    role="alert"
                    className="mt-2.5 flex items-center gap-1.5 text-sm text-danger"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                ) : (
                  <p id="dummy-email-hint" className="mt-2.5 text-xs text-muted">
                    Tidak perlu email asli—cukup pakai format email contoh seperti siswa@contoh.id.
                  </p>
                )}
              </div>

              <div className="pt-6 border-t border-rule flex items-center justify-between gap-3">
                <button type="button" onClick={onBack} className="btn btn-quiet">
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Kembali</span>
                </button>

                <button type="submit" className="btn btn-primary px-6">
                  <span>Lihat Hasil</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>

          <aside className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10 pt-8 lg:pt-1 border-t border-rule lg:border-t-0">
            <h2 className="font-display text-xl sm:text-2xl font-medium text-ink tracking-[-0.01em] mb-6">
              Kenapa data ini tidak disimpan?
            </h2>

            <ol className="space-y-6 text-sm text-ink-soft">
              {[
                {
                  title: '100% di memori sementara:',
                  body: 'BelajarPas tidak terhubung ke database, API, atau layanan eksternal apa pun.',
                },
                {
                  title: 'Langsung bersih saat ulangi:',
                  body: 'Begitu kamu menekan tombol Ulangi atau memuat ulang halaman, nama, email contoh, dan seluruh jawaban langsung terhapus.',
                },
                {
                  title: 'Fokus eksplorasi mandiri:',
                  body: 'Tujuan utama kuis ini adalah membantu kamu mencoba cara belajar yang lebih sesuai untuk tugas dan ujian.',
                },
              ].map((item, idx) => (
                <li key={item.title} className="grid grid-cols-[2rem_1fr] gap-2">
                  <span className="font-mono text-xs text-faint tabular-nums pt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="leading-relaxed">
                    <strong className="font-semibold text-ink">{item.title}</strong> {item.body}
                  </p>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
