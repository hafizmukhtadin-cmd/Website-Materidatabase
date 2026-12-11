
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  const opened = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
  menuToggle.textContent = opened ? '×' : '☰';
});

document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const sqlExamples = {
  select: {
    title: 'Menampilkan data',
    description: 'SELECT digunakan untuk mengambil atau menampilkan data dari tabel.',
    code: 'SELECT * FROM siswa;'
  },
  insert: {
    title: 'Menambahkan data',
    description: 'INSERT INTO digunakan untuk menambahkan record baru ke dalam tabel.',
    code: "INSERT INTO siswa (id_siswa, nama, kelas)\nVALUES ('004', 'Rani', 'XI RPL');"
  },
  update: {
    title: 'Memperbarui data',
    description: 'UPDATE digunakan untuk mengubah data yang sudah tersimpan. Gunakan WHERE agar hanya baris yang dituju yang berubah.',
    code: "UPDATE siswa\nSET kelas = 'XII RPL'\nWHERE id_siswa = '001';"
  },
  delete: {
    title: 'Menghapus data',
    description: 'DELETE digunakan untuk menghapus record. Periksa kondisi WHERE sebelum menjalankannya.',
    code: "DELETE FROM siswa\nWHERE id_siswa = '004';"
  }
};

const sqlTabs = document.querySelectorAll('.sql-tab');
const sqlCode = document.getElementById('sqlCode');
let currentSql = sqlExamples.select.code;

function showSql(key) {
  const item = sqlExamples[key];

  document.getElementById('sqlTitle').textContent = item.title;
  document.getElementById('sqlDescription').textContent = item.description;

  currentSql = item.code;
  sqlCode.textContent = currentSql;

  sqlTabs.forEach(tab => {
    const active = tab.dataset.tab === key;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
}

sqlTabs.forEach(tab => {
  tab.addEventListener('click', () => showSql(tab.dataset.tab));
});

const toast = document.getElementById('toast');

document.getElementById('copySql').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(currentSql);
    toast.textContent = 'Kode berhasil disalin!';
  } catch {
    toast.textContent = 'Browser tidak mengizinkan salin otomatis.';
  }

  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
});

// DATA 10 SOAL KUIS DATABASE
const questions = [
  {
    q: 'Apa fungsi utama primary key dalam sebuah tabel?',
    a: [
      'Mengurutkan data berdasarkan abjad',
      'Membedakan setiap record secara unik',
      'Menghapus data secara otomatis'
    ],
    correct: 1,
    explain: 'Primary key menjadi identitas unik untuk setiap record.'
  },
  {
    q: 'Perintah SQL apa yang digunakan untuk menampilkan data?',
    a: ['SELECT', 'UPDATE', 'DROP'],
    correct: 0,
    explain: 'SELECT digunakan untuk mengambil atau menampilkan data.'
  },
  {
    q: 'Apa tujuan utama normalisasi database?',
    a: [
      'Memperbesar ukuran tabel',
      'Mengubah data menjadi gambar',
      'Mengurangi pengulangan data'
    ],
    correct: 2,
    explain: 'Normalisasi membantu mengurangi redundansi dan menjaga konsistensi data.'
  },
  {
    q: 'Apa kepanjangan dari DBMS?',
    a: [
      'Database Management System',
      'Data Backup Management System',
      'Digital Basic Management Software'
    ],
    correct: 0,
    explain: 'DBMS adalah Database Management System, yaitu perangkat lunak pengelola database.'
  },
  {
    q: 'Apa yang dimaksud dengan field dalam database?',
    a: [
      'Kumpulan beberapa database',
      'Kolom yang menyimpan jenis informasi tertentu',
      'Program untuk menghapus tabel'
    ],
    correct: 1,
    explain: 'Field merupakan kolom dalam tabel yang menyimpan jenis informasi tertentu.'
  },
  {
    q: 'Apa fungsi foreign key?',
    a: [
      'Menghapus seluruh tabel',
      'Mengurutkan isi database',
      'Menghubungkan tabel satu dengan tabel lainnya'
    ],
    correct: 2,
    explain: 'Foreign key digunakan untuk menghubungkan tabel melalui referensi ke key pada tabel lain.'
  },
  {
    q: 'Apa perintah SQL untuk menambahkan data baru?',
    a: ['INSERT INTO', 'DELETE', 'SELECT'],
    correct: 0,
    explain: 'INSERT INTO digunakan untuk memasukkan record baru ke dalam tabel.'
  },
  {
    q: 'Apa fungsi perintah UPDATE dalam SQL?',
    a: [
      'Menampilkan seluruh tabel',
      'Memperbarui data yang sudah ada',
      'Membuat database baru'
    ],
    correct: 1,
    explain: 'UPDATE digunakan untuk mengubah data yang sudah tersimpan.'
  },
  {
    q: 'Apa yang dimaksud dengan record?',
    a: [
      'Nama database',
      'Nama aplikasi',
      'Satu baris data dalam tabel'
    ],
    correct: 2,
    explain: 'Record merupakan satu baris data yang berisi beberapa field dalam tabel.'
  },
  {
    q: 'Apa fungsi perintah DELETE dalam SQL?',
    a: [
      'Menghapus data dari tabel',
      'Menambahkan data baru',
      'Menampilkan data'
    ],
    correct: 0,
    explain: 'DELETE digunakan untuk menghapus record dari tabel.'
  }
];

