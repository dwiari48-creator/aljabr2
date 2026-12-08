// Bank Soal 3 Zona Pembelajaran & Data Spesies Ikan / Toko / Zona
// Sumber pedagogis: Math and the Mind's Eye (Unit XI) & mathcyber1997.com

const GameData = (() => {
  const ZONES = [
    {
      id: 'zone1',
      name: 'Dermaga Pola Tiles',
      shortName: 'Pola Tiles',
      subtitle: 'Mengekspresikan Bentuk Aljabar dari Pola Ubin & Cerita',
      description: 'Pelajari pola susunan ubin hitam-merah, batang n-frame, dan soal cerita sederhana di perairan dangkal yang cerah.',
      unlockCost: 0,
      recommended: 'Pemula (Kelas VII)',
      bgTop: '#38bdf8',
      bgBottom: '#0284c7',
      waterTint: 'rgba(14, 165, 233, 0.25)',
      badgeColor: 'bg-sky-500'
    },
    {
      id: 'zone2',
      name: 'Lautan Operasi Aljabar',
      shortName: 'Operasi Aljabar',
      subtitle: 'Penjumlahan, Pengurangan, Perkalian & Pembagian',
      description: 'Taklukkan Zero-Pair dan susun Edge Pieces (Model Luas) di perairan terumbu karang yang penuh tantangan.',
      unlockCost: 40,
      recommended: 'Menengah (Kelas VII–VIII)',
      bgTop: '#0284c7',
      bgBottom: '#1e3a8a',
      waterTint: 'rgba(30, 58, 138, 0.35)',
      badgeColor: 'bg-indigo-600'
    },
    {
      id: 'zone3',
      name: 'Palung Pecahan Aljabar',
      shortName: 'Pecahan Aljabar',
      subtitle: 'Penyederhanaan & Operasi Pecahan Bentuk Aljabar',
      description: 'Selami laut dalam bercahaya! Tangkap ikan purba dan peti harta dengan menyederhanakan dan mengoperasikan pecahan aljabar.',
      unlockCost: 80,
      recommended: 'Mahir (Kelas VIII–IX)',
      bgTop: '#0f172a',
      bgBottom: '#042f2e',
      waterTint: 'rgba(15, 118, 110, 0.3)',
      badgeColor: 'bg-teal-600'
    }
  ];

  const SHOP_ITEMS = [
    {
      id: 'fast_rod',
      name: 'Joran Cepat Karbon',
      price: 35,
      icon: 'Zap',
      description: 'Kail turun dan menarik ikan 50% lebih cepat, serta menahan tarikan senar lebih stabil (+15 detik waktu tarikan).'
    },
    {
      id: 'golden_bait',
      name: 'Umpan Emas Murni',
      price: 50,
      icon: 'Sparkles',
      description: 'Menarik ikan lebih aktif dan menggandakan perolehan Koin & XP (2×) pada setiap tangkapan berhasil!'
    },
    {
      id: 'math_radar',
      name: 'Radar Soal Pintar',
      price: 45,
      icon: 'Radar',
      description: 'Menampilkan label topik & tingkat kesulitan pada ikan yang berenang, serta memberi 1 Perisai Bantuan (Hint pertama tanpa kenaikan ketegangan senar).'
    }
  ];

  // Katalog Ikan & Peti Harta untuk Ensiklopedia
  const FISH_SPECIES = [
    // Zona 1
    { id: 'nemo', zone: 'zone1', name: 'Ikan Badut Konstanta', rarity: 'Umum', type: 'fish', color: '#f97316', accent: '#ffffff', coins: 15, xp: 20, fact: 'Suka berenang di antara anemon sambil menghitung ubin +1 dan -1 yang saling meniadakan.' },
    { id: 'butterfly', zone: 'zone1', name: 'Kepe-Kepe Barisan', rarity: 'Umum', type: 'fish', color: '#eab308', accent: '#1e293b', coins: 18, xp: 25, fact: 'Pola garis di tubuhnya selalu bertambah tetap setiap melangkah dari n = 1 ke n = 2.' },
    { id: 'tang', zone: 'zone1', name: 'Botana Biru Variabel', rarity: 'Langka', type: 'fish', color: '#2563eb', accent: '#facc15', coins: 24, xp: 35, fact: 'Memiliki batang n-frame di punggungnya yang panjangnya berubah sesuai nilai n.' },
    { id: 'chest1', zone: 'zone1', name: 'Peti Dermaga Pola', rarity: 'Harta', type: 'chest', color: '#d97706', accent: '#fef08a', coins: 35, xp: 45, fact: 'Peti berisi catatan kuno pola ubin kuadrat dari Unit XI Math and the Mind\'s Eye.' },

    // Zona 2
    { id: 'parrot', zone: 'zone2', name: 'Kakaktua Zero-Pair', rarity: 'Umum', type: 'fish', color: '#10b981', accent: '#ec4899', coins: 22, xp: 30, fact: 'Bisa memakan keping +1 dan -1 bersamaan sehingga sisanya bernilai tepat nol!' },
    { id: 'jelly', zone: 'zone2', name: 'Ubur-Ubur Model Luas', rarity: 'Langka', type: 'jelly', color: '#a855f7', accent: '#f0abfc', coins: 28, xp: 40, fact: 'Tentakelnya membentuk bingkai Edge Pieces yang membantu menghitung perkalian dua suku.' },
    { id: 'tuna', zone: 'zone2', name: 'Tuna Pembagi Sisi', rarity: 'Langka', type: 'fish', color: '#0ea5e9', accent: '#e0f2fe', coins: 30, xp: 45, fact: 'Berenang sangat cepat untuk membagi kumpulan ubin luas secara merata.' },
    { id: 'chest2', zone: 'zone2', name: 'Peti Karang Aljabar', rarity: 'Harta', type: 'chest', color: '#b45309', accent: '#fde047', coins: 45, xp: 60, fact: 'Menyimpan rahasia luas persegi dan keliling bangun datar aljabar.' },

    // Zona 3
    { id: 'lantern', zone: 'zone3', name: 'Ikan Lentera Faktor', rarity: 'Langka', type: 'angler', color: '#14b8a6', accent: '#fde047', coins: 35, xp: 55, fact: 'Lenteranya menerangi faktor yang sama di pembilang dan penyebut agar mudah dicoret.' },
    { id: 'coelacanth', zone: 'zone3', name: 'Purba Penyebut Sekutu', rarity: 'Epik', type: 'fish', color: '#6366f1', accent: '#a5b4fc', coins: 42, xp: 65, fact: 'Fosil hidup dari Palung Pecahan yang ahli menyamakan penyebut berbeda.' },
    { id: 'jelly_deep', zone: 'zone3', name: 'Ubur-Ubur Potongan Ubin', rarity: 'Epik', type: 'jelly', color: '#ec4899', accent: '#fbcfe8', coins: 45, xp: 70, fact: 'Tubuhnya terbagi menjadi potongan pecahan strip 1/2, 1/3, dan 1/x.' },
    { id: 'chest3', zone: 'zone3', name: 'Peti Emas Palung Dalam', rarity: 'Legendaris', type: 'chest', color: '#f59e0b', accent: '#fef9c3', coins: 60, xp: 90, fact: 'Harta karun terdalam bagi penakluk perkalian dan pembagian pecahan aljabar!' }
  ];

  // Bank Soal Lengkap per Zona
  const QUESTIONS = {
    zone1: [
      {
        id: 'z1_q1',
        topic: 'Pola Barisan',
        difficulty: 'Mudah',
        badgeLabel: '2n + 1?',
        title: 'Pola Barisan Ubin ke-n',
        prompt: 'Perhatikan susunan ubin hitam (+1) dan merah (-1) dari n = -2 hingga n = 2. Tuliskan rumus bentuk aljabar v(n) untuk susunan ke-n!',
        visualType: 'sequence',
        sequenceData: {
          mode: 'arrangements',
          steps: [
            { n: -2, value: -3, rows: [[-1], [-1, -1]] },
            { n: -1, value: -1, rows: [[-1]] },
            { n: 0, value: 1, rows: [[1]] },
            { n: 1, value: 3, rows: [[1], [1, 1]] },
            { n: 2, value: 5, rows: [[1, 1], [1, 1, 1]] }
          ]
        },
        acceptedAnswers: ['2n+1', '1+2n', 'n+(n+1)', 'n+n+1'],
        displayAnswer: '2n + 1',
        choices: ['2n + 1', '3n - 1', 'n + 2', '2n - 1'],
        requireSimplified: false,
        hintTitle: 'Bantuan Visual Pola Barisan',
        hintSteps: [
          'Saat n = 0, terdapat 1 ubin hitam (+1). Ini adalah nilai tetap (konstanta = +1).',
          'Setiap n bertambah 1 (misal dari n=0 ke n=1, lalu ke n=2), nilainya selalu bertambah 2 ubin hitam (+2).',
          'Jadi untuk susunan ke-n terdapat 2 batang n dan 1 satuan hitam: v(n) = 2n + 1 (atau n + (n + 1)).'
        ],
        hintTiles: { varName: 'n', x: 2, c: 1 }
      },
      {
        id: 'z1_q2',
        topic: 'Pola Barisan',
        difficulty: 'Mudah',
        badgeLabel: 'Pola -10..-1..5',
        title: 'Pola Kenaikan Tiga',
        prompt: 'Amati barisan ubin berikut untuk n = -2 sampai n = 2. Tentukan bentuk aljabar v(n) yang menyatakan nilai susunan ke-n!',
        visualType: 'sequence',
        sequenceData: {
          mode: 'arrangements',
          steps: [
            { n: -2, value: -7, rows: [[-1, -1], [-1, -1], [-1, -1, -1]] },
            { n: -1, value: -4, rows: [[-1], [-1], [-1, -1]] },
            { n: 0, value: -1, rows: [[-1]] },
            { n: 1, value: 2, rows: [[1, 1]] },
            { n: 2, value: 5, rows: [[1, 1], [1, 1, 1]] }
          ]
        },
        acceptedAnswers: ['3n-1', '-1+3n'],
        displayAnswer: '3n - 1',
        choices: ['3n - 1', '3n + 1', '2n - 1', '4n - 1'],
        requireSimplified: false,
        hintTitle: 'Bantuan Visual Pola Barisan',
        hintSteps: [
          'Lihat posisi n = 0: ada 1 ubin merah, artinya konstanta = -1.',
          'Dari n = 0 (-1) ke n = 1 (2) ke n = 2 (5), nilainya naik 3 setiap langkah (+3n).',
          'Maka rumusnya adalah 3n - 1.'
        ],
        hintTiles: { varName: 'n', x: 3, c: -1 }
      },
      {
        id: 'z1_q3',
        topic: 'n-frame Negatif',
        difficulty: 'Sedang',
        badgeLabel: '4 & -n',
        title: 'Susunan dengan Batang -n',
        prompt: 'Susunan ke-n di bawah terdiri atas 4 ubin satuan hitam (+1) dan 1 batang arsir merah (-n). Tuliskan bentuk aljabarnya!',
        visualType: 'sequence',
        sequenceData: {
          mode: 'nth',
          varName: 'n',
          x: -1,
          c: 4,
          caption: 'Ingat: Batang merah berarsir menyatakan lawan dari n, yaitu -n.'
        },
        acceptedAnswers: ['4-n', '-n+4', '4+(-n)'],
        displayAnswer: '4 - n',
        choices: ['4 - n', '4 + n', 'n - 4', '-4n'],
        requireSimplified: false,
        hintTitle: 'Bantuan Algebra Pieces',
        hintSteps: [
          'Hitung ubin satuan hitam: ada 4 keping (+4).',
          'Terdapat 1 batang variabel merah/arsir bernilai -n.',
          'Gabungkan keduanya: 4 + (-n) = 4 - n.'
        ],
        hintTiles: { varName: 'n', x: -1, c: 4 }
      },
      {
        id: 'z1_q4',
        topic: 'n-frame Linear',
        difficulty: 'Mudah',
        badgeLabel: '6 batang n',
        title: 'Susunan Enam Batang n',
        prompt: 'Perhatikan susunan Algebra Pieces ke-n di bawah ini. Bentuk aljabar manakah yang tepat mewakilinya?',
        visualType: 'sequence',
        sequenceData: {
          mode: 'nth',
          varName: 'n',
          x: 6,
          c: -2,
          caption: 'Terdapat batang polos +n dan ubin satuan merah -1.'
        },
        acceptedAnswers: ['6n-2', '-2+6n'],
        displayAnswer: '6n - 2',
        choices: ['6n - 2', '6n + 2', '2n - 6', '6 - 2n'],
        requireSimplified: false,
        hintTitle: 'Bantuan Menghitung Keping',
        hintSteps: [
          'Hitung jumlah batang +n polos: ada 6 batang (+6n).',
          'Hitung jumlah ubin merah: ada 2 ubin (-2).',
          'Jadi bentuk aljabarnya adalah 6n - 2.'
        ],
        hintTiles: { varName: 'n', x: 6, c: -2 }
      },
      {
        id: 'z1_q5',
        topic: 'Pola Kuadrat',
        difficulty: 'Sulit',
        badgeLabel: 'n² - 2n - 3',
        title: 'Susunan Kuadrat ke-n',
        prompt: 'Susunan ke-n ini memiliki ubin kuadrat (+n²), batang merah (-n), dan satuan merah (-1). Tuliskan ekspresi aljabarnya!',
        visualType: 'sequence',
        sequenceData: {
          mode: 'nth',
          varName: 'n',
          x2: 1,
          x: -2,
          c: -3,
          caption: 'Diambil dari Unit XI Activity 1: dapat ditulis bentuk penjumlahan maupun pemfaktoran.'
        },
        acceptedAnswers: ['n^2-2n-3', '(n+1)(n-3)', '(n-3)(n+1)'],
        displayAnswer: 'n² - 2n - 3',
        choices: ['n² - 2n - 3', 'n² + 2n - 3', 'n² - 2n + 3', '2n² - 3'],
        requireSimplified: false,
        hintTitle: 'Bantuan Susunan Kuadrat',
        hintSteps: [
          'Ada 1 ubin besar hitam: +n².',
          'Ada 2 batang merah arsir: -2n.',
          'Ada 3 ubin satuan merah: -3.',
          'Jika digabung menjadi n² - 2n - 3 (yang juga senilai dengan (n + 1)(n - 3)).'
        ],
        hintTiles: { varName: 'n', x2: 1, x: -2, c: -3 }
      },
      {
        id: 'z1_q6',
        topic: 'Kontinuum x',
        difficulty: 'Sedang',
        badgeLabel: '-3x + 5',
        title: 'Susunan ke-x dengan -x-frame',
        prompt: 'Sebuah garis memiliki susunan ke-x berupa 3 batang merah (-x) dan 5 ubin hitam (+1). Tuliskan rumus aljabarnya!',
        visualType: 'sequence',
        sequenceData: {
          mode: 'nth',
          varName: 'x',
          x: -3,
          c: 5,
          caption: 'Dari Unit XI Activity 4: setiap batang merah bernilai -x.'
        },
        acceptedAnswers: ['-3x+5', '5-3x'],
        displayAnswer: '-3x + 5',
        choices: ['-3x + 5', '3x + 5', '3x - 5', '-5x + 3'],
        requireSimplified: false,
        hintTitle: 'Bantuan Batang -x',
        hintSteps: [
          'Hitung batang merah (-x): ada 3 batang, nilainya -3x.',
          'Hitung ubin satuan hitam (+1): ada 5 buah, nilainya +5.',
          'Maka ekspresinya adalah -3x + 5 (atau 5 - 3x).'
        ],
        hintTiles: { varName: 'x', x: -3, c: 5 }
      },
      {
        id: 'z1_q7',
        topic: 'Soal Cerita',
        difficulty: 'Sedang',
        badgeLabel: 'Pensil & Buku',
        title: 'Belanja Alat Tulis Sekolah',
        prompt: 'Seorang siswa membeli 3 batang pensil (harga = x) dan 5 buah buku (harga = y). Keesokan harinya, ia membeli buku sebanyak dua kalinya dari banyak buku hari sebelumnya. Tuliskan bentuk aljabar total pengeluarannya!',
        visualType: 'sequence',
        sequenceData: {
          mode: 'nth',
          varName: 'x',
          x: 3,
          y: 15,
          caption: 'Batang gelap = harga pensil (x), batang hijau toska = harga buku (y).'
        },
        acceptedAnswers: ['3x+15y', '15y+3x'],
        displayAnswer: '3x + 15y',
        choices: ['3x + 15y', '15x + 3y', '3x + 10y', '3x + 7y'],
        requireSimplified: true,
        hintTitle: 'Bantuan Soal Cerita',
        hintSteps: [
          'Hari pertama: 3 pensil + 5 buku = 3x + 5y.',
          'Hari kedua: membeli 2 × 5 = 10 buku = 10y.',
          'Total pengeluaran = 3x + 5y + 10y = 3x + 15y.'
        ],
        hintTiles: { varName: 'x', x: 3, y: 15 }
      },
      {
        id: 'z1_q8',
        topic: 'Soal Cerita',
        difficulty: 'Sulit',
        badgeLabel: 'Kartu Sahabat',
        title: 'Koleksi Kartu Mono, Fifi & Rizal',
        prompt: 'Mono memiliki n lembar kartu. Kartu Mono 15 lembar lebih banyak daripada kartu Fifi, sedangkan kartu Rizal 3 kali lebih banyak daripada kartu Mono. Nyatakan total kartu mereka bertiga dalam n!',
        visualType: 'sequence',
        sequenceData: {
          mode: 'nth',
          varName: 'n',
          x: 5,
          c: -15,
          caption: 'Petunjuk: Fifi = n - 15, Mono = n, Rizal = 3n.'
        },
        acceptedAnswers: ['5n-15', '-15+5n'],
        displayAnswer: '5n - 15',
        choices: ['5n - 15', '5n + 15', '3n + 15', '5n'],
        requireSimplified: true,
        hintTitle: 'Bantuan Soal Cerita Kartu',
        hintSteps: [
          'Kartu Mono = n.',
          'Karena Mono 15 lebih banyak dari Fifi, maka Kartu Fifi = n - 15.',
          'Kartu Rizal = 3 × n = 3n.',
          'Total = n + (n - 15) + 3n = 5n - 15.'
        ],
        hintTiles: { varName: 'n', x: 5, c: -15 }
      }
    ],

    zone2: [
      {
        id: 'z2_q1',
        sublevel: 'A (Penjumlahan)',
        topic: 'Zero-Pair',
        difficulty: 'Mudah',
        badgeLabel: '(3x-2)+(-x+5)',
        title: 'Gabungkan Keping & Hapus Zero-Pair',
        prompt: 'Sederhanakan penjumlahan bentuk aljabar berikut: (3x - 2) + (-x + 5)',
        rawExpression: '(3x-2)+(-x+5)',
        visualType: 'zeropair',
        zeroPairData: {
          groupA: { x2: 0, x: 3, c: -2 },
          groupB: { x2: 0, x: -1, c: 5 },
          operation: '+',
          varName: 'x'
        },
        acceptedAnswers: ['2x+3', '3+2x'],
        displayAnswer: '2x + 3',
        choices: ['2x + 3', '4x + 3', '2x - 3', '4x - 7'],
        requireSimplified: true,
        forbidParensInAnswer: true,
        hintTitle: 'Langkah Zero-Pair',
        hintSteps: [
          'Pasangkan 1 batang +x dengan 1 batang -x hingga saling meniadakan (0). Tersisa 2 batang +x.',
          'Pasangkan 2 ubin merah (-1) dengan 2 ubin hitam (+1) menjadi 0. Tersisa 3 ubin hitam (+3).',
          'Jadi hasilnya adalah 2x + 3.'
        ],
        hintTiles: { varName: 'x', x: 2, c: 3 }
      },
      {
        id: 'z2_q2',
        sublevel: 'A (Pengurangan)',
        topic: 'Zero-Pair Kuadrat',
        difficulty: 'Sulit',
        badgeLabel: '(2x²+3x)-(x²-x+4)',
        title: 'Pengurangan Bentuk Kuadrat',
        prompt: 'Tentukan hasil paling sederhana dari: (2x² + 3x) - (x² - x + 4)',
        rawExpression: '(2x^2+3x)-(x^2-x+4)',
        visualType: 'zeropair',
        zeroPairData: {
          groupA: { x2: 2, x: 3, c: 0 },
          groupB: { x2: 1, x: -1, c: 4 },
          operation: '-',
          varName: 'x'
        },
        acceptedAnswers: ['x^2+4x-4', '1x^2+4x-4'],
        displayAnswer: 'x² + 4x - 4',
        choices: ['x² + 4x - 4', 'x² + 2x + 4', 'x² + 2x - 4', '3x² + 2x - 4'],
        requireSimplified: true,
        forbidParensInAnswer: true,
        hintTitle: 'Aturan Membalik Tanda Pengurangan',
        hintSteps: [
          'Mengurangi (x² - x + 4) sama artinya dengan menambah lawannya: -x² + x - 4.',
          'Kuadrat: 2x² + (-x²) menyisakan 1 ubin +x².',
          'Batang x: 3x + (+x) = +4x. Satuan: tersisa -4.',
          'Hasil akhir: x² + 4x - 4.'
        ],
        hintTiles: { varName: 'x', x2: 1, x: 4, c: -4 }
      },
      {
        id: 'z2_q3',
        sublevel: 'A (Keliling)',
        topic: 'Soal Cerita Keliling',
        difficulty: 'Sedang',
        badgeLabel: 'Keliling Δ',
        title: 'Keliling Segitiga Aljabar',
        prompt: 'Sebuah segitiga memiliki panjang sisi (2x + 1) m, (3x - 5) m, dan (x + 3) m. Tentukan keliling segitiga tersebut dalam bentuk paling sederhana!',
        rawExpression: '(2x+1)+(3x-5)+(x+3)',
        visualType: 'zeropair',
        zeroPairData: {
          groupA: { x: 2, c: 1 },
          groupB: { x: 4, c: -2 }, // (3x-5)+(x+3) = 4x-2
          operation: '+',
          varName: 'x'
        },
        acceptedAnswers: ['6x-1', '-1+6x'],
        displayAnswer: '6x - 1',
        choices: ['6x - 1', '6x + 1', '6x - 4', '6x + 2'],
        requireSimplified: true,
        forbidParensInAnswer: true,
        hintTitle: 'Menjumlahkan Suku Sejenis',
        hintSteps: [
          'Keliling = (2x + 1) + (3x - 5) + (x + 3).',
          'Kumpulkan batang x: 2x + 3x + x = 6x.',
          'Gabungkan ubin satuan: (+1) + (-5) + (+3) = -1.',
          'Keliling = (6x - 1) m.'
        ],
        hintTiles: { varName: 'x', x: 6, c: -1 }
      },
      {
        id: 'z2_q4',
        sublevel: 'B (Perkalian)',
        topic: 'Edge Pieces',
        difficulty: 'Mudah',
        badgeLabel: '3(2x - 1)',
        title: 'Perkalian dengan Edge Pieces',
        prompt: 'Gunakan model luas Edge Pieces di bawah untuk menentukan hasil perkalian: 3(2x - 1)',
        rawExpression: '3(2x-1)',
        visualType: 'area',
        areaData: {
          topTerms: [
            { type: 'var', sign: 1, count: 2, varName: 'x' },
            { type: 'unit', sign: -1, count: 1 }
          ],
          leftTerms: [{ type: 'unit', sign: 1, count: 3 }]
        },
        acceptedAnswers: ['6x-3', '-3+6x'],
        displayAnswer: '6x - 3',
        choices: ['6x - 3', '6x - 1', '5x - 3', '6x + 3'],
        requireSimplified: true,
        forbidParensInAnswer: true,
        hintTitle: 'Membaca Isi Model Luas',
        hintSteps: [
          'Tepi kiri bernilai 3 baris (+1, +1, +1) dan tepi atas (2x - 1).',
          'Di dalam area terbentuk 3 × 2 = 6 batang +x berwarna hitam.',
          'Dan 3 × (-1) = 3 ubin satuan merah (-3). Jadi hasilnya 6x - 3.'
        ]
      },
      {
        id: 'z2_q5',
        sublevel: 'B (Perkalian)',
        topic: 'Perkalian Binomial',
        difficulty: 'Sedang',
        badgeLabel: '(x+2)(x-3)',
        title: 'Model Luas Dua Suku',
        prompt: 'Perhatikan model luas Edge Pieces dengan tepi (x + 2) dan (x - 3). Tuliskan hasil perluasan luasnya dalam bentuk paling sederhana!',
        rawExpression: '(x+2)(x-3)',
        visualType: 'area',
        areaData: {
          topTerms: [
            { type: 'var', sign: 1, count: 1, varName: 'x' },
            { type: 'unit', sign: 1, count: 2 }
          ],
          leftTerms: [
            { type: 'var', sign: 1, count: 1, varName: 'x' },
            { type: 'unit', sign: -1, count: 3 }
          ]
        },
        acceptedAnswers: ['x^2-x-6', 'x^2-1x-6'],
        displayAnswer: 'x² - x - 6',
        choices: ['x² - x - 6', 'x² + x - 6', 'x² - 5x - 6', 'x² - 6'],
        requireSimplified: true,
        forbidParensInAnswer: true,
        hintTitle: 'Menghitung Isi Area Model',
        hintSteps: [
          'Pojok kiri atas: x · x = +x² (1 ubin kuadrat hitam).',
          'Batang x: terdapat +2x (hitam) dan -3x (merah). Setelah hapus 2 zero-pair, tersisa -x.',
          'Satuan: 2 × (-3) = -6 (6 ubin merah). Hasil = x² - x - 6.'
        ],
        hintTiles: { varName: 'x', x2: 1, x: -1, c: -6 }
      },
      {
        id: 'z2_q6',
        sublevel: 'B (Luas Persegi)',
        topic: 'Soal Cerita Luas',
        difficulty: 'Sulit',
        badgeLabel: '(2x-1)(x+3)',
        title: 'Luas Kebun Persegi Panjang',
        prompt: 'Sebuah persegi panjang mempunyai panjang (2x - 1) m dan lebar (x + 3) m. Tentukan luas persegi panjang tersebut dalam bentuk paling sederhana!',
        rawExpression: '(2x-1)(x+3)',
        visualType: 'area',
        areaData: {
          topTerms: [
            { type: 'var', sign: 1, count: 2, varName: 'x' },
            { type: 'unit', sign: -1, count: 1 }
          ],
          leftTerms: [
            { type: 'var', sign: 1, count: 1, varName: 'x' },
            { type: 'unit', sign: 1, count: 3 }
          ]
        },
        acceptedAnswers: ['2x^2+5x-3'],
        displayAnswer: '2x² + 5x - 3',
        choices: ['2x² + 5x - 3', '2x² - 5x - 3', '2x² + 5x + 3', '2x² - 3'],
        requireSimplified: true,
        forbidParensInAnswer: true,
        hintTitle: 'Hitung dari Model Luas',
        hintSteps: [
          'Ubin kuadrat: 2x · x = 2x².',
          'Batang x: ada +6x (hitam) dan -1x (merah). Zero-pair menyisakan +5x.',
          'Ubin satuan: (-1) · 3 = -3. Jadi luas = 2x² + 5x - 3.'
        ],
        hintTiles: { varName: 'x', x2: 2, x: 5, c: -3 }
      },
      {
        id: 'z2_q7',
        sublevel: 'C (Pembagian)',
        topic: 'Pembagian Edge Piece',
        difficulty: 'Sedang',
        badgeLabel: 'Cari Sisi Atas',
        title: 'Mencari Sisi yang Hilang',
        prompt: 'Diketahui luas total persegi panjang adalah (x² - 2x - 3) dan panjang sisi tepi kirinya adalah (x - 3). Berapakah panjang sisi tepi atasnya?',
        rawExpression: '(x^2-2x-3)/(x-3)',
        visualType: 'area',
        areaData: {
          hideTop: true,
          topLabel: '? (Sisi Atas)',
          topTerms: [
            { type: 'var', sign: 1, count: 1, varName: 'x' },
            { type: 'unit', sign: 1, count: 1 }
          ],
          leftTerms: [
            { type: 'var', sign: 1, count: 1, varName: 'x' },
            { type: 'unit', sign: -1, count: 3 }
          ]
        },
        acceptedAnswers: ['x+1', '1+x'],
        displayAnswer: 'x + 1',
        choices: ['x + 1', 'x - 1', 'x + 3', 'x - 2'],
        requireSimplified: true,
        hintTitle: 'Membaca Sisi dari Luas',
        hintSteps: [
          'Perhatikan kolom pertama di dalam persegi panjang: ada ubin +x² di atas dan 3 batang -x di bawah, yang pas dengan sisi kiri (x - 3). Jadi kolom 1 = +x.',
          'Kolom kedua berisi 1 batang +x dan 3 satuan -1 (-3). Karena sisi kiri (x - 3), maka tepi atas kolom 2 pasti +1.',
          'Jadi sisi tepi atas adalah x + 1.'
        ]
      },
      {
        id: 'z2_q8',
        sublevel: 'C (Pembagian)',
        topic: 'Pembagian Aljabar',
        difficulty: 'Sulit',
        badgeLabel: '(6x²-9x) ÷ 3x',
        title: 'Membagi Rata Kumpulan Ubin',
        prompt: 'Bagilah kumpulan ubin (6x² - 9x) secara merata oleh 3x. Tuliskan hasil pembagiannya: (6x² - 9x) / (3x)',
        rawExpression: '(6x^2-9x)/(3x)',
        visualType: 'area',
        areaData: {
          hideTop: true,
          topLabel: '? (Hasil Bagi)',
          topTerms: [
            { type: 'var', sign: 1, count: 2, varName: 'x' },
            { type: 'unit', sign: -1, count: 3 }
          ],
          leftTerms: [{ type: 'var', sign: 1, count: 3, varName: 'x' }]
        },
        acceptedAnswers: ['2x-3', '-3+2x'],
        displayAnswer: '2x - 3',
        choices: ['2x - 3', '2x + 3', '3x - 2', '6x - 3'],
        requireSimplified: true,
        hintTitle: 'Bagi Setiap Suku dengan 3x',
        hintSteps: [
          'Sisi kiri terdiri atas 3 batang +x (total 3x).',
          'Setiap baris +x menampung 2 ubin +x² (lebar = +2x) dan 3 batang -x (lebar = -3).',
          'Secara aljabar: (6x² ÷ 3x) - (9x ÷ 3x) = 2x - 3.'
        ]
      }
    ],

    zone3: [
      {
        id: 'z3_q1',
        topic: 'Penyederhanaan',
        difficulty: 'Mudah',
        badgeLabel: '(6x²+9x)/3x',
        title: 'Sederhanakan Pecahan Faktor',
        prompt: 'Sederhanakan pecahan bentuk aljabar berikut dengan memfaktorkan pembilangnya: (6x² + 9x) / (3x)',
        rawExpression: '(6x^2+9x)/(3x)',
        visualType: 'fraction',
        fractionData: {
          op: '=',
          blocks: [
            { num: '6x² + 9x', den: '3x', parts: 3, filled: 3 },
            { num: '3x (2x + 3)', den: '3x', parts: 3, filled: 2 }
          ]
        },
        acceptedAnswers: ['2x+3', '3+2x'],
        displayAnswer: '2x + 3',
        choices: ['2x + 3', '2x² + 3', '3x + 2', '2x + 9'],
        requireSimplified: true,
        hintTitle: 'Coret Faktor yang Sama',
        hintSteps: [
          'Faktorkan pembilang: 6x² + 9x = 3x(2x + 3).',
          'Coret faktor 3x pada pembilang dan penyebut (untuk x ≠ 0).',
          'Tersisa 2x + 3.'
        ]
      },
      {
        id: 'z3_q2',
        topic: 'Penyederhanaan',
        difficulty: 'Sedang',
        badgeLabel: '(x²-4)/(x+2)',
        title: 'Faktorisasi Selisih Kuadrat',
        prompt: 'Sederhanakan bentuk pecahan aljabar berikut: (x² - 4) / (x + 2)',
        rawExpression: '(x^2-4)/(x+2)',
        visualType: 'fraction',
        fractionData: {
          op: '=',
          blocks: [
            { num: 'x² - 4', den: 'x + 2' },
            { num: '(x + 2)(x - 2)', den: 'x + 2' }
          ]
        },
        acceptedAnswers: ['x-2', '-2+x'],
        displayAnswer: 'x - 2',
        choices: ['x - 2', 'x + 2', 'x - 4', '2 - x'],
        requireSimplified: true,
        hintTitle: 'Bantuan Selisih Dua Kuadrat',
        hintSteps: [
          'Ingat pola Model Luas selisih kuadrat: x² - 4 = (x + 2)(x - 2).',
          'Substitusikan ke pembilang: [(x + 2)(x - 2)] / (x + 2).',
          'Coret faktor (x + 2) yang sama, sehingga hasilnya x - 2.'
        ]
      },
      {
        id: 'z3_q3',
        topic: 'Penjumlahan Pecahan',
        difficulty: 'Sedang',
        badgeLabel: '2/x + 3/(2x)',
        title: 'Penjumlahan Penyebut Berbeda',
        prompt: 'Hitung dan sederhanakan penjumlahan pecahan aljabar: 2/x + 3/(2x)',
        rawExpression: '2/x+3/(2x)',
        visualType: 'fraction',
        fractionData: {
          op: '+',
          blocks: [
            { num: '2', den: 'x', parts: 4, filled: 4 },
            { num: '3', den: '2x', parts: 4, filled: 3 }
          ]
        },
        acceptedAnswers: ['7/(2x)', '3.5/x'],
        displayAnswer: '7 / (2x)',
        choices: ['7/(2x)', '5/(3x)', '5/(2x)', '7/x'],
        requireSimplified: true,
        hintTitle: 'Samakan Penyebut Menjadi 2x',
        hintSteps: [
          'KPK penyebut x dan 2x adalah 2x.',
          'Ubah 2/x menjadi (2 × 2) / (x × 2) = 4 / (2x) (potongan ubin dibagi 2x).',
          'Jumlahkan pembilang: 4/(2x) + 3/(2x) = 7/(2x).'
        ]
      },
      {
        id: 'z3_q4',
        topic: 'Pengurangan Pecahan',
        difficulty: 'Sulit',
        badgeLabel: '(x+1)/2 - (x-2)/3',
        title: 'Pengurangan Pecahan Aljabar',
        prompt: 'Sederhanakan operasi pengurangan pecahan berikut: (x + 1)/2 - (x - 2)/3',
        rawExpression: '(x+1)/2-(x-2)/3',
        visualType: 'fraction',
        fractionData: {
          op: '-',
          blocks: [
            { num: 'x + 1', den: '2', parts: 6, filled: 3 },
            { num: 'x - 2', den: '3', parts: 6, filled: 2 }
          ]
        },
        acceptedAnswers: ['(x+7)/6', '(7+x)/6', 'x/6+7/6'],
        displayAnswer: '(x + 7) / 6',
        choices: ['(x + 7)/6', '(x - 1)/6', '(5x - 1)/6', '(x - 7)/6'],
        requireSimplified: true,
        hintTitle: 'Samakan Penyebut ke 6',
        hintSteps: [
          'KPK dari 2 dan 3 adalah 6.',
          'Pecahan pertama × 3/3 → (3x + 3) / 6.',
          'Pecahan kedua × 2/2 → (2x - 4) / 6.',
          'Kurangkan dengan hati-hati: [(3x + 3) - (2x - 4)] / 6 = (3x - 2x + 3 + 4) / 6 = (x + 7) / 6.'
        ]
      },
      {
        id: 'z3_q5',
        topic: 'Perkalian Pecahan',
        difficulty: 'Sedang',
        badgeLabel: '(2x/3) × (9/4x²)',
        title: 'Perkalian & Pencoretan Faktor',
        prompt: 'Tentukan hasil paling sederhana dari perkalian pecahan aljabar: (2x / 3) × (9 / (4x²))',
        rawExpression: '(2x/3)*(9/(4x^2))',
        visualType: 'fraction',
        fractionData: {
          op: '×',
          blocks: [
            { num: '2x', den: '3', parts: 3, filled: 2 },
            { num: '9', den: '4x²', parts: 4, filled: 3 }
          ]
        },
        acceptedAnswers: ['3/(2x)', '1.5/x'],
        displayAnswer: '3 / (2x)',
        choices: ['3/(2x)', '6/(2x)', '3x/2', '3/(4x)'],
        requireSimplified: true,
        hintTitle: 'Coret Silang Faktor Pembilang & Penyebut',
        hintSteps: [
          'Kalikan pembilang dan penyebut: (18x) / (12x²).',
          'Sederhanakan angka: 18 ÷ 6 = 3 dan 12 ÷ 6 = 2.',
          'Sederhanakan variabel: x / x² = 1 / x.',
          'Jadi hasil akhirnya adalah 3 / (2x).'
        ]
      },
      {
        id: 'z3_q6',
        topic: 'Pembagian Pecahan',
        difficulty: 'Sulit',
        badgeLabel: '(x²-4)/x ÷ (x+2)/(2x)',
        title: 'Pembagian Pecahan Aljabar',
        prompt: 'Sederhanakan pembagian pecahan aljabar: ((x² - 4) / x) ÷ ((x + 2) / (2x))',
        rawExpression: '((x^2-4)/x)/((x+2)/(2x))',
        visualType: 'fraction',
        fractionData: {
          op: '÷',
          blocks: [
            { num: 'x² - 4', den: 'x' },
            { num: 'x + 2', den: '2x' }
          ]
        },
        acceptedAnswers: ['2x-4', '2(x-2)', '(x-2)*2'],
        displayAnswer: '2x - 4 (atau 2(x - 2))',
        choices: ['2x - 4', '2x + 4', '(x - 2)/2', 'x - 2'],
        requireSimplified: true,
        hintTitle: 'Balik Pecahan Pembagi & Faktorkan',
        hintSteps: [
          'Ubah ÷ menjadi × dengan membalik pecahan kedua: [(x² - 4)/x] × [2x / (x + 2)].',
          'Faktorkan x² - 4 menjadi (x + 2)(x - 2).',
          'Coret faktor (x + 2) dan coret x pada pembilang serta penyebut.',
          'Tersisa 2(x - 2) = 2x - 4.'
        ]
      },
      {
        id: 'z3_q7',
        topic: 'Soal Cerita Pecahan',
        difficulty: 'Sulit',
        badgeLabel: '6 Genap Berurutan',
        title: 'Bilangan Genap Berurutan (mathcyber1997)',
        prompt: 'Jumlah dari enam bilangan bulat genap berurutan adalah c. Nyatakan bilangan bulat terkecilnya dalam bentuk pecahan aljabar variabel c!',
        rawExpression: '',
        visualType: 'fraction',
        fractionData: {
          op: '=',
          blocks: [
            { num: 'k + (k+2) + ... + (k+10)', den: '1', parts: 6, filled: 6 },
            { num: '6k + 30', den: '1' }
          ]
        },
        acceptedAnswers: ['(c-30)/6', 'c/6-5'],
        displayAnswer: '(c - 30) / 6',
        choices: ['(c - 30)/6', '(c - 60)/6', '(c - 6)/5', '(c - 3)/6'],
        requireSimplified: true,
        hintTitle: 'Bantuan Menyusun Persamaan',
        hintSteps: [
          'Misalkan bilangan genap terkecil adalah k. Maka 6 bilangan berurutannya: k, k+2, k+4, k+6, k+8, k+10.',
          'Jumlahkan semuanya: 6k + (2 + 4 + 6 + 8 + 10) = 6k + 30 = c.',
          'Kurangkan 30 di kedua sisi: 6k = c - 30.',
          'Bagi dengan 6: k = (c - 30) / 6.'
        ]
      }
    ]
  };

  return {
    ZONES,
    SHOP_ITEMS,
    FISH_SPECIES,
    QUESTIONS
  };
})();

window.GameData = GameData;
