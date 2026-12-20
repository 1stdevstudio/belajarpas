import {
  LEARNING_STYLE_ORDER,
  LearningStyle,
  QuizQuestion,
  STYLE_PROFILES,
  TIE_PAIR_TIPS,
} from '../data/questions';
import { STUDY_ACTIVITIES, STUDY_DAY_LABELS } from '../data/studyPlan';

export type AnswerMap = Partial<Record<number, LearningStyle>>;

export interface StyleScoreItem {
  style: LearningStyle;
  name: string;
  count: number;
  percentage: number;
  isTop: boolean;
}

export interface QuizResultSummary {
  counts: Record<LearningStyle, number>;
  breakdown: StyleScoreItem[];
  totalAnswered: number;
  maxCount: number;
  topStyles: LearningStyle[];
  isTie: boolean;
  headline: string;
  summary: string;
  tieExplanation: string | null;
  tips: [string, string];
}

export interface DummyProfileValidation {
  isValid: boolean;
  errors: {
    name?: string;
    email?: string;
  };
  sanitized: {
    name: string;
    email: string;
  };
}

export function validateStepAnswer(questionId: number, answers: AnswerMap): string | null {
  if (!answers[questionId]) {
    return 'Pilih salah satu jawaban terlebih dahulu sebelum melanjutkan.';
  }
  return null;
}

export function getProgressPercent(currentIndex: number, totalQuestions: number): number {
  if (totalQuestions <= 0) return 0;
  const clampedStep = Math.min(Math.max(currentIndex + 1, 1), totalQuestions);
  return Math.round((clampedStep / totalQuestions) * 100);
}

export function validateDummyProfile(nameInput: string, emailInput: string): DummyProfileValidation {
  const name = nameInput.trim();
  const email = emailInput.trim();
  const errors: { name?: string; email?: string } = {};

  if (!name) {
    errors.name = 'Nama panggilan atau nama dummy wajib diisi.';
  } else if (name.length < 2) {
    errors.name = 'Nama minimal terdiri dari 2 karakter.';
  } else if (name.length > 80) {
    errors.name = 'Nama maksimal 80 karakter.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    errors.email = 'Email dummy wajib diisi (contoh: nama@contoh.id).';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Format email belum sesuai. Gunakan format seperti nama@contoh.id.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name,
      email,
    },
  };
}

function formatIndonesianList(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} dan ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, dan ${items[items.length - 1]}`;
}

export function calculateQuizResult(
  answers: AnswerMap,
  questions: QuizQuestion[]
): QuizResultSummary {
  const counts: Record<LearningStyle, number> = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };

  for (const q of questions) {
    const chosen = answers[q.id];
    if (chosen && chosen in counts) {
      counts[chosen] += 1;
    }
  }

  const totalAnswered = counts.visual + counts.auditori + counts.kinestetik;
  const maxCount = Math.max(counts.visual, counts.auditori, counts.kinestetik);

  const topStyles = LEARNING_STYLE_ORDER.filter(
    (style) => maxCount > 0 && counts[style] === maxCount
  );

  const isTie = topStyles.length > 1;

  const breakdown: StyleScoreItem[] = LEARNING_STYLE_ORDER.map((style) => ({
    style,
    name: STYLE_PROFILES[style].name,
    count: counts[style],
    percentage: totalAnswered > 0 ? Math.round((counts[style] / totalAnswered) * 100) : 0,
    isTop: topStyles.includes(style),
  }));

  if (!isTie && topStyles.length === 1) {
    const winner = topStyles[0];
    const profile = STYLE_PROFILES[winner];

    return {
      counts,
      breakdown,
      totalAnswered,
      maxCount,
      topStyles,
      isTie: false,
      headline: `Kecenderungan Terbanyak: ${profile.name}`,
      summary: profile.description,
      tieExplanation: null,
      tips: profile.tips,
    };
  }

  const tiedNames = topStyles.map((style) => STYLE_PROFILES[style].name);
  const tiedLabel = formatIndonesianList(tiedNames);
  const tieKey = [...topStyles].sort().join('-');
  const tips =
    TIE_PAIR_TIPS[tieKey] ?? TIE_PAIR_TIPS['auditori-kinestetik-visual'];

  const tieExplanation =
    topStyles.length > 1
      ? `Hasilmu seri antara ${tiedLabel} dengan masing-masing ${maxCount} dari ${totalAnswered} pilihan. Kondisi seri ini wajar banget—artinya kamu fleksibel dan nyaman memadukan lebih dari satu cara belajar tergantung jenis materi, suasana kelas, atau target ujianmu.`
      : 'Belum ada jawaban yang tercatat. Ulangi kuis untuk melihat kecenderungan belajarmu.';

  return {
    counts,
    breakdown,
    totalAnswered,
    maxCount,
    topStyles,
    isTie,
    headline: topStyles.length > 1 ? `Hasil Seri: ${tiedLabel}` : 'Hasil Eksplorasi Belajar',
    summary:
      'Kamu memiliki keseimbangan preferensi di lebih dari satu jalur belajar, sehingga bisa menggabungkan strategi keduanya agar sesi belajar lebih variatif.',
    tieExplanation,
    tips,
  };
}

/**
 * Indeks soal terjauh yang boleh dibuka: semua soal sebelum indeks ini sudah dijawab.
 * Dipakai untuk navigasi lompat soal agar pengguna tidak melewati soal yang belum dijawab.
 */
export function getFurthestReachableIndex(answers: AnswerMap, questions: QuizQuestion[]): number {
  for (let i = 0; i < questions.length; i += 1) {
    if (!answers[questions[i].id]) return i;
  }
  return Math.max(0, questions.length - 1);
}

export function countAnswered(answers: AnswerMap, questions: QuizQuestion[]): number {
  return questions.filter((q) => Boolean(answers[q.id])).length;
}

export interface StudyPlanDay {
  day: string;
  style: LearningStyle;
  focus: string;
  activity: string;
  minutes: number;
}

/**
 * Menyusun rencana belajar 5 hari. Gaya tunggal memakai 5 aktivitasnya sendiri;
 * hasil seri mengambil aktivitas bergiliran dari gaya-gaya yang seri.
 */
export function buildStudyPlan(topStyles: LearningStyle[]): StudyPlanDay[] {
  const styles = topStyles.length > 0 ? topStyles : LEARNING_STYLE_ORDER;
  const cursor: Record<LearningStyle, number> = { visual: 0, auditori: 0, kinestetik: 0 };

  return STUDY_DAY_LABELS.map((day, dayIndex) => {
    const style = styles[dayIndex % styles.length];
    const pool = STUDY_ACTIVITIES[style];
    const item = pool[cursor[style] % pool.length];
    cursor[style] += 1;
    return { day, style, ...item };
  });
}

/**
 * Ringkasan teks polos untuk disalin ke clipboard. Sengaja tidak memuat email dummy.
 */
export function buildResultShareText(name: string, result: QuizResultSummary): string {
  const lines = [
    `Hasil BelajarPas${name ? ` untuk ${name}` : ''}`,
    result.headline,
    '',
    ...result.breakdown.map((item) => `- ${item.name}: ${item.count} dari ${result.totalAnswered}`),
    '',
    'Tips untuk dicoba:',
    ...result.tips.map((tip, idx) => `${idx + 1}. ${tip}`),
    '',
    'Catatan: bahan eksplorasi, bukan diagnosis.',
  ];
  return lines.join('\n');
}
