// Modal Tantangan Aljabar (Hooked!) dengan Tension Bar, Keyboard Mini, Kartu Pilihan, & Bantuan Visual

const ChallengeModal = (() => {
  const { useState, useEffect } = React;
  const {
    Lightbulb, CheckCircle2, AlertTriangle, Delete, RotateCcw,
    Sparkles, HelpCircle, Keyboard, LayoutGrid, X
  } = window.LucideReact || {};

  const ChallengeModalView = ({
    entity,
    upgrades,
    onSuccess,
    onEscape,
    onAttemptRecord
  }) => {
    const q = entity.question;
    const sp = entity.species;

    const [answer, setAnswer] = useState('');
    const [inputMode, setInputMode] = useState('keyboard'); // 'keyboard' | 'cards'
    const [tension, setTension] = useState(22); // 0 - 100
    const [showHint, setShowHint] = useState(false);
    const [hintUsed, setHintUsed] = useState(false);
    const [feedback, setFeedback] = useState(null); // { type: 'error'|'warn'|'success', text }
    const [shaking, setShaking] = useState(false);
    const [attempts, setAttempts] = useState(0);
    const [resolved, setResolved] = useState(false);

    // Timer Tension Bar (berjalan pelan; berhenti saat hint dibuka atau soal selesai)
    useEffect(() => {
      if (resolved) return;
      const tickMs = upgrades.fast_rod ? 950 : 650;
      const stepAmt = showHint ? 0.25 : 1.0;

      const id = setInterval(() => {
        setTension((prev) => {
          const next = prev + stepAmt;
          if (next >= 100) {
            clearInterval(id);
            setResolved(true);
            if (window.SoundFX) window.SoundFX.wrong();
            setFeedback({ type: 'error', text: 'Senar putus! Ikan berhasil melepaskan diri...' });
            setTimeout(() => onEscape(q), 1100);
            return 100;
          }
          return next;
        });
      }, tickMs);

      return () => clearInterval(id);
    }, [resolved, showHint, upgrades.fast_rod]);

    const appendToken = (tok) => {
      if (resolved) return;
      if (window.SoundFX) window.SoundFX.click();
      setAnswer((prev) => prev + tok);
      setFeedback(null);
    };

    const handleBackspace = () => {
      if (resolved) return;
      if (window.SoundFX) window.SoundFX.click();
      setAnswer((prev) => prev.slice(0, -1));
      setFeedback(null);
    };

    const handleClear = () => {
      if (resolved) return;
      setAnswer('');
      setFeedback(null);
    };

    const handleOpenHint = () => {
      if (window.SoundFX) window.SoundFX.click();
      setShowHint(true);
      if (!hintUsed) {
        setHintUsed(true);
        // Radar Soal memberi perisai hint pertama gratis tanpa menaikkan tension
        if (!upgrades.math_radar) {
          setTension((prev) => Math.min(92, prev + 8));
        }
      }
    };

    const submitValue = (valToCheck) => {
      if (resolved) return;
      const res = window.AlgebraEngine.checkAnswer(valToCheck, q);

      if (res.status === 'empty' || res.status === 'invalid') {
        setFeedback({ type: 'warn', text: res.message });
        return;
      }

      if (res.status === 'needs_simplify') {
        if (window.SoundFX) window.SoundFX.click();
        setFeedback({ type: 'warn', text: res.message });
        return;
      }

      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);

      if (res.status === 'correct') {
        setResolved(true);
        if (window.SoundFX) window.SoundFX.correct();
        onAttemptRecord(q, true, hintUsed);
        setFeedback({ type: 'success', text: res.message });
        setTimeout(() => {
          onSuccess(entity, hintUsed);
        }, 900);
      } else {
        if (window.SoundFX) window.SoundFX.wrong();
        onAttemptRecord(q, false, hintUsed);
        setShaking(true);
        setTimeout(() => setShaking(false), 450);
        setShowHint(true);
        setHintUsed(true);

        setTension((prev) => {
          const next = prev + 24;
          if (next >= 100) {
            setResolved(true);
            setFeedback({ type: 'error', text: 'Aduh, tarikan terlalu kuat! Ikan terlepas. Pelajari bantuannya ya!' });
            setTimeout(() => onEscape(q), 1300);
            return 100;
          }
          setFeedback({
            type: 'error',
            text: `${res.message} Lihat Bantuan Visual di bawah dan coba lagi!`
          });
          return next;
        });
      }
    };

    const handleFormSubmit = (e) => {
      e.preventDefault();
      submitValue(answer);
    };

    const { SequenceVisual, ZeroPairInteractive, AreaModelSVG, FractionVisual, TileGroup } = window.AlgebraPieces;

    const tensionColor =
      tension < 50 ? 'bg-emerald-500' : tension < 80 ? 'bg-amber-500' : 'bg-rose-600 animate-pulse';

    const mathKeys = [
      'x', 'n', 'y', '²',
      '+', '-', '(', ')',
      '/', '1', '2', '3',
      '4', '5', '6', '7',
      '8', '9', '0', ' '
    ];

    return (
      <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
        <div
          className={`bg-white w-full max-w-3xl rounded-2xl shadow-2xl border-2 border-sky-300 overflow-hidden my-auto transition-transform ${
            shaking ? 'animate-shake' : ''
          }`}
        >
          {/* Header Hooked + Tension Bar */}
          <div className="bg-gradient-to-r from-sky-700 via-blue-700 to-indigo-800 text-white px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider animate-bounce">
                  Hooked!
                </span>
                <div>
                  <h3 className="font-bold text-base sm:text-lg leading-tight">{sp.name}</h3>
                  <p className="text-xs text-sky-200">
                    {q.topic} • Kesulitan: {q.difficulty} • Hadiah: +{upgrades.golden_bait ? sp.coins * 2 : sp.coins} Koin
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => !resolved && onEscape(q)}
                className="text-sky-200 hover:text-white p-1 rounded-lg hover:bg-white/10 text-xs flex items-center gap-1"
                title="Lepaskan ikan"
              >
                {X && <X className="w-4 h-4" />}
                <span className="hidden sm:inline">Lepaskan</span>
              </button>
            </div>

            {/* Tension Bar */}
            <div className="mt-2.5">
              <div className="flex justify-between text-[11px] font-semibold text-sky-100 mb-1">
                <span>Ketegangan Senar (Tension Bar)</span>
                <span>{Math.round(tension)}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-900/60 rounded-full overflow-hidden border border-white/20">
                <div
                  className={`h-full transition-all duration-300 ${tensionColor}`}
                  style={{ width: `${Math.min(100, tension)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Body Soal & Visualisasi */}
          <div className="p-4 sm:p-5 space-y-4 max-h-[78vh] overflow-y-auto">
            <div>
              <h4 className="text-base sm:text-lg font-extrabold text-slate-800">{q.title}</h4>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">{q.prompt}</p>
            </div>

            {/* Visual Manipulatif Algebra Pieces */}
            {q.visualType === 'sequence' && <SequenceVisual sequenceData={q.sequenceData} />}
            {q.visualType === 'zeropair' && (
              <ZeroPairInteractive
                groupA={q.zeroPairData.groupA}
                groupB={q.zeroPairData.groupB}
                operation={q.zeroPairData.operation}
                varName={q.zeroPairData.varName}
              />
            )}
            {q.visualType === 'area' && (
              <AreaModelSVG
                topTerms={q.areaData.topTerms}
                leftTerms={q.areaData.leftTerms}
                hideTop={q.areaData.hideTop}
                hideLeft={q.areaData.hideLeft}
                topLabel={q.areaData.topLabel}
                leftLabel={q.areaData.leftLabel}
              />
            )}
            {q.visualType === 'fraction' && <FractionVisual fractionData={q.fractionData} />}

            {/* Bantuan Visual (Hint) */}
            {showHint && (
              <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-3.5 space-y-2">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  {Lightbulb && <Lightbulb className="w-4 h-4 text-amber-600" />}
                  <span>{q.hintTitle || 'Bantuan Visual'}</span>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-amber-950">
                  {q.hintSteps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
                {q.hintTiles && (
                  <div className="pt-1">
                    <TileGroup
                      title="Susunan Ubin Hasil Akhir"
                      varName={q.hintTiles.varName || 'x'}
                      x2={q.hintTiles.x2 || 0}
                      x={q.hintTiles.x || 0}
                      y={q.hintTiles.y || 0}
                      c={q.hintTiles.c || 0}
                      scale={0.72}
                      compact
                    />
                  </div>
                )}
              </div>
            )}

            {/* Umpan Balik */}
            {feedback && (
              <div
                className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold flex items-center gap-2 border ${
                  feedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : feedback.type === 'warn'
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-rose-50 border-rose-300 text-rose-800'
                }`}
              >
                {feedback.type === 'success' && CheckCircle2 && <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />}
                {feedback.type !== 'success' && AlertTriangle && <AlertTriangle className="w-5 h-5 shrink-0" />}
                <span>{feedback.text}</span>
              </div>
            )}

            {/* Switch Mode Input & Tombol Hint */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200">
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setInputMode('keyboard')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                    inputMode === 'keyboard' ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {Keyboard && <Keyboard className="w-3.5 h-3.5" />}
                  Keyboard Aljabar
                </button>
                <button
                  type="button"
                  onClick={() => setInputMode('cards')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                    inputMode === 'cards' ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {LayoutGrid && <LayoutGrid className="w-3.5 h-3.5" />}
                  Kartu Ekspresi
                </button>
              </div>

              {!showHint && (
                <button
                  type="button"
                  onClick={handleOpenHint}
                  className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs flex items-center gap-1.5 border border-amber-300"
                >
                  {HelpCircle && <HelpCircle className="w-4 h-4" />}
                  Bantuan Visual (Hint)
                  {upgrades.math_radar && <span className="bg-amber-500 text-white px-1.5 py-0.5 rounded text-[10px]">Gratis</span>}
                </button>
              )}
            </div>

            {/* Area Input */}
            {inputMode === 'keyboard' ? (
              <form onSubmit={handleFormSubmit} className="space-y-3">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={answer}
                    onChange={(e) => {
                      setAnswer(e.target.value);
                      setFeedback(null);
                    }}
                    disabled={resolved}
                    placeholder="Ketik bentuk aljabar, misal: 2x + 3 atau x^2 - 2x - 3"
                    className="flex-1 px-3.5 py-2.5 rounded-xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none font-mono text-base font-bold text-slate-900 bg-slate-50"
                  />
                  <button
                    type="submit"
                    disabled={resolved}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-sm shadow-md active:scale-95 transition flex items-center gap-1.5"
                  >
                    {Sparkles && <Sparkles className="w-4 h-4" />}
                    Tarik!
                  </button>
                </div>

                {/* Keyboard Matematika Mini */}
                <div className="bg-slate-100 border border-slate-200 rounded-xl p-2.5">
                  <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                    {mathKeys.map((k, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => appendToken(k === ' ' ? '' : k === '²' ? '^2' : k)}
                        disabled={resolved || k === ' '}
                        className={`py-2 rounded-lg font-mono font-bold text-sm border transition ${
                          k === ' '
                            ? 'opacity-0 pointer-events-none'
                            : ['x', 'n', 'y', '²'].includes(k)
                            ? 'bg-sky-600 text-white border-sky-700 hover:bg-sky-500'
                            : ['+', '-', '(', ')', '/'].includes(k)
                            ? 'bg-indigo-100 text-indigo-900 border-indigo-200 hover:bg-indigo-200'
                            : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between items-center mt-2 gap-2">
                    <span className="text-[11px] text-slate-500 font-mono">
                      Pratinjau: <strong className="text-slate-800 text-xs">{window.AlgebraEngine.formatPretty(answer) || '—'}</strong>
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={handleBackspace}
                        className="px-3 py-1 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-200 flex items-center gap-1"
                      >
                        {Delete && <Delete className="w-3.5 h-3.5" />} Hapus
                      </button>
                      <button
                        type="button"
                        onClick={handleClear}
                        className="px-3 py-1 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-200 flex items-center gap-1"
                      >
                        {RotateCcw && <RotateCcw className="w-3.5 h-3.5" />} Reset
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(q.choices || []).map((choice, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={resolved}
                    onClick={() => submitValue(choice)}
                    className="p-3.5 rounded-xl border-2 border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-400 text-left font-mono font-bold text-base text-slate-800 transition shadow-sm flex items-center justify-between"
                  >
                    <span>{choice}</span>
                    <span className="text-xs font-sans font-semibold text-sky-600 bg-sky-100 px-2 py-0.5 rounded-md">
                      Pilih
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return { ChallengeModalView };
})();

window.ChallengeModal = ChallengeModal;
