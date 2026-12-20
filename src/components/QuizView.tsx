import { useEffect } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, Check, Keyboard } from 'lucide-react';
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

  return (
    <section className="animate-step-enter py-6 sm:py-10" key={question.id}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <div className="mb-5">
              <div className="flex items-center justify-between gap-4 text-sm mb-2">
                <span className="font-semibold text-slate-900 tabular-nums">
                  Pertanyaan {stepNumber} dari {totalQuestions}
                </span>
                <span className="text-slate-500 tabular-nums">{progressPercent}%</span>
              </div>
              <div
                role="progressbar"
                aria-label="Progres kuis"
                aria-valuemin={1}
                aria-valuemax={totalQuestions}
                aria-valuenow={stepNumber}
                aria-valuetext={`Pertanyaan ${stepNumber} dari ${totalQuestions}`}
                className="h-2 w-full bg-slate-200 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-teal-700 rounded-full transition-all duration-200 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <nav aria-label="Lompat ke pertanyaan" className="lg:hidden mt-3">
                <ol className="flex items-center gap-1.5">
                  {questions.map((item, idx) => {
                    const isCurrent = idx === currentIndex;
                    const isAnswered = Boolean(answers[item.id]);
                    const canJump = idx <= furthestReachable && !isCurrent;
                    return (
                      <li key={item.id} className="flex-1">
                        <button
                          type="button"
                          disabled={!canJump}
                          onClick={() => onJumpTo(idx)}
                          aria-current={isCurrent ? 'step' : undefined}
                          aria-label={`Pertanyaan ${idx + 1}: ${item.context}${isAnswered ? ', sudah dijawab' : ''}`}
                          className={`w-full h-8 rounded-lg text-xs font-mono tabular-nums border transition-colors ${
                            isCurrent
                              ? 'border-teal-700 bg-teal-700 text-white font-semibold'
                              : isAnswered
                                ? 'border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100'
                                : 'border-slate-200 bg-white text-slate-400'
                          } disabled:cursor-default`}
                        >
                          {idx + 1}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8">
              <p className="text-sm font-medium text-teal-800 mb-2">{question.context}</p>

              <h1
                ref={headingRef}
                tabIndex={-1}
                className="scroll-mt-20 text-xl sm:text-2xl font-bold text-slate-900 leading-snug mb-6 focus:outline-none"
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
                        className={`group relative flex items-start gap-3.5 p-4 sm:p-4.5 min-h-[60px] rounded-xl border cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-teal-700 focus-within:ring-offset-2 ${
                          isChecked
                            ? 'border-teal-700 bg-teal-50/60 text-slate-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50/70'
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
                          className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            isChecked
                              ? 'border-teal-700 bg-teal-700 text-white'
                              : 'border-slate-300 bg-white group-hover:border-slate-400'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </span>

                        <span className="flex-1 text-sm sm:text-base leading-relaxed">
                          {option.label}
                        </span>

                        <span
                          aria-hidden="true"
                          className={`hidden sm:inline-flex items-center justify-center w-6 h-6 rounded-md text-xs font-mono tabular-nums shrink-0 mt-0.5 border ${
                            isChecked
                              ? 'border-teal-300 bg-white text-teal-800'
                              : 'border-slate-200 bg-slate-50 text-slate-500'
                          }`}
                        >
                          {index + 1}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {validationError && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{validationError}</span>
                </div>
              )}

              <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onBack}
                  aria-label={
                    currentIndex === 0
                      ? 'Kembali ke halaman beranda'
                      : `Kembali ke pertanyaan ${currentIndex}`
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 min-h-[48px] rounded-xl border border-slate-200 bg-white text-slate-700 text-sm sm:text-base font-medium hover:bg-slate-50 hover:text-slate-900 active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Kembali</span>
                </button>

                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 min-h-[48px] rounded-xl bg-teal-700 text-white text-sm sm:text-base font-semibold hover:bg-teal-800 active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
                >
                  <span>{isLastQuestion ? 'Lanjut ke Data Contoh' : 'Lanjut'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <aside
            aria-label="Ringkasan progres dan panduan keyboard"
            className="hidden lg:block lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 space-y-6"
          >
            <div>
              <h2 className="text-sm font-semibold text-slate-900 mb-3.5">Daftar Pertanyaan</h2>
              <ol className="space-y-2">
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
                        className={`w-full text-left flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          isCurrent
                            ? 'bg-teal-50 text-teal-900 font-semibold'
                            : isAnswered
                              ? 'text-slate-700 hover:bg-slate-50'
                              : canJump
                                ? 'text-slate-600 hover:bg-slate-50'
                                : 'text-slate-400 cursor-default'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="font-mono text-xs tabular-nums shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="truncate">{item.context}</span>
                        </span>
                        {isAnswered && (
                          <Check
                            className={`w-4 h-4 shrink-0 ${
                              isCurrent ? 'text-teal-700' : 'text-slate-500'
                            }`}
                            aria-label="Sudah dijawab"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="border-t border-slate-100 pt-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
                <Keyboard className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                <h2>Pintasan Keyboard</h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tekan angka <span className="font-mono text-slate-800">1</span>,{' '}
                <span className="font-mono text-slate-800">2</span>, atau{' '}
                <span className="font-mono text-slate-800">3</span> untuk memilih jawaban, gunakan
                tombol panah untuk berpindah opsi, lalu <span className="font-mono text-slate-800">Tab</span>{' '}
                atau <span className="font-mono text-slate-800">Enter</span> untuk lanjut.
              </p>
            </div>

            <div className="border-t border-slate-100 pt-4 text-xs text-slate-500 leading-relaxed">
              Klik nomor soal yang sudah dijawab untuk meninjau atau mengubah jawabanmu. Jawaban hanya dihitung sementara di layar ini dan tidak disimpan ke mana pun.
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
