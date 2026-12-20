import { useEffect } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { LearningStyle, QuizQuestion } from '../data/questions';
import { AnswerMap, getFurthestReachableIndex, getProgressPercent } from '../utils/quizLogic';

interface QuizViewProps {
  questions: QuizQuestion[];
  currentIndex: number;
  answers: AnswerMap;
  validationError: string | null;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onSelectAnswer: (questionId: number, style: LearningStyle) => void;
  onBack: () => void;
  onNext: () => void;
  onJumpTo: (index: number) => void;
}

export function QuizView({
  questions,
  currentIndex,
  answers,
  validationError,
  headingRef,
  onSelectAnswer,
  onBack,
  onNext,
  onJumpTo,
}: QuizViewProps) {
  const question = questions[currentIndex];
  const totalQuestions = questions.length;
  const stepNumber = currentIndex + 1;
  const progressPercent = getProgressPercent(currentIndex, totalQuestions);
  const selectedStyle = answers[question.id];
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const furthestReachable = Math.max(getFurthestReachableIndex(answers, questions), currentIndex);

  useEffect(() => {
    const selectOptionByShortcut = (digitKey: string) => {
      const optionIndex = Number(digitKey) - 1;
      const opt = question.options[optionIndex];
      if (!opt) return;
      onSelectAnswer(question.id, opt.style);
      const radioEl = document.querySelector<HTMLInputElement>(
        `input[type="radio"][name="question-${question.id}"][value="${opt.style}"]`
      );
      radioEl?.focus({ preventScroll: true });
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isRadio = target?.tagName === 'INPUT' && target.getAttribute('type') === 'radio';

      if (
        target &&
        !isRadio &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === '1' || event.key === '2' || event.key === '3') {
        event.preventDefault();
        selectOptionByShortcut(event.key);
        return;
      }

      if (event.key === 'Enter' && isRadio) {
        event.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [question, onSelectAnswer, onNext]);


  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section className="animate-step-enter" key={question.id}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-8 min-w-0">
            <div className="mb-10 sm:mb-12">
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <span className="kicker text-ink tabular-nums">
                  Pertanyaan {stepNumber} dari {totalQuestions}
                </span>
                <span className="font-mono text-xs text-faint tabular-nums">{progressPercent}%</span>
              </div>
              <div
                role="progressbar"
                aria-label="Progres kuis"
                aria-valuemin={1}
                aria-valuemax={totalQuestions}
                aria-valuenow={stepNumber}
                aria-valuetext={`Pertanyaan ${stepNumber} dari ${totalQuestions}`}
                className="h-[3px] w-full bg-rule overflow-hidden"
              >
                <div
                  className="h-full bg-ink transition-[width] duration-300 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <nav aria-label="Lompat ke pertanyaan" className="lg:hidden mt-4">
                <ol className="grid grid-cols-8 gap-1.5">
                  {questions.map((item, idx) => {
                    const isCurrent = idx === currentIndex;
                    const isAnswered = Boolean(answers[item.id]);
                    const canJump = idx <= furthestReachable && !isCurrent;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          disabled={!canJump}
                          onClick={() => onJumpTo(idx)}
                          aria-current={isCurrent ? 'step' : undefined}
                          aria-label={`Pertanyaan ${idx + 1}: ${item.context}${isAnswered ? ', sudah dijawab' : ''}`}
                          className={`w-full h-10 rounded-md font-mono text-xs tabular-nums transition-colors disabled:cursor-default ${
                            isCurrent
                              ? 'bg-ink text-sheet font-semibold'
                              : isAnswered
                                ? 'bg-pine-wash text-pine-deep hover:bg-[#d6e3db]'
                                : 'text-faint shadow-[inset_0_0_0_1px_var(--color-rule)]'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </div>

            <p className="kicker text-pine mb-4">{question.context}</p>

            <h1
              ref={headingRef}
              tabIndex={-1}
              className="scroll-mt-24 font-display text-[1.75rem] leading-[1.2] sm:text-[2.25rem] sm:leading-[1.16] font-medium tracking-[-0.015em] text-ink mb-9 focus:outline-none"
            >
              {question.prompt}
            </h1>

            <fieldset>
              <legend className="sr-only">
                Pilih salah satu jawaban untuk pertanyaan {stepNumber}
              </legend>

              <div className="space-y-3" role="radiogroup" aria-label={question.prompt}>
                {question.options.map((option, index) => {
                  const isChecked = selectedStyle === option.style;
                  return (
                    <label
                      key={option.id}
                      className={`group relative flex items-start gap-4 px-4 py-4 sm:px-5 sm:py-5 min-h-[64px] rounded-lg cursor-pointer transition-[background-color,box-shadow] duration-150 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-pine ${
                        isChecked
                          ? 'bg-sheet shadow-[inset_0_0_0_1.5px_var(--color-pine)] text-ink'
                          : 'bg-sheet/60 shadow-[inset_0_0_0_1px_var(--color-rule)] text-ink-soft hover:bg-sheet hover:shadow-[inset_0_0_0_1px_var(--color-rule-strong)]'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={option.style}
                        checked={isChecked}
                        onChange={() => onSelectAnswer(question.id, option.style)}
                        className="sr-only"
                      />

                      <span
                        aria-hidden="true"
                        className={`mt-[3px] w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-pine text-sheet'
                            : 'shadow-[inset_0_0_0_1.5px_var(--color-faint)] group-hover:shadow-[inset_0_0_0_1.5px_var(--color-ink)]'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3.5]" />}
                      </span>

                      <span className="flex-1 text-[0.9375rem] sm:text-base leading-[1.6]">
                        {option.label}
                      </span>

                      <kbd
                        aria-hidden="true"
                        className={`hidden sm:inline-flex items-center justify-center w-6 h-6 rounded font-mono text-[0.6875rem] tabular-nums shrink-0 mt-0.5 ${
                          isChecked
                            ? 'bg-pine-wash text-pine-deep'
                            : 'text-faint shadow-[inset_0_0_0_1px_var(--color-rule)]'
                        }`}
                      >
                        {index + 1}
                      </kbd>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {validationError && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 px-4 py-3.5 rounded-lg bg-danger-wash text-danger text-sm"
              >
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{validationError}</span>
              </div>
            )}

            <div className="mt-10 pt-6 border-t border-rule flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onBack}
                aria-label={
                  currentIndex === 0
                    ? 'Kembali ke halaman beranda'
                    : `Kembali ke pertanyaan ${currentIndex}`
                }
                className="btn btn-quiet px-4 text-sm sm:px-5 sm:text-[0.9375rem]"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Kembali</span>
              </button>

              <button
                type="button"
                onClick={onNext}
                className="btn btn-primary ml-auto px-5 text-sm sm:px-6 sm:text-[0.9375rem]"
              >
                <span>{isLastQuestion ? 'Lanjut ke Data Contoh' : 'Lanjut'}</span>
                <ArrowRight className="hidden min-[380px]:block w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <aside
            aria-label="Ringkasan progres dan panduan keyboard"
            className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 lg:border-l lg:border-rule lg:pl-10"
          >
            <h2 className="kicker mb-4">Daftar Pertanyaan</h2>
            <ol className="-mx-3">
              {questions.map((item, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = Boolean(answers[item.id]);
                const canJump = idx <= furthestReachable && !isCurrent;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      disabled={!canJump}
                      onClick={() => onJumpTo(idx)}
                      aria-current={isCurrent ? 'step' : undefined}
                      className={`w-full text-left flex items-center justify-between gap-3 px-3 min-h-[40px] rounded-md text-sm transition-colors ${
                        isCurrent
                          ? 'bg-sheet text-ink font-semibold shadow-[inset_2px_0_0_var(--color-pine)]'
                          : isAnswered
                            ? 'text-ink-soft hover:bg-sheet'
                            : canJump
                              ? 'text-muted hover:bg-sheet'
                              : 'text-faint cursor-default'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-[0.6875rem] tabular-nums shrink-0 opacity-80">
                          {pad(idx + 1)}
                        </span>
                        <span className="truncate">{item.context}</span>
                      </span>
                      {isAnswered && (
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 ${isCurrent ? 'text-pine' : 'text-faint'}`}
                          aria-label="Sudah dijawab"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-8 pt-6 border-t border-rule">
              <h2 className="kicker mb-2.5">Pintasan Keyboard</h2>
              <p className="text-xs text-muted leading-relaxed">
                Tekan angka <kbd className="font-mono text-ink">1</kbd>,{' '}
                <kbd className="font-mono text-ink">2</kbd>, atau{' '}
                <kbd className="font-mono text-ink">3</kbd> untuk memilih jawaban, gunakan tombol
                panah untuk berpindah opsi, lalu <kbd className="font-mono text-ink">Tab</kbd> atau{' '}
                <kbd className="font-mono text-ink">Enter</kbd> untuk lanjut.
              </p>
            </div>

            <p className="mt-6 pt-6 border-t border-rule text-xs text-muted leading-relaxed">
              Klik nomor soal yang sudah dijawab untuk meninjau atau mengubah jawabanmu. Jawaban
              hanya dihitung sementara di layar ini dan tidak disimpan ke mana pun.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
