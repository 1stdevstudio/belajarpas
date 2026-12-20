import test from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTIONS, LearningStyle } from '../data/questions';
import {
  AnswerMap,
  calculateQuizResult,
  getProgressPercent,
  validateDummyProfile,
  validateStepAnswer,
} from './quizLogic';

test('QUIZ_QUESTIONS contains exactly 8 questions with visual, auditori, and kinestetik options each', () => {
  assert.equal(QUIZ_QUESTIONS.length, 8);
  const ids = new Set<number>();

  for (const question of QUIZ_QUESTIONS) {
    assert.ok(!ids.has(question.id), `Duplicate question id ${question.id}`);
    ids.add(question.id);
    assert.equal(question.options.length, 3);

    const styles = new Set(question.options.map((opt) => opt.style));
    assert.deepEqual(styles, new Set<LearningStyle>(['visual', 'auditori', 'kinestetik']));
  }
});

test('calculateQuizResult identifies a clear single winner with 2 tips and no tie explanation', () => {
  const answers: AnswerMap = {
    1: 'visual',
    2: 'visual',
    3: 'visual',
    4: 'visual',
    5: 'visual',
    6: 'auditori',
    7: 'auditori',
    8: 'kinestetik',
  };

  const result = calculateQuizResult(answers, QUIZ_QUESTIONS);
  assert.equal(result.totalAnswered, 8);
  assert.equal(result.counts.visual, 5);
  assert.equal(result.counts.auditori, 2);
  assert.equal(result.counts.kinestetik, 1);
  assert.equal(result.isTie, false);
  assert.deepEqual(result.topStyles, ['visual']);
  assert.equal(result.tieExplanation, null);
  assert.equal(result.tips.length, 2);
  assert.ok(result.headline.includes('Visual'));
});

test('calculateQuizResult handles a 4-4-0 tie between Visual and Auditori', () => {
  const answers: AnswerMap = {
    1: 'visual',
    2: 'visual',
    3: 'visual',
    4: 'visual',
    5: 'auditori',
    6: 'auditori',
    7: 'auditori',
    8: 'auditori',
  };

  const result = calculateQuizResult(answers, QUIZ_QUESTIONS);
  assert.equal(result.totalAnswered, 8);
  assert.equal(result.isTie, true);
  assert.deepEqual(result.topStyles, ['visual', 'auditori']);
  assert.ok(result.headline.includes('Seri'));
  assert.ok(result.tieExplanation?.includes('Visual dan Auditori'));
  assert.ok(result.tieExplanation?.includes('4 dari 8'));
  assert.equal(result.tips.length, 2);
});

test('calculateQuizResult handles a 3-3-2 tie between Auditori and Kinestetik', () => {
  const answers: AnswerMap = {
    1: 'auditori',
    2: 'auditori',
    3: 'auditori',
    4: 'kinestetik',
    5: 'kinestetik',
    6: 'kinestetik',
    7: 'visual',
    8: 'visual',
  };

  const result = calculateQuizResult(answers, QUIZ_QUESTIONS);
  assert.equal(result.isTie, true);
  assert.deepEqual(result.topStyles, ['auditori', 'kinestetik']);
  assert.equal(result.maxCount, 3);
  assert.ok(result.tieExplanation?.includes('Auditori dan Kinestetik'));
  assert.equal(result.tips.length, 2);
});

test('validateStepAnswer blocks empty selection and passes when answered', () => {
  assert.ok(validateStepAnswer(1, {}) !== null);
  assert.equal(validateStepAnswer(1, { 1: 'kinestetik' }), null);
});

test('validateDummyProfile enforces required name and basic email format', () => {
  const emptyRes = validateDummyProfile('   ', '');
  assert.equal(emptyRes.isValid, false);
  assert.ok(emptyRes.errors.name);
  assert.ok(emptyRes.errors.email);

  const shortNameRes = validateDummyProfile('A', 'bukan-email');
  assert.equal(shortNameRes.isValid, false);
  assert.ok(shortNameRes.errors.name);
  assert.ok(shortNameRes.errors.email);

  const invalidSpaceEmail = validateDummyProfile('Budi Santoso', 'budi santoso@contoh.id');
  assert.equal(invalidSpaceEmail.isValid, false);
  assert.equal(invalidSpaceEmail.errors.name, undefined);
  assert.ok(invalidSpaceEmail.errors.email);

  const validRes = validateDummyProfile('  Nadia Pratama ', ' nadia.dummy@contoh.id ');
  assert.equal(validRes.isValid, true);
  assert.deepEqual(validRes.errors, {});
  assert.equal(validRes.sanitized.name, 'Nadia Pratama');
  assert.equal(validRes.sanitized.email, 'nadia.dummy@contoh.id');
});

test('getProgressPercent calculates bounded step progress accurately', () => {
  assert.equal(getProgressPercent(0, 8), 13);
  assert.equal(getProgressPercent(3, 8), 50);
  assert.equal(getProgressPercent(7, 8), 100);
});
