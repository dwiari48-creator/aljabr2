// Komponen Visual Manipulatif Algebra Pieces (Adopsi Math and the Mind's Eye)
// Menggunakan SVG untuk ketajaman grafis di laptop dan tablet

const AlgebraPieces = (() => {
  const { useState } = React;

  // Pola arsir merah (Red/Arsir) dan pola polos hitam (Black/Polos)
  const SvgDefs = () => (
    <svg width="0" height="0" className="absolute pointer-events-none">
      <defs>
        <pattern id="red-hatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#dc2626" />
          <line x1="0" y1="0" x2="0" y2="6" stroke="#991b1b" strokeWidth="2.5" />
        </pattern>
        <pattern id="red-hatch-light" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#fee2e2" />
          <line x1="0" y1="0" x2="0" y2="6" stroke="#ef4444" strokeWidth="2" />
        </pattern>
        <pattern id="black-grid" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#1e293b" />
          <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#334155" strokeWidth="0.8" />
        </pattern>
      </defs>
    </svg>
  );

  // Keping Algebra tunggal (Unit +1/-1, Batang +x/-x/+n/-n/+y/-y, Kuadrat +x^2/-x^2, Potongan)
  const TilePiece = ({
    type = 'unit', // 'unit' | 'var' | 'square' | 'partial'
    sign = 1, // 1 atau -1
    varName = 'x',
    orientation = 'horizontal', // 'horizontal' | 'vertical'
    fraction = '1/2',
    scale = 1,
    highlight = false,
    faded = false,
    labelOverride = null,
    onClick = null,
    className = ''
  }) => {
    const isPos = sign >= 0;
    const u = Math.round(24 * scale); // ukuran unit tile dasar
    const barLen = Math.round(72 * scale); // panjang batang variabel

    if (type === 'unit') {
      const lbl = labelOverride ?? (isPos ? '+1' : '-1');
      return (
        <svg
          width={u}
          height={u}
          viewBox="0 0 28 28"
          onClick={onClick}
          className={`inline-block select-none transition-all duration-300 ${
            highlight ? 'ring-2 ring-amber-400 scale-110 drop-shadow-[0_0_6px_rgba(251,191,36,0.8)]' : ''
          } ${faded ? 'opacity-20 scale-75' : 'opacity-100'} ${onClick ? 'cursor-pointer hover:scale-105' : ''} ${className}`}
        >
          <rect
            x="1.5"
            y="1.5"
            width="25"
            height="25"
            rx="4"
            fill={isPos ? '#0f172a' : 'url(#red-hatch)'}
            stroke={isPos ? '#475569' : '#991b1b'}
            strokeWidth="2"
          />
          <text
            x="14"
            y="18"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#ffffff"
            fontFamily="ui-monospace, monospace"
          >
            {lbl}
          </text>
        </svg>
      );
    }

    if (type === 'partial') {
      const lbl = labelOverride ?? (isPos ? `+${fraction}` : `-${fraction}`);
      const w = orientation === 'horizontal' ? Math.round(u * 1.4) : u;
      const h = orientation === 'horizontal' ? u : Math.round(u * 1.4);
      return (
        <svg
          width={w}
          height={h}
          viewBox="0 0 38 28"
          onClick={onClick}
          className={`inline-block select-none transition-all duration-300 ${className}`}
        >
          <rect
            x="1.5"
            y="1.5"
            width="18"
            height="25"
            rx="3"
            fill={isPos ? '#0f172a' : 'url(#red-hatch)'}
            stroke={isPos ? '#334155' : '#991b1b'}
            strokeWidth="2"
          />
          <rect
            x="19.5"
            y="1.5"
            width="16"
            height="25"
            rx="2"
            fill="#f8fafc"
            stroke="#94a3b8"
            strokeDasharray="3 2"
            strokeWidth="1.5"
          />
          <text
            x="10.5"
            y="17.5"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill="#ffffff"
            fontFamily="ui-monospace, monospace"
          >
            {lbl}
          </text>
        </svg>
      );
    }

    if (type === 'var') {
      const isY = varName === 'y';
      const lbl = labelOverride ?? (isPos ? `+${varName}` : `-${varName}`);
      const w = orientation === 'horizontal' ? barLen : u;
      const h = orientation === 'horizontal' ? u : barLen;
      const posFill = isY ? '#0f766e' : '#1e293b';
      const posStroke = isY ? '#115e59' : '#0f172a';
      const negFill = isY ? '#e11d48' : 'url(#red-hatch)';

      return (
        <svg
          width={w}
          height={h}
          viewBox={orientation === 'horizontal' ? '0 0 84 28' : '0 0 28 84'}
          onClick={onClick}
          className={`inline-block select-none transition-all duration-300 ${
            highlight ? 'ring-2 ring-amber-400 scale-105 drop-shadow-[0_0_6px_rgba(251,191,36,0.8)]' : ''
          } ${faded ? 'opacity-20 scale-75' : 'opacity-100'} ${onClick ? 'cursor-pointer hover:scale-105' : ''} ${className}`}
        >
          {orientation === 'horizontal' ? (
            <>
              <rect
                x="1.5"
                y="1.5"
                width="81"
                height="25"
                rx="4"
                fill={isPos ? posFill : negFill}
                stroke={isPos ? posStroke : '#991b1b'}
                strokeWidth="2"
              />
              {/* Garis frame khas Math and the Mind's Eye */}
              <path d="M 18 2 L 18 26 M 66 2 L 66 26" stroke={isPos ? '#475569' : '#fca5a5'} strokeWidth="1" strokeDasharray="3 2" opacity="0.65" />
              {/* Titik-titik penanda frame negatif (-x-frame) */}
              {!isPos && (
                <>
                  <circle cx="7" cy="9" r="1.7" fill="#fecaca" />
                  <circle cx="7" cy="19" r="1.7" fill="#fecaca" />
                  <circle cx="77" cy="9" r="1.7" fill="#fecaca" />
                  <circle cx="77" cy="19" r="1.7" fill="#fecaca" />
                </>
              )}
              <text
                x="42"
                y="18"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="#ffffff"
                fontFamily="ui-monospace, monospace"
              >
                {lbl}
              </text>
            </>
          ) : (
            <>
              <rect
                x="1.5"
                y="1.5"
                width="25"
                height="81"
                rx="4"
                fill={isPos ? posFill : negFill}
                stroke={isPos ? posStroke : '#991b1b'}
                strokeWidth="2"
              />
              <path d="M 2 18 L 26 18 M 2 66 L 26 66" stroke={isPos ? '#475569' : '#fca5a5'} strokeWidth="1" strokeDasharray="3 2" opacity="0.65" />
              {!isPos && (
                <>
                  <circle cx="9" cy="7" r="1.7" fill="#fecaca" />
                  <circle cx="19" cy="7" r="1.7" fill="#fecaca" />
                  <circle cx="9" cy="77" r="1.7" fill="#fecaca" />
                  <circle cx="19" cy="77" r="1.7" fill="#fecaca" />
                </>
              )}
              <text
                x="14"
                y="46"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill="#ffffff"
                fontFamily="ui-monospace, monospace"
              >
                {lbl}
              </text>
            </>
          )}
        </svg>
      );
    }

    // Ubin Kuadrat (x^2 / n^2)
    const sqSize = barLen;
    const lbl = labelOverride ?? (isPos ? `+${varName}²` : `-${varName}²`);
    return (
      <svg
        width={sqSize}
        height={sqSize}
        viewBox="0 0 84 84"
        onClick={onClick}
        className={`inline-block select-none transition-all duration-300 ${
          highlight ? 'ring-2 ring-amber-400 scale-105 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]' : ''
        } ${faded ? 'opacity-20 scale-75' : 'opacity-100'} ${onClick ? 'cursor-pointer hover:scale-105' : ''} ${className}`}
      >
        <rect
          x="2"
          y="2"
          width="80"
          height="80"
          rx="6"
          fill={isPos ? 'url(#black-grid)' : 'url(#red-hatch)'}
          stroke={isPos ? '#0f172a' : '#991b1b'}
          strokeWidth="2.5"
        />
        {/* Garis putus-putus variabel */}
        <path d="M 42 4 L 42 80 M 4 42 L 80 42" stroke="#ffffff" strokeOpacity="0.18" strokeDasharray="4 3" strokeWidth="1.2" />
        <rect x="20" y="29" width="44" height="26" rx="5" fill={isPos ? 'rgba(15,23,42,0.85)' : 'rgba(153,27,27,0.85)'} />
        <text
          x="42"
          y="47"
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill="#ffffff"
          fontFamily="ui-monospace, monospace"
        >
          {lbl}
        </text>
      </svg>
    );
  };

  // Render kumpulan ubin dari objek { x2: 1, x: -2, c: 3, varName: 'x' }
  const TileGroup = ({
    x2 = 0,
    x = 0,
    y = 0,
    c = 0,
    partial = 0, // misal 0.5 atau -0.5
    varName = 'x',
    scale = 0.85,
    title = null,
    compact = false
  }) => {
    const items = [];
    const pushCount = (count, type, vName) => {
      const sign = count >= 0 ? 1 : -1;
      const abs = Math.abs(count);
      for (let i = 0; i < abs; i++) {
        items.push({ key: `${type}-${vName}-${sign}-${i}`, type, sign, varName: vName });
      }
    };
    pushCount(x2, 'square', varName);
    pushCount(x, 'var', varName);
    pushCount(y, 'var', 'y');
    pushCount(c, 'unit', varName);

    const isEmpty = items.length === 0 && !partial;

    return (
      <div className={`bg-slate-50 border border-slate-200 rounded-xl ${compact ? 'p-2' : 'p-3'} flex flex-col gap-2`}>
        {title && <div className="text-xs font-bold text-slate-600 uppercase tracking-wide">{title}</div>}
        {isEmpty ? (
          <div className="text-xs text-slate-400 italic py-2 px-3">Kosong (nilai = 0)</div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            {items.map((it) => (
              <TilePiece
                key={it.key}
                type={it.type}
                sign={it.sign}
                varName={it.varName}
                scale={scale}
              />
            ))}
            {partial !== 0 && (
              <TilePiece
                type="partial"
                sign={partial >= 0 ? 1 : -1}
                fraction="½"
                scale={scale}
              />
            )}
          </div>
        )}
      </div>
    );
  };

  // Visual Pola Barisan (Zona 1: n = -2, -1, 0, 1, 2 atau susunan ke-n)
  const SequenceVisual = ({ sequenceData }) => {
    if (!sequenceData) return null;

    if (sequenceData.mode === 'arrangements') {
      // Tampilkan susunan n = -2, -1, 0, 1, 2 dengan counting pieces hitam/merah
      return (
        <div className="bg-white border-2 border-slate-200 rounded-xl p-3 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 mb-2 flex items-center justify-between">
            <span>Susunan Ubin Pola ke-<i>n</i> (Hitam = +1, Merah = -1)</span>
            <span className="text-sky-600 font-bold">Adopsi Math &amp; Mind&apos;s Eye</span>
          </div>
          <div className="grid grid-cols-5 gap-2 min-w-[460px]">
            {sequenceData.steps.map((step) => (
              <div
                key={step.n}
                className="flex flex-col items-center bg-slate-50 border border-slate-200 rounded-lg p-2"
              >
                <div className="text-xs font-bold text-slate-700 bg-sky-100 px-2 py-0.5 rounded-full mb-2">
                  n = {step.n}
                </div>
                <div className="flex flex-col items-center justify-end min-h-[76px] gap-1">
                  {step.rows.map((row, rIdx) => (
                    <div key={rIdx} className="flex gap-1">
                      {row.map((val, cIdx) => (
                        <TilePiece
                          key={cIdx}
                          type="unit"
                          sign={val}
                          scale={0.68}
                          labelOverride={val > 0 ? '+' : '-'}
                        />
                      ))}
                    </div>
                  ))}
                  {step.rows.length === 0 && (
                    <span className="text-xs text-slate-400 italic my-auto">0</span>
                  )}
                </div>
                <div className="mt-2 pt-1.5 border-t border-slate-200 w-full text-center text-xs font-mono font-bold text-slate-700">
                  Nilai: {step.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (sequenceData.mode === 'nth') {
      // Tampilkan susunan umum ke-n / ke-x menggunakan n-frame / x-frame / n^2 / unit
      return (
        <div className="bg-white border-2 border-slate-200 rounded-xl p-3">
          <div className="text-xs font-semibold text-slate-500 mb-2 flex items-center justify-between">
            <span>Susunan Umum ke-<i>{sequenceData.varName || 'n'}</i></span>
            <span className="text-sky-600 font-bold">Algebra Pieces</span>
          </div>
          <TileGroup
            x2={sequenceData.x2 || 0}
            x={sequenceData.x || 0}
            y={sequenceData.y || 0}
            c={sequenceData.c || 0}
            partial={sequenceData.partial || 0}
            varName={sequenceData.varName || 'n'}
            scale={0.85}
          />
          {sequenceData.caption && (
            <p className="text-xs text-slate-600 mt-2">{sequenceData.caption}</p>
          )}
        </div>
      );
    }

    return null;
  };

  // Visual Edge Pieces / Model Luas (Zona 2B Perkalian, Zona 2C Pembagian, dan Soal Luas)
  // topTerms: [{ type: 'var'|'unit', sign: 1|-1, count: number, varName: 'x' }]
  // leftTerms: [{ type: 'var'|'unit', sign: 1|-1, count: number, varName: 'x' }]
  const AreaModelSVG = ({
    topTerms = [],
    leftTerms = [],
    hideTop = false,
    hideLeft = false,
    topLabel = null,
    leftLabel = null
  }) => {
    // Bangun daftar segmen kolom & baris
    const expandTerms = (terms) => {
      const segs = [];
      terms.forEach((t) => {
        const cnt = Math.abs(t.count || 1);
        const sign = t.sign ?? (t.count >= 0 ? 1 : -1);
        for (let i = 0; i < cnt; i++) {
          segs.push({ type: t.type, sign, varName: t.varName || 'x' });
        }
      });
      return segs;
    };

    const cols = expandTerms(topTerms);
    const rows = expandTerms(leftTerms);

    const varPx = 56;
    const unitPx = 24;
    const edgeThick = 24;
    const gap = 3;
    const pad = 12;

    const colWidths = cols.map((c) => (c.type === 'var' ? varPx : unitPx));
    const rowHeights = rows.map((r) => (r.type === 'var' ? varPx : unitPx));

    const gridW = colWidths.reduce((a, b) => a + b, 0) + Math.max(0, cols.length - 1) * gap;
    const gridH = rowHeights.reduce((a, b) => a + b, 0) + Math.max(0, rows.length - 1) * gap;

    const originX = pad + edgeThick + 10;
    const originY = pad + edgeThick + 10;
    const totalW = originX + gridW + pad + 16;
    const totalH = originY + gridH + pad + 16;

    // Hitung posisi x tiap kolom & y tiap baris
    const colX = [];
    let cx = originX;
    colWidths.forEach((w) => {
      colX.push(cx);
      cx += w + gap;
    });

    const rowY = [];
    let ry = originY;
    rowHeights.forEach((h) => {
      rowY.push(ry);
      ry += h + gap;
    });

    return (
      <div className="bg-white border-2 border-slate-200 rounded-xl p-3 flex flex-col items-center overflow-x-auto">
        <div className="text-xs font-semibold text-slate-500 mb-1 self-start flex items-center justify-between w-full">
          <span>Edge Pieces (Model Luas Persegi Panjang)</span>
          <span className="text-indigo-600 font-bold">Luas = Tepi Atas × Tepi Kiri</span>
        </div>
        <svg width={Math.max(260, totalW)} height={Math.max(170, totalH)} viewBox={`0 0 ${totalW} ${totalH}`} className="max-w-full h-auto">
          {/* Tepi Atas (Edge Pieces) */}
          {!hideTop ? (
            cols.map((c, idx) => {
              const w = colWidths[idx];
              const isPos = c.sign >= 0;
              return (
                <g key={`top-${idx}`}>
                  <rect
                    x={colX[idx]}
                    y={pad}
                    width={w}
                    height={edgeThick}
                    rx="4"
                    fill={isPos ? '#e2e8f0' : 'url(#red-hatch-light)'}
                    stroke={isPos ? '#0f172a' : '#dc2626'}
                    strokeWidth="2"
                  />
                  <text
                    x={colX[idx] + w / 2}
                    y={pad + 16}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="800"
                    fill={isPos ? '#0f172a' : '#b91c1c'}
                    fontFamily="ui-monospace, monospace"
                  >
                    {c.type === 'var' ? (isPos ? `+${c.varName}` : `-${c.varName}`) : isPos ? '+1' : '-1'}
                  </text>
                </g>
              );
            })
          ) : (
            <g>
              <rect
                x={originX}
                y={pad}
                width={gridW}
                height={edgeThick}
                rx="4"
                fill="#fef3c7"
                stroke="#d97706"
                strokeDasharray="4 3"
                strokeWidth="2"
              />
              <text
                x={originX + gridW / 2}
                y={pad + 16}
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                fill="#b45309"
                fontFamily="ui-monospace, monospace"
              >
                {topLabel || '? (Cari sisi ini)'}
              </text>
            </g>
          )}

          {/* Tepi Kiri (Edge Pieces) */}
          {!hideLeft ? (
            rows.map((r, idx) => {
              const h = rowHeights[idx];
              const isPos = r.sign >= 0;
              return (
                <g key={`left-${idx}`}>
                  <rect
                    x={pad}
                    y={rowY[idx]}
                    width={edgeThick}
                    height={h}
                    rx="4"
                    fill={isPos ? '#e2e8f0' : 'url(#red-hatch-light)'}
                    stroke={isPos ? '#0f172a' : '#dc2626'}
                    strokeWidth="2"
                  />
                  <text
                    x={pad + edgeThick / 2}
                    y={rowY[idx] + h / 2 + 4}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="800"
                    fill={isPos ? '#0f172a' : '#b91c1c'}
                    fontFamily="ui-monospace, monospace"
                  >
                    {r.type === 'var' ? (isPos ? `+${r.varName}` : `-${r.varName}`) : isPos ? '+1' : '-1'}
                  </text>
                </g>
              );
            })
          ) : (
            <g>
              <rect
                x={pad}
                y={originY}
                width={edgeThick}
                height={gridH}
                rx="4"
                fill="#fef3c7"
                stroke="#d97706"
                strokeDasharray="4 3"
                strokeWidth="2"
              />
              <text
                x={pad + edgeThick / 2}
                y={originY + gridH / 2 + 4}
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                fill="#b45309"
              >
                {leftLabel || '?'}
              </text>
            </g>
          )}

          {/* Garis Siku Frame Edge */}
          <path
            d={`M ${originX - 4} ${originY - 4} L ${originX + gridW + 2} ${originY - 4} M ${originX - 4} ${originY - 4} L ${originX - 4} ${originY + gridH + 2}`}
            stroke="#64748b"
            strokeWidth="2"
          />

          {/* Isi Luas (Perkalian setiap baris x kolom) */}
          {rows.map((r, rIdx) =>
            cols.map((c, cIdx) => {
              const w = colWidths[cIdx];
              const h = rowHeights[rIdx];
              const prodSign = r.sign * c.sign;
              const isPos = prodSign >= 0;
              let cellLabel = '';
              if (r.type === 'var' && c.type === 'var') {
                cellLabel = isPos ? `+${c.varName}²` : `-${c.varName}²`;
              } else if (r.type === 'var' || c.type === 'var') {
                const v = r.type === 'var' ? r.varName : c.varName;
                cellLabel = isPos ? `+${v}` : `-${v}`;
              } else {
                cellLabel = isPos ? '+1' : '-1';
              }

              return (
                <g key={`cell-${rIdx}-${cIdx}`}>
                  <rect
                    x={colX[cIdx]}
                    y={rowY[rIdx]}
                    width={w}
                    height={h}
                    rx="3"
                    fill={isPos ? '#0f172a' : 'url(#red-hatch)'}
                    stroke={isPos ? '#334155' : '#991b1b'}
                    strokeWidth="1.5"
                  />
                  <text
                    x={colX[cIdx] + w / 2}
                    y={rowY[rIdx] + h / 2 + 4}
                    textAnchor="middle"
                    fontSize={w < 30 ? '9.5' : '11.5'}
                    fontWeight="700"
                    fill="#ffffff"
                    fontFamily="ui-monospace, monospace"
                  >
                    {cellLabel}
                  </text>
                </g>
              );
            })
          )}
        </svg>
      </div>
    );
  };

  // Visual Interaktif Zero-Pair (Zona 2A Penjumlahan & Pengurangan)
  const ZeroPairInteractive = ({ groupA, groupB, operation = '+', varName = 'x' }) => {
    const [cancelled, setCancelled] = useState(false);

    // Hitung groupB efektif (jika '-', balik semua tanda groupB)
    const effB = operation === '-'
      ? { x2: -(groupB.x2 || 0), x: -(groupB.x || 0), c: -(groupB.c || 0) }
      : { x2: groupB.x2 || 0, x: groupB.x || 0, c: groupB.c || 0 };

    const buildMergedWithPairs = (typeKey, tileType) => {
      const aVal = groupA[typeKey] || 0;
      const bVal = effB[typeKey] || 0;
      const posCount = (aVal > 0 ? aVal : 0) + (bVal > 0 ? bVal : 0);
      const negCount = (aVal < 0 ? -aVal : 0) + (bVal < 0 ? -bVal : 0);
      const pairCount = Math.min(posCount, negCount);
      const net = posCount - negCount;

      const list = [];
      for (let i = 0; i < posCount; i++) {
        list.push({ type: tileType, sign: 1, isPaired: i < pairCount });
      }
      for (let i = 0; i < negCount; i++) {
        list.push({ type: tileType, sign: -1, isPaired: i < pairCount });
      }
      return { list, pairCount, net };
    };

    const sqData = buildMergedWithPairs('x2', 'square');
    const varData = buildMergedWithPairs('x', 'var');
    const unitData = buildMergedWithPairs('c', 'unit');
    const totalPairs = sqData.pairCount + varData.pairCount + unitData.pairCount;

    const handleToggle = () => {
      if (window.SoundFX) window.SoundFX.zeroPair();
      setCancelled((prev) => !prev);
    };

    return (
      <div className="bg-white border-2 border-slate-200 rounded-xl p-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-600">
            Visualisasi Operasi &amp; Zero-Pair (+ dan − saling meniadakan)
          </span>
          {totalPairs > 0 && (
            <button
              type="button"
              onClick={handleToggle}
              className={`text-xs font-bold px-3 py-1 rounded-full transition-all shadow-sm ${
                cancelled
                  ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  : 'bg-amber-500 text-white hover:bg-amber-600 animate-pulse'
              }`}
            >
              {cancelled ? 'Tampilkan Ulang Zero-Pair' : `Hapus ${totalPairs} Zero-Pair!`}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <TileGroup
            title="Kumpulan Pertama"
            x2={groupA.x2 || 0}
            x={groupA.x || 0}
            c={groupA.c || 0}
            varName={varName}
            scale={0.78}
            compact
          />
          <TileGroup
            title={operation === '-' ? 'Kumpulan Kedua (Dibalik karena dikurang −)' : 'Kumpulan Kedua (+)'}
            x2={effB.x2}
            x={effB.x}
            c={effB.c}
            varName={varName}
            scale={0.78}
            compact
          />
        </div>

        <div className="bg-sky-50 border border-sky-200 rounded-lg p-2.5">
          <div className="text-[11px] font-bold text-sky-800 mb-1.5">
            Gabungan Semua Keping {cancelled ? '(Zero-Pair telah dihapus!)' : '(Klik tombol kuning di atas untuk menghapus Zero-Pair)'}:
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {[...sqData.list, ...varData.list, ...unitData.list].map((item, idx) => (
              <TilePiece
                key={idx}
                type={item.type}
                sign={item.sign}
                varName={varName}
                scale={0.76}
                highlight={!cancelled && item.isPaired}
                faded={cancelled && item.isPaired}
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Visual Potongan Ubin & Langkah Pecahan Aljabar (Zona 3)
  const FractionVisual = ({ fractionData }) => {
    if (!fractionData) return null;
    return (
      <div className="bg-white border-2 border-slate-200 rounded-xl p-3 space-y-2">
        <div className="text-xs font-semibold text-slate-500 flex items-center justify-between">
          <span>Visualisasi Potongan Ubin / Pecahan Aljabar</span>
          <span className="text-teal-600 font-bold">Zona Palung Pecahan</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 bg-teal-50/70 border border-teal-200 rounded-lg p-3">
          {fractionData.blocks.map((b, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && (
                <span className="text-lg font-extrabold text-teal-800">{fractionData.op || '+'}</span>
              )}
              <div className="flex flex-col items-center bg-white border border-teal-300 rounded-lg px-3 py-2 shadow-sm">
                <div className="text-sm font-mono font-bold text-slate-800 border-b-2 border-slate-700 px-2 pb-0.5">
                  {b.num}
                </div>
                <div className="text-sm font-mono font-bold text-teal-700 px-2 pt-0.5">
                  {b.den}
                </div>
                {b.parts && (
                  <div className="mt-1.5 flex gap-0.5">
                    {Array.from({ length: Math.min(6, b.parts) }).map((_, pIdx) => (
                      <div
                        key={pIdx}
                        className={`w-3.5 h-3 rounded-sm border ${
                          pIdx < (b.filled || 1)
                            ? 'bg-slate-800 border-slate-900'
                            : 'bg-slate-100 border-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  };

  return {
    SvgDefs,
    TilePiece,
    TileGroup,
    SequenceVisual,
    AreaModelSVG,
    ZeroPairInteractive,
    FractionVisual
  };
})();

window.AlgebraPieces = AlgebraPieces;