// PENGATURAN KUIS
let questionIndex = 0;
let answered = false;
let score = 0;
let showResults = false;

const quizArea = document.getElementById('quizArea');
const quizFeedback = document.getElementById('quizFeedback');
const nextQuestion = document.getElementById('nextQuestion');

function renderQuestion() {
  answered = false;
  showResults = false;

  const q = questions[questionIndex];

  document.getElementById('quizCount').textContent =
    `PERTANYAAN ${questionIndex + 1} DARI ${questions.length}`;

  document.getElementById('quizProgress').style.width =
    `${((questionIndex + 1) / questions.length) * 100}%`;

  quizArea.querySelector('.question-number').textContent =
    `QUESTION ${String(questionIndex + 1).padStart(2, '0')}`;

  quizArea.querySelector('h3').textContent = q.q;

  const answers = quizArea.querySelector('.answers');
  answers.style.display = 'flex';
  answers.innerHTML = '';

  q.a.forEach((answer, index) => {
    const button = document.createElement('button');

    button.className = 'answer';
    button.textContent = answer;
    button.dataset.answer = index;

    button.addEventListener('click', () => chooseAnswer(index));

    answers.appendChild(button);
  });

  quizFeedback.textContent = '';
  nextQuestion.disabled = true;

  nextQuestion.textContent =
    questionIndex === questions.length - 1
      ? 'Lihat hasil →'
      : 'Soal berikutnya →';
}

// MEMILIH JAWABAN
function chooseAnswer(index) {
  if (answered) return;

  answered = true;

  const q = questions[questionIndex];
  const buttons = quizArea.querySelectorAll('.answer');

  buttons.forEach((button, i) => {
    button.disabled = true;

    if (i === q.correct) {
      button.classList.add('correct');
    } else if (i === index) {
      button.classList.add('wrong');
    }
  });

  if (index === q.correct) {
    score++;
    quizFeedback.textContent = 'Benar! ' + q.explain;
  } else {
    quizFeedback.textContent = 'Belum tepat. ' + q.explain;
  }

  nextQuestion.disabled = false;
}

// MENAMPILKAN HASIL DAN PINDAH SOAL
nextQuestion.addEventListener('click', () => {

  if (showResults) {
    questionIndex = 0;
    score = 0;
    renderQuestion();
    return;
  }

  if (questionIndex === questions.length - 1) {
    showResults = true;

    document.getElementById('quizCount').textContent = 'KUIS SELESAI';

    quizArea.querySelector('.question-number').textContent = 'HASIL KUIS';

    quizArea.querySelector('h3').textContent =
      `Nilai kamu: ${score * 10} / 100`;

    quizArea.querySelector('.answers').style.display = 'none';

    quizFeedback.textContent =
      `Kamu menjawab ${score} dari ${questions.length} soal dengan benar.`;

    nextQuestion.textContent = 'Ulangi kuis ↻';
    nextQuestion.disabled = false;

    return;
  }

  questionIndex++;
  renderQuestion();
});

// MENAMPILKAN SOAL PERTAMA
renderQuestion();
