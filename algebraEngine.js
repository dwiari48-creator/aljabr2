// Mesin Aljabar: Normalisasi, Validasi, dan Evaluasi Kesetaraan Ekspresi Aljabar

const AlgebraEngine = (() => {
  // Normalisasi simbol unicode dan spasi menjadi ekspresi matematika standar JS
  const normalizeRaw = (str) => {
    if (typeof str !== 'string') return '';
    return str
      .trim()
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/−|–|—/g, '-')
      .replace(/×|·/g, '*')
      .replace(/÷/g, '/')
      .replace(/,/g, '.')
      .replace(/\s+/g, '');
  };

  // Konversi ke string yang dapat dievaluasi JS (dengan perkalian implisit)
  const toJsExpr = (raw) => {
    let s = normalizeRaw(raw);
    if (!s) return null;

    // Hilangkan "v(n)=" atau "y=" jika murid menuliskannya
    s = s.replace(/^[a-zA-Z]\([a-zA-Z]\)=/, '').replace(/^[a-zA-Z]=/, '');

    // Validasi karakter yang diizinkan
    if (!/^[0-9a-zA-Z+\-*/^().]+$/.test(s)) return null;

    // Hanya izinkan variabel tunggal yang dikenal (x, n, y, c, a, b, m, t)
    const vars = s.match(/[a-zA-Z]+/g) || [];
    for (const v of vars) {
      if (v.length > 1) return null; // Tolak kata-kata tak dikenal
    }

    // Sisipkan perkalian implisit:
    // 1) angka diikuti huruf atau '(' : 2x -> 2*x, 3(x+1) -> 3*(x+1)
    s = s.replace(/(\d)([a-zA-Z(])/g, '$1*$2');
    // 2) huruf diikuti huruf atau '(' : xy -> x*y, x(x+1) -> x*(x+1)
    s = s.replace(/([a-zA-Z])([a-zA-Z(])/g, '$1*$2');
    // 3) ')' diikuti huruf, angka, atau '(' : )( -> )*(, )x -> )*x, )2 -> )*2
    s = s.replace(/\)([0-9a-zA-Z(])/g, ')*$1');
    // 4) Pangkat '^' -> '**'
    s = s.replace(/\^/g, '**');

    // JS tidak mengizinkan unary minus langsung sebelum ** tanpa kurung dalam beberapa konteks,
    // aman karena -x**2 di JS melempar SyntaxError! Ubah pola -x**2 -> -(x**2)
    s = s.replace(/(^|[+\-*/(])-([a-zA-Z0-9.]+)\*\*([a-zA-Z0-9.()]+)/g, '$1(-($2**$3))');

    return s;
  };

  const compileExpr = (raw) => {
    const js = toJsExpr(raw);
    if (!js) return null;
    try {
      // eslint-disable-next-line no-new-func
      const fn = new Function('x', 'n', 'y', 'c', 'a', 'b', `"use strict"; return (${js});`);
      // Uji coba cepat
      const testVal = fn(2.3, 2.3, 1.7, 3.1, 1.9, 2.7);
      if (typeof testVal !== 'number' || Number.isNaN(testVal)) return null;
      return fn;
    } catch (_) {
      return null;
    }
  };

  const SAMPLE_POINTS = [
    { x: 1.73, n: 1.73, y: 2.19, c: 4.11, a: 1.37, b: 2.83 },
    { x: -2.41, n: -2.41, y: -1.67, c: -3.29, a: -2.11, b: 1.59 },
    { x: 3.17, n: 3.17, y: 4.03, c: 2.47, a: 3.53, b: -1.91 },
    { x: 0.67, n: 0.67, y: 1.43, c: 5.13, a: 0.89, b: 3.31 },
    { x: -0.83, n: -0.83, y: 3.21, c: -1.77, a: -1.49, b: -2.63 },
    { x: 4.59, n: 4.59, y: -2.37, c: 6.07, a: 2.27, b: 4.19 }
  ];

  // Cek apakah dua ekspresi aljabar ekuivalen secara matematis
  const areEquivalent = (userInput, targetList) => {
    const userFn = compileExpr(userInput);
    if (!userFn) return { valid: false, equivalent: false };

    const targets = Array.isArray(targetList) ? targetList : [targetList];
    for (const target of targets) {
      const targetFn = compileExpr(target);
      if (!targetFn) continue;

      let validCount = 0;
      let allMatch = true;
      for (const pt of SAMPLE_POINTS) {
        try {
          const u = userFn(pt.x, pt.n, pt.y, pt.c, pt.a, pt.b);
          const t = targetFn(pt.x, pt.n, pt.y, pt.c, pt.a, pt.b);
          if (!Number.isFinite(u) || !Number.isFinite(t)) continue;
          validCount++;
          const tol = Math.max(1e-6, Math.abs(t) * 1e-6);
          if (Math.abs(u - t) > tol) {
            allMatch = false;
            break;
          }
        } catch (_) {
          allMatch = false;
          break;
        }
      }
      if (allMatch && validCount >= 4) {
        return { valid: true, equivalent: true };
      }
    }
    return { valid: true, equivalent: false };
  };

  // Cek apakah jawaban sudah disederhanakan (untuk Zona 2 & Zona 3)
  const checkAnswer = (userInput, question) => {
    const cleanUser = normalizeRaw(userInput);
    if (!cleanUser) {
      return { status: 'empty', message: 'Masukkan jawaban aljabar terlebih dahulu!' };
    }

    const res = areEquivalent(cleanUser, question.acceptedAnswers);
    if (!res.valid) {
      return {
        status: 'invalid',
        message: 'Format ekspresi kurang tepat. Periksa tanda kurung atau simbol operasi (+, -, *, /).'
      };
    }

    if (!res.equivalent) {
      return { status: 'wrong', message: 'Belum tepat! Perhatikan nilai keping positif/negatif atau gunakan tombol Bantuan.' };
    }

    // Jika soal mewajibkan bentuk paling sederhana (misal Zona 2 & 3)
    if (question.requireSimplified) {
      const cleanPrompt = normalizeRaw(question.rawExpression || '');
      // Tolak jika murid hanya menyalin soal mentah, atau masih ada operasi '+', '-' di luar kurung yang belum digabung (sederhana)
      const hasParenPair = /\)\s*[\+\-\*\/]?\s*\(/.test(cleanUser);
      const hasMultiplyOrDivOp = question.forbidOpsInAnswer && /[\*÷]/.test(cleanUser);
      // Hitung kemunculan variabel yang sama tanpa faktorisasi (misal 3x - x + 2)
      const varTokens = cleanUser.match(/[a-zA-Z](?:\^\d+)?/g) || [];
      const hasRepeatedSameVar =
        !question.allowRepeatedVar &&
        new Set(varTokens).size < varTokens.length &&
        !/\//.test(cleanUser);

      if (cleanUser === cleanPrompt || (question.forbidParensInAnswer && hasParenPair) || hasMultiplyOrDivOp || hasRepeatedSameVar) {
        return {
          status: 'needs_simplify',
          message: 'Nilai ekspresimu sudah benar, tetapi coba sederhanakan lagi hingga suku sejenisnya bergabung!'
        };
      }
    }

    return { status: 'correct', message: 'Mantap! Jawabanmu tepat sekali!' };
  };

  // Format ekspresi dengan superscript cantik untuk tampilan
  const formatPretty = (expr) => {
    if (!expr) return '';
    return String(expr)
      .replace(/\^2/g, '²')
      .replace(/\^3/g, '³')
      .replace(/\*/g, '·');
  };

  return {
    normalizeRaw,
    areEquivalent,
    checkAnswer,
    formatPretty
  };
})();

window.AlgebraEngine = AlgebraEngine;
