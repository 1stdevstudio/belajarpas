import { LearningStyle } from './questions';

export interface StudyActivity {
  focus: string;
  activity: string;
  minutes: number;
}

/**
 * Lima aktivitas per gaya belajar, diurutkan dari "memahami" ke "menguji".
 * Dipakai untuk menyusun rencana belajar 5 hari di halaman hasil.
 */
export const STUDY_ACTIVITIES: Record<LearningStyle, StudyActivity[]> = {
  visual: [
    {
      focus: 'Peta gambaran besar',
      activity: 'Pindai satu bab, lalu gambar peta konsep berisi 5–7 ide utama dan hubungannya.',
      minutes: 25,
    },
    {
      focus: 'Catatan berwarna',
      activity: 'Rapikan catatan dengan 3 warna tetap: definisi, contoh, dan hal yang sering keluar di ujian.',
      minutes: 25,
    },
    {
      focus: 'Tabel perbandingan',
      activity: 'Bandingkan 2–3 konsep yang mirip dalam satu tabel supaya perbedaannya terlihat sekilas.',
      minutes: 20,
    },
    {
      focus: 'Video + sketsa',
      activity: 'Tonton satu video materi, hentikan di tiap bagian, dan sketsa diagram alurnya tanpa melihat.',
      minutes: 30,
    },
    {
      focus: 'Rangkuman satu halaman',
      activity: 'Tutup buku, lalu buat ulang rangkuman satu halaman dari ingatan. Cocokkan dan tandai yang terlewat.',
      minutes: 25,
    },
  ],
  auditori: [
    {
      focus: 'Simak & tangkap poin',
      activity: 'Dengarkan penjelasan (kelas, rekaman, atau podcast materi) dan tulis 5 poin kunci dengan kalimatmu.',
      minutes: 25,
    },
    {
      focus: 'Ajarkan ulang',
      activity: 'Jelaskan materi hari ini dengan suara pelan seolah mengajar teman, tanpa melihat catatan.',
      minutes: 20,
    },
    {
      focus: 'Tanya jawab lisan',
      activity: 'Buat 10 pertanyaan singkat, lalu jawab bergantian dengan teman atau rekam jawabanmu sendiri.',
      minutes: 25,
    },
    {
      focus: 'Rekaman ringkasan',
      activity: 'Rekam ringkasan 3 menit berisi definisi dan alur penting, lalu dengarkan saat perjalanan.',
      minutes: 20,
    },
    {
      focus: 'Diskusi kasus',
      activity: 'Diskusikan satu soal sulit bersama teman dan saling jelaskan alasan di balik tiap langkah.',
      minutes: 30,
    },
  ],
  kinestetik: [
    {
      focus: 'Langsung coba',
      activity: 'Baca teori singkat, lalu segera kerjakan 3 contoh soal sederhana sebelum lanjut membaca.',
      minutes: 25,
    },
    {
      focus: 'Kartu soal fisik',
      activity: 'Buat 10 kartu soal dari kertas, kocok, dan kerjakan acak. Pisahkan kartu yang masih salah.',
      minutes: 25,
    },
    {
      focus: 'Sprint 25+5',
      activity: 'Satu sesi fokus 25 menit diikuti jeda gerak 5 menit, ulangi dua kali dengan target soal jelas.',
      minutes: 60,
    },
    {
      focus: 'Contoh nyata',
      activity: 'Hubungkan konsep dengan kejadian sehari-hari, lalu buat satu percobaan atau simulasi kecil.',
      minutes: 30,
    },
    {
      focus: 'Simulasi ujian',
      activity: 'Kerjakan latihan soal dengan batas waktu seperti ujian asli, lalu periksa dan perbaiki kesalahan.',
      minutes: 45,
    },
  ],
};

export const STUDY_DAY_LABELS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'] as const;
