/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { DummyProfileForm } from './components/DummyProfileForm';
import { AppScreen, Header } from './components/Header';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import { WelcomeView } from './components/WelcomeView';
import { LearningStyle, QUIZ_QUESTIONS } from './data/questions';
import { AnswerMap, calculateQuizResult, validateStepAnswer } from './utils/quizLogic';

function shouldAutostartFromQuery(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>(() =>
    shouldAutostartFromQuery() ? 'quiz' : 'welcome'
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [validationError, setValidationError] = useState<string | null>(null);
  const [dummyProfile, setDummyProfile] = useState({ name: '', email: '' });

  const mainHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const hasInteractedRef = useRef(false);

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
    mainHeadingRef.current?.focus({ preventScroll: true });
  }, [screen, currentIndex]);

  const resultSummary = useMemo(
    () => calculateQuizResult(answers, QUIZ_QUESTIONS),
    [answers]
  );

  const handleStartQuiz = () => {
    hasInteractedRef.current = true;
    setValidationError(null);
    setScreen('quiz');
  };

  const handleRestart = () => {
    hasInteractedRef.current = true;
    setAnswers({});
    setCurrentIndex(0);
    setValidationError(null);
    setDummyProfile({ name: '', email: '' });
    setScreen('quiz');
  };

  const handleGoHome = () => {
    hasInteractedRef.current = true;
    setValidationError(null);
    setScreen('welcome');
  };

  const handleSelectAnswer = (questionId: number, style: LearningStyle) => {
    setAnswers((prev) => ({ ...prev, [questionId]: style }));
    if (validationError) {
      setValidationError(null);
    }
  };

  const handleBackFromQuiz = () => {
    hasInteractedRef.current = true;
    setValidationError(null);
    if (currentIndex === 0) {
      setScreen('welcome');
      return;
    }
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextFromQuiz = () => {
    const activeQuestion = QUIZ_QUESTIONS[currentIndex];
    const error = validateStepAnswer(activeQuestion.id, answers);
    if (error) {
      setValidationError(error);
      return;
    }

    hasInteractedRef.current = true;
    setValidationError(null);

    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setScreen('profile');
    }
  };

  const handleJumpToQuestion = (index: number) => {
    hasInteractedRef.current = true;
    setValidationError(null);
    setCurrentIndex(Math.min(Math.max(index, 0), QUIZ_QUESTIONS.length - 1));
  };

  const handleBackFromProfile = () => {
    hasInteractedRef.current = true;
    setCurrentIndex(QUIZ_QUESTIONS.length - 1);
    setScreen('quiz');
  };

  const handleSubmitProfile = (profile: { name: string; email: string }) => {
    hasInteractedRef.current = true;
    setDummyProfile(profile);
    setScreen('result');
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper print:bg-white text-ink">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-ink focus:text-sheet focus:text-sm focus:font-semibold"
      >
        Langsung ke konten utama
      </a>

      <Header
        screen={screen}
        currentQuestionNumber={currentIndex + 1}
        totalQuestions={QUIZ_QUESTIONS.length}
        onGoHome={handleGoHome}
        onStartQuiz={handleStartQuiz}
        onRestart={handleRestart}
      />

      <main id="konten-utama" className="flex-1">
        {screen === 'welcome' && (
          <WelcomeView onStart={handleStartQuiz} headingRef={mainHeadingRef} />
        )}

        {screen === 'quiz' && (
          <QuizView
            questions={QUIZ_QUESTIONS}
            currentIndex={currentIndex}
            answers={answers}
            validationError={validationError}
            headingRef={mainHeadingRef}
            onSelectAnswer={handleSelectAnswer}
            onBack={handleBackFromQuiz}
            onNext={handleNextFromQuiz}
            onJumpTo={handleJumpToQuestion}
          />
        )}

        {screen === 'profile' && (
          <DummyProfileForm
            initialName={dummyProfile.name}
            initialEmail={dummyProfile.email}
            headingRef={mainHeadingRef}
            onBack={handleBackFromProfile}
            onSubmit={handleSubmitProfile}
          />
        )}

        {screen === 'result' && (
          <ResultView
            profile={dummyProfile}
            result={resultSummary}
            answers={answers}
            questions={QUIZ_QUESTIONS}
            headingRef={mainHeadingRef}
            onRestart={handleRestart}
            onGoHome={handleGoHome}
          />
        )}
      </main>

      <footer className="print:hidden border-t border-rule">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-muted">
          <p>
            <span className="font-display text-sm text-ink">BelajarPas</span> · Alat eksplorasi gaya
            belajar untuk siswa SMA &amp; mahasiswa.
          </p>
          <p>Berjalan sepenuhnya di browser · Tidak mengirim atau menyimpan data.</p>
        </div>
      </footer>
    </div>
  );
}
