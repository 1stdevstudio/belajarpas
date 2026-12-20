export type LearningStyle = 'visual' | 'auditori' | 'kinestetik';

export interface QuizOption {
  id: string;
  style: LearningStyle;
  label: string;
}

export interface QuizQuestion {
  id: number;
  context: string;
  prompt: string;
  options: [QuizOption, QuizOption, QuizOption];
}

export interface StyleProfile {
  key: LearningStyle;
  name: string;
  shortTagline: string;
  description: string;
  tips: [string, string];
}

export const LEARNING_STYLE_ORDER: LearningStyle[] = ['visual', 'auditori', 'kinestetik'];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    context: 'Memulai Bab Baru',
    prompt: 'Saat membuka bab pelajaran atau materi kuliah yang benar-benar baru, cara mana yang paling cepat membuatmu paham?',
    options: [
      {
        id: 'q1-v',
        style: 'visual',
        label: 'Melihat peta konsep, diagram alur, atau ringkasan tabel supaya gambaran besarnya langsung terlihat.',
      },
      {
        id: 'q1-a',
        style: 'auditori',
        label: 'Mendengarkan penjelasan guru, dosen, atau rekaman audio sambil menangkap poin-poin utamanya.',
      },
      {
        id: 'q1-k',
        style: 'kinestetik',
        label: 'Langsung mencoba contoh soal sederhana atau mempraktikkan langkah dasarnya sendiri.',
      },
    ],
  },
  {
    id: 2,
    context: 'Mencatat di Kelas',
    prompt: 'Bagaimana caramu mengolah catatan saat sedang mengikuti pelajaran di kelas atau perkuliahan?',
    options: [
      {
        id: 'q2-a',
        style: 'auditori',
        label: 'Fokus menyimak intonasi penjelasan, lalu mengulang poin pentingnya pelan-pelan dalam pikiran atau diskusi.',
      },
      {
        id: 'q2-k',
        style: 'kinestetik',
        label: 'Menulis ulang contoh penerapan dengan tangan sendiri atau langsung menandai bagian yang bisa dicoba.',
      },
      {
        id: 'q2-v',
        style: 'visual',
        label: 'Merapikan catatan dengan penanda warna, panah penghubung, kotak penting, atau sketsa kecil.',
      },
    ],
  },
  {
    id: 3,
    context: 'Persiapan Ujian',
    prompt: 'Menjelang UTS, UAS, atau ulangan harian, metode review mana yang terasa paling efektif untukmu?',
    options: [
      {
        id: 'q3-k',
        style: 'kinestetik',
        label: 'Mengerjakan latihan soal berulang kali atau membuat simulasi pengerjaan dengan batas waktu.',
      },
      {
        id: 'q3-v',
        style: 'visual',
        label: 'Membaca ulang rangkuman satu halaman, infografis, atau kartu catatan bergambar yang rapi.',
      },
      {
        id: 'q3-a',
        style: 'auditori',
        label: 'Belajar bareng teman sambil saling tanya jawab lisan atau menjelaskan ulang materi dengan suara.',
      },
    ],
  },
  {
    id: 4,
    context: 'Menghafal Istilah & Rumus',
    prompt: 'Ketika harus mengingat banyak istilah asing, tanggal sejarah, atau rumus penting, strategi apa yang paling membantu?',
    options: [
      {
        id: 'q4-v',
        style: 'visual',
        label: 'Membayangkan posisi rumus atau istilah tersebut di halaman buku dan mengelompokkannya dengan warna.',
      },
      {
        id: 'q4-k',
        style: 'kinestetik',
        label: 'Menuliskannya berulang kali sambil bergerak ringan atau menghubungkannya dengan contoh nyata sehari-hari.',
      },
      {
        id: 'q4-a',
        style: 'auditori',
        label: 'Mengucapkannya berulang dengan suara pelan, membuat singkatan berima, atau merekam lalu mendengarkannya.',
      },
    ],
  },
  {
    id: 5,
    context: 'Menghadapi Materi Sulit',
    prompt: 'Saat menemui konsep yang rumit dan membingungkan, langkah pertama apa yang biasanya kamu ambil?',
    options: [
      {
        id: 'q5-a',
        style: 'auditori',
        label: 'Bertanya langsung kepada teman, asisten, atau pengajar agar mendengar penjelasan dari sudut pandang lain.',
      },
      {
        id: 'q5-v',
        style: 'visual',
        label: 'Mencari ilustrasi, grafik perbandingan, atau video yang menampilkan animasi langkah demi langkah.',
      },
      {
        id: 'q5-k',
        style: 'kinestetik',
        label: 'Memecah masalah menjadi percobaan kecil dan mengotak-atik contoh kasus sampai menemukan polanya.',
      },
    ],
  },
  {
    id: 6,
    context: 'Tugas Kelompok & Presentasi',
    prompt: 'Saat mengerjakan proyek kelompok atau menyiapkan presentasi, peran mana yang paling membuatmu bersemangat?',
    options: [
      {
        id: 'q6-k',
        style: 'kinestetik',
        label: 'Membuat prototipe, menyiapkan demo langsung, atau menyusun alur praktik agar audiens ikut mencoba.',
      },
      {
        id: 'q6-a',
        style: 'auditori',
        label: 'Memimpin diskusi ide, merangkai alur penyampaian lisan, dan berlatih membawakan presentasi.',
      },
      {
        id: 'q6-v',
        style: 'visual',
        label: 'Merancang tampilan slide, bagan data, dan tata letak visual supaya materinya mudah dipindai.',
      },
    ],
  },
  {
    id: 7,
    context: 'Belajar Mandiri di Rumah',
    prompt: 'Saat belajar mandiri di kamar atau perpustakaan, cara belajar mana yang paling membuatmu tetap fokus?',
    options: [
      {
        id: 'q7-v',
        style: 'visual',
        label: 'Meja belajar rapi dengan catatan terstruktur, daftar target tertulis, dan minim gangguan visual di sekitar.',
      },
      {
        id: 'q7-a',
        style: 'auditori',
        label: 'Suasana tenang atau suara latar lembut, sambil membaca bagian penting dengan suara pelan agar lebih masuk.',
      },
      {
        id: 'q7-k',
        style: 'kinestetik',
        label: 'Belajar dalam sesi singkat diselingi peregangan, berganti posisi duduk, atau memakai alat tulis/kertas corat-coret.',
      },
    ],
  },
  {
    id: 8,
    context: 'Mengingat Kembali Materi',
    prompt: 'Beberapa hari setelah belajar, bagian apa yang biasanya paling mudah kamu ingat kembali?',
    options: [
      {
        id: 'q8-a',
        style: 'auditori',
        label: 'Kalimat penjelasan, cerita, atau perdebatan diskusi yang sempat kamu dengar atau ucapkan.',
      },
      {
        id: 'q8-k',
        style: 'kinestetik',
        label: 'Langkah praktik, eksperimen, atau soal menantang yang pernah kamu kerjakan langsung.',
      },
      {
        id: 'q8-v',
        style: 'visual',
        label: 'Bentuk diagram, tata letak catatan, warna sorotan, atau tampilan slide yang sempat kamu lihat.',
      },
    ],
  },
];

