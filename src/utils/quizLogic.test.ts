import test from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTIONS, LearningStyle } from '../data/questions';
import {
  AnswerMap,
  buildResultShareText,
  buildStudyPlan,
  calculateQuizResult,
  countAnswered,
  formatSharePercentages,
  getFurthestReachableIndex,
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

test('getFurthestReachableIndex stops at the first unanswered question', () => {
  assert.equal(getFurthestReachableIndex({}, QUIZ_QUESTIONS), 0);
  assert.equal(getFurthestReachableIndex({ 1: 'visual', 2: 'auditori' }, QUIZ_QUESTIONS), 2);
  // A gap means later answers are not reachable via jump navigation.
  assert.equal(getFurthestReachableIndex({ 1: 'visual', 3: 'auditori' }, QUIZ_QUESTIONS), 1);
  const all: AnswerMap = Object.fromEntries(QUIZ_QUESTIONS.map((q) => [q.id, 'visual']));
  assert.equal(getFurthestReachableIndex(all, QUIZ_QUESTIONS), QUIZ_QUESTIONS.length - 1);
  assert.equal(countAnswered(all, QUIZ_QUESTIONS), 8);
});

test('buildStudyPlan returns 5 days using only the top style when there is a single winner', () => {
  const plan = buildStudyPlan(['kinestetik']);
  assert.equal(plan.length, 5);
  assert.ok(plan.every((d) => d.style === 'kinestetik'));
  assert.equal(new Set(plan.map((d) => d.focus)).size, 5);
  assert.deepEqual(
    plan.map((d) => d.day),
    ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']
  );
});

test('buildStudyPlan alternates tied styles without repeating activities', () => {
  const plan = buildStudyPlan(['visual', 'auditori']);
  assert.deepEqual(
    plan.map((d) => d.style),
    ['visual', 'auditori', 'visual', 'auditori', 'visual']
  );
  assert.equal(new Set(plan.map((d) => d.focus)).size, 5);

  const threeWay = buildStudyPlan(['visual', 'auditori', 'kinestetik']);
  assert.deepEqual(new Set(threeWay.map((d) => d.style)), new Set(['visual', 'auditori', 'kinestetik']));
});

test('buildResultShareText summarises scores and tips without the dummy email', () => {
  const answers: AnswerMap = { 1: 'visual', 2: 'visual', 3: 'visual', 4: 'auditori', 5: 'kinestetik', 6: 'visual', 7: 'visual', 8: 'auditori' };
  const result = calculateQuizResult(answers, QUIZ_QUESTIONS);
  const text = buildResultShareText('Nadia', result);
  assert.ok(text.includes('Hasil BelajarPas untuk Nadia'));
  assert.ok(text.includes('Visual: 5 dari 8'));
  assert.ok(text.includes('1. '));
  assert.ok(text.includes('2. '));
  assert.ok(!text.includes('@'));
});

test('seri 3 Visual, 3 Auditori, 2 Kinestetik: label seri benar dan persentase tampilan 37,5% + 37,5% + 25% = 100%', () => {
  const answers: AnswerMap = {};
  const plan: LearningStyle[] = ['visual', 'visual', 'visual', 'auditori', 'auditori', 'auditori', 'kinestetik', 'kinestetik'];
  QUIZ_QUESTIONS.forEach((q, idx) => {
    answers[q.id] = plan[idx];
  });

  const result = calculateQuizResult(answers, QUIZ_QUESTIONS);
  assert.deepEqual(result.breakdown.map((b) => b.count), [3, 3, 2]);
  assert.equal(result.isTie, true);
  assert.deepEqual(result.topStyles, ['visual', 'auditori']);

  const labels = formatSharePercentages(result.breakdown.map((b) => b.count));
  assert.deepEqual(labels, ['37,5%', '37,5%', '25%']);
  const sum = labels.reduce((acc, l) => acc + Number(l.replace('%', '').replace(',', '.')), 0);
  assert.equal(sum, 100);
});

test('formatSharePercentages selalu berjumlah 100 dan menangani kasus tepi', () => {
  assert.deepEqual(formatSharePercentages([8, 0, 0]), ['100%', '0%', '0%']);
  assert.deepEqual(formatSharePercentages([4, 4, 0]), ['50%', '50%', '0%']);
  assert.deepEqual(formatSharePercentages([0, 0, 0]), ['0%', '0%', '0%']);
  assert.deepEqual(formatSharePercentages([1, 1, 1]), ['33,4%', '33,3%', '33,3%']);

  for (let v = 0; v <= 8; v++) {
    for (let a = 0; a <= 8 - v; a++) {
      const k = 8 - v - a;
      const labels = formatSharePercentages([v, a, k]);
      const tenths = labels.reduce((acc, l) => acc + Math.round(Number(l.replace('%', '').replace(',', '.')) * 10), 0);
      assert.equal(tenths, 1000, `${v}/${a}/${k} -> ${labels.join(' + ')}`);
    }
  }
});