export const STYLE_PROFILES: Record<LearningStyle, StyleProfile> = {
  visual: {
    key: 'visual',
    name: 'Visual',
    shortTagline: 'Cenderung menyerap informasi lewat pola gambar, struktur, dan tata letak.',
    description:
      'Kamu cenderung lebih nyaman memahami materi ketika ide disusun secara terstruktur lewat diagram, peta konsep, warna pembeda, atau ringkasan visual yang rapi.',
    tips: [
      'Ubah bab yang panjang menjadi peta konsep atau tabel perbandingan satu halaman dengan 2–3 warna konsisten.',
      'Saat membaca teks padat, buat sketsa alur sebab-akibat di pinggir catatan agar hubungan antar konsep cepat terlihat.',
    ],
  },
  auditori: {
    key: 'auditori',
    name: 'Auditori',
    shortTagline: 'Cenderung menyerap informasi lewat penjelasan lisan, diskusi, dan irama kata.',
    description:
      'Kamu cenderung lebih cepat menangkap inti materi ketika mendengarkan penjelasan terstruktur, berdiskusi aktif, atau merangkum pelajaran dengan kalimatmu sendiri secara lisan.',
    tips: [
      'Gunakan teknik "ajarkan ulang": jelaskan rangkuman materi dengan suara pelan seolah sedang menerangkan ke teman.',
      'Rekam ringkasan 2–3 menit berisi definisi atau alur penting, lalu dengarkan kembali saat santai sebelum ujian.',
    ],
  },
  kinestetik: {
    key: 'kinestetik',
    name: 'Kinestetik',
    shortTagline: 'Cenderung menyerap informasi lewat praktik langsung, latihan, dan pengalaman nyata.',
    description:
      'Kamu cenderung lebih mudah menguasai konsep ketika langsung terlibat mencoba soal, membuat contoh konkret, atau belajar dalam ritme aktif yang terbagi ke beberapa sesi singkat.',
    tips: [
      'Segera lanjutkan membaca teori dengan mengerjakan 3–5 soal praktik atau studi kasus nyata agar konsepnya langsung menempel.',
      'Terapkan sesi belajar aktif 25 menit lalu jeda gerak 5 menit, dan gunakan kertas corat-coret atau kartu soal fisik saat mengulang materi.',
    ],
  },
};

export const TIE_PAIR_TIPS: Record<string, [string, string]> = {
  'auditori-visual': [
    'Buat peta konsep atau rangkuman visual singkat, lalu jelaskan alurnya dengan suara pelan seolah sedang presentasi.',
    'Saat menonton video pembelajaran, catat diagram utamanya sambil mengulang istilah penting secara lisan di akhir setiap bagian.',
  ],
  'kinestetik-visual': [
    'Gambar dulu skema langkah atau diagram masalahnya, lalu langsung uji pemahamanmu lewat latihan soal atau praktik nyata.',
    'Gunakan kartu catatan (flashcard) bergambar atau kode warna yang bisa kamu susun ulang langsung di atas meja saat mengulang materi.',
  ],
  'auditori-kinestetik': [
    'Diskusikan contoh kasus atau kerjakan latihan soal bareng teman sambil saling menjelaskan alasan di balik tiap langkah.',
    'Ulangi poin penting secara lisan sambil berjalan santai di kamar atau menulis ulang langkah kuncinya di kertas corat-coret.',
  ],
  'auditori-kinestetik-visual': [
    'Mulai dengan melihat gambaran besar lewat diagram, ucapkan inti konsepnya dengan kata sendiri, lalu tutup dengan latihan soal singkat.',
    'Sesuaikan metode belajar dengan karakter mata pelajaran: gunakan visual untuk teori terstruktur, diskusi untuk analisis, dan praktik untuk hitungan atau keterampilan.',
  ],
};
