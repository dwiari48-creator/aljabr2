// Komponen Pendukung: Sandbox Meja Ubin Aljabar, Peta Zona, Toko, Buku Koleksi Ikan, & Rapor Akhir

const ModalsAndSandbox = (() => {
  const { useState, useRef } = React;
  const {
    X, Plus, Trash2, Sparkles, Lock, Check, MapPin, ShoppingBag,
    BookOpen, BarChart3, Award, Compass, Unlock
  } = window.LucideReact || {};

  // 1. SANDBOX "MEJA UBIN ALJABAR" (Drag & Drop + Zero-Pair Otomatis)
  const SandboxModal = ({ onClose }) => {
    const [varName, setVarName] = useState('x');
    const [tiles, setTiles] = useState([
      { id: 1, type: 'square', sign: 1, x: 40, y: 40 },
      { id: 2, type: 'var', sign: 1, x: 145, y: 40 },
      { id: 3, type: 'var', sign: -1, x: 145, y: 80 },
      { id: 4, type: 'unit', sign: 1, x: 255, y: 45 },
      { id: 5, type: 'unit', sign: -1, x: 295, y: 45 }
    ]);
    const [draggingId, setDraggingId] = useState(null);
    const [dragOffset, setDragOffset] = useState({ dx: 0, dy: 0 });
    const boardRef = useRef(null);

    const { TilePiece } = window.AlgebraPieces;

    const addTile = (type, sign) => {
      if (window.SoundFX) window.SoundFX.click();
      const idx = tiles.length;
      setTiles((prev) => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          type,
          sign,
          x: 24 + ((idx * 38) % 420),
          y: 28 + (Math.floor((idx * 38) / 420) * 56) % 190
        }
      ]);
    };

    // Hitung total aljabar & deteksi zero-pair
    const counts = {
      sqPos: tiles.filter((t) => t.type === 'square' && t.sign > 0),
      sqNeg: tiles.filter((t) => t.type === 'square' && t.sign < 0),
      varPos: tiles.filter((t) => t.type === 'var' && t.sign > 0),
      varNeg: tiles.filter((t) => t.type === 'var' && t.sign < 0),
      unitPos: tiles.filter((t) => t.type === 'unit' && t.sign > 0),
      unitNeg: tiles.filter((t) => t.type === 'unit' && t.sign < 0)
    };

    const pairedIds = new Set();
    const markPairs = (posArr, negArr) => {
      const m = Math.min(posArr.length, negArr.length);
      for (let i = 0; i < m; i++) {
        pairedIds.add(posArr[i].id);
        pairedIds.add(negArr[i].id);
      }
      return m;
    };
    const totalPairs =
      markPairs(counts.sqPos, counts.sqNeg) +
      markPairs(counts.varPos, counts.varNeg) +
      markPairs(counts.unitPos, counts.unitNeg);

    const removeZeroPairs = () => {
      if (totalPairs === 0) return;
      if (window.SoundFX) window.SoundFX.zeroPair();
      setTiles((prev) => prev.filter((t) => !pairedIds.has(t.id)));
    };

    const tidyBoard = () => {
      let cx = 24;
      let cy = 24;
      const ordered = [
        ...counts.sqPos, ...counts.sqNeg,
        ...counts.varPos, ...counts.varNeg,
        ...counts.unitPos, ...counts.unitNeg
      ];
      setTiles(
        ordered.map((t) => {
          const w = t.type === 'unit' ? 34 : 84;
          const h = t.type === 'square' ? 84 : 34;
          if (cx + w > 560) {
            cx = 24;
            cy += 90;
          }
          const placed = { ...t, x: cx, y: cy };
          cx += w + 8;
          return placed;
        })
      );
    };

    // Format ekspresi total
    const netSq = counts.sqPos.length - counts.sqNeg.length;
    const netVar = counts.varPos.length - counts.varNeg.length;
    const netUnit = counts.unitPos.length - counts.unitNeg.length;

    const formatNetExpr = () => {
      const parts = [];
      if (netSq !== 0) parts.push(`${netSq === 1 ? '' : netSq === -1 ? '-' : netSq}${varName}²`);
      if (netVar !== 0) {
        const s = Math.abs(netVar) === 1 ? varName : `${Math.abs(netVar)}${varName}`;
        parts.push(parts.length ? (netVar > 0 ? `+ ${s}` : `- ${s}`) : netVar < 0 ? `-${s}` : s);
      }
      if (netUnit !== 0) {
        parts.push(parts.length ? (netUnit > 0 ? `+ ${netUnit}` : `- ${Math.abs(netUnit)}`) : `${netUnit}`);
      }
      return parts.length ? parts.join(' ') : '0';
    };

    // Drag & Drop handlers (Pointer events untuk laptop & tablet)
    const handlePointerDown = (e, tile) => {
      e.stopPropagation();
      const rect = boardRef.current.getBoundingClientRect();
      setDraggingId(tile.id);
      setDragOffset({
        dx: e.clientX - rect.left - tile.x,
        dy: e.clientY - rect.top - tile.y
      });
    };

    const handlePointerMove = (e) => {
      if (!draggingId || !boardRef.current) return;
      const rect = boardRef.current.getBoundingClientRect();
      const nx = Math.max(8, Math.min(rect.width - 70, e.clientX - rect.left - dragOffset.dx));
      const ny = Math.max(8, Math.min(rect.height - 40, e.clientY - rect.top - dragOffset.dy));
      setTiles((prev) => prev.map((t) => (t.id === draggingId ? { ...t, x: nx, y: ny } : t)));
    };

    const handlePointerUp = () => {
      setDraggingId(null);
    };

    const handlePaletteDragStart = (e, type, sign) => {
      e.dataTransfer.setData('application/json', JSON.stringify({ type, sign }));
    };

    const handleBoardDrop = (e) => {
      e.preventDefault();
      try {
        const data = JSON.parse(e.dataTransfer.getData('application/json'));
        const rect = boardRef.current.getBoundingClientRect();
        setTiles((prev) => [
          ...prev,
          {
            id: Date.now() + Math.random(),
            type: data.type,
            sign: data.sign,
            x: Math.max(8, e.clientX - rect.left - 25),
            y: Math.max(8, e.clientY - rect.top - 20)
          }
        ]);
      } catch (_) {}
    };

    return (
      <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
        <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border-2 border-amber-300 overflow-hidden my-auto">
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-4 py-3 flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-lg">Meja Ubin Aljabar (Sandbox Coretan)</h3>
              <p className="text-xs text-amber-100">
                Tarik-lepas atau klik ubin di bawah untuk menyusun bentuk aljabar dan melihat Zero-Pair!
              </p>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/20">
              {X && <X className="w-5 h-5" />}
            </button>
          </div>

          <div className="p-4 space-y-3">
            {/* Toolbar Ekspresi & Kontrol */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl p-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-500 uppercase">Ekspresi Total:</span>
                <span className="text-xl font-mono font-extrabold text-sky-700 bg-white px-3 py-1 rounded-lg border border-sky-200 shadow-sm">
                  {formatNetExpr()}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setVarName((v) => (v === 'x' ? 'n' : 'x'))}
                  className="px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold"
                >
                  Variabel: {varName} (Ubah)
                </button>
                {totalPairs > 0 && (
                  <button
                    type="button"
                    onClick={removeZeroPairs}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-1 shadow-sm animate-pulse"
                  >
                    {Sparkles && <Sparkles className="w-3.5 h-3.5" />}
                    Hapus {totalPairs} Zero-Pair
                  </button>
                )}
                <button
                  type="button"
                  onClick={tidyBoard}
                  className="px-3 py-1.5 rounded-lg bg-sky-100 hover:bg-sky-200 text-sky-800 text-xs font-bold"
                >
                  Rapikan
                </button>
                <button
                  type="button"
                  onClick={() => setTiles([])}
                  className="px-3 py-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 text-xs font-bold flex items-center gap-1"
                >
                  {Trash2 && <Trash2 className="w-3.5 h-3.5" />} Kosongkan
                </button>
              </div>
            </div>

            {/* Palet Keping (Klik atau Drag) */}
            <div className="flex flex-wrap items-center justify-center gap-2 bg-slate-100 border border-slate-200 rounded-xl p-2.5">
              <span className="text-xs font-bold text-slate-600 mr-1">Tambah Ubin:</span>
              {[
                { type: 'square', sign: 1, label: `+${varName}²` },
                { type: 'square', sign: -1, label: `-${varName}²` },
                { type: 'var', sign: 1, label: `+${varName}` },
                { type: 'var', sign: -1, label: `-${varName}` },
                { type: 'unit', sign: 1, label: '+1' },
                { type: 'unit', sign: -1, label: '-1' }
              ].map((btn, idx) => (
                <button
                  key={idx}
                  type="button"
                  draggable
                  onDragStart={(e) => handlePaletteDragStart(e, btn.type, btn.sign)}
                  onClick={() => addTile(btn.type, btn.sign)}
                  className={`px-3 py-1.5 rounded-lg font-mono font-bold text-xs border shadow-sm transition hover:scale-105 flex items-center gap-1 ${
                    btn.sign > 0
                      ? 'bg-slate-900 text-white border-slate-700'
                      : 'bg-red-600 text-white border-red-800'
                  }`}
                >
                  {Plus && <Plus className="w-3 h-3" />} {btn.label}
                </button>
              ))}
            </div>

            {/* Area Kerja Grid Meja Ubin */}
            <div
              ref={boardRef}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleBoardDrop}
              className="relative w-full h-[290px] sm:h-[330px] rounded-xl border-2 border-dashed border-slate-300 overflow-hidden select-none touch-none"
              style={{
                backgroundColor: '#f8fafc',
                backgroundImage:
                  'linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)',
                backgroundSize: '28px 28px'
              }}
            >
              {tiles.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-sm font-medium pointer-events-none">
                  Klik atau seret ubin dari palet di atas ke meja ini...
                </div>
              )}
              {tiles.map((t) => (
                <div
                  key={t.id}
                  onPointerDown={(e) => handlePointerDown(e, t)}
                  onDoubleClick={() => setTiles((prev) => prev.filter((item) => item.id !== t.id))}
                  style={{ left: t.x, top: t.y }}
                  className="absolute cursor-grab active:cursor-grabbing group"
                  title="Seret untuk memindah, klik ganda untuk menghapus"
                >
                  <TilePiece
                    type={t.type}
                    sign={t.sign}
                    varName={varName}
                    scale={0.88}
                    highlight={pairedIds.has(t.id)}
                  />
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 text-center">
              Tips: Seret ubin sesuka hati untuk mengelompokkan suku sejenis. Klik ganda pada ubin untuk menghapusnya. Ubin bercahaya emas adalah Zero-Pair!
            </p>
          </div>
        </div>
      </div>
    );
  };

  // 2. MODAL PETA LAUT (Pilih & Buka 3 Zona)
  const ZoneMapModal = ({
    zones,
    currentZoneId,
    unlockedZones,
    coins,
    onSelectZone,
    onUnlockZone,
    onUnlockAllFree,
    onClose
  }) => (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border-2 border-sky-300 overflow-hidden my-auto">
        <div className="bg-gradient-to-r from-sky-700 to-indigo-800 text-white px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {Compass && <Compass className="w-6 h-6 text-amber-300" />}
            <div>
              <h3 className="font-extrabold text-lg">Peta Laut Nusantara Aljabar</h3>
              <p className="text-xs text-sky-200">Pilih zona memancing sesuai kompetensi yang ingin kamu kuasai</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/20">
            {X && <X className="w-5 h-5" />}
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-3">
          {zones.map((z, idx) => {
            const unlocked = unlockedZones.includes(z.id);
            const active = currentZoneId === z.id;
            return (
              <div
                key={z.id}
                className={`rounded-2xl border-2 p-4 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  active
                    ? 'border-sky-500 bg-sky-50'
                    : unlocked
                    ? 'border-slate-200 bg-white hover:border-sky-300'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div className="space-y-1 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-xs font-extrabold text-white px-2.5 py-0.5 rounded-full ${z.badgeColor}`}>
                      Zona {idx + 1}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                      {z.recommended}
                    </span>
                    {active && (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        Sedang Aktif
                      </span>
                    )}
                  </div>
                  <h4 className="font-extrabold text-base text-slate-900">{z.name}</h4>
                  <p className="text-xs font-semibold text-sky-700">{z.subtitle}</p>
                  <p className="text-xs text-slate-600">{z.description}</p>
                </div>

                <div className="shrink-0 flex items-center">
                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => {
                        onSelectZone(z.id);
                        onClose();
                      }}
                      className={`px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-1.5 ${
                        active
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-900 hover:bg-sky-600 text-white'
                      }`}
                    >
                      {MapPin && <MapPin className="w-4 h-4" />}
                      {active ? 'Lanjut Memancing' : 'Berlayar ke Sini'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={coins < z.unlockCost}
                      onClick={() => onUnlockZone(z)}
                      className={`px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-1.5 ${
                        coins >= z.unlockCost
                          ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-md'
                          : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {Lock && <Lock className="w-4 h-4" />}
                      Buka ({z.unlockCost} Koin)
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {unlockedZones.length < zones.length && (
            <div className="pt-2 flex items-center justify-between border-t border-slate-200">
              <span className="text-xs text-slate-500">
                Ingin langsung mencoba semua materi atau demo kelas?
              </span>
              <button
                type="button"
                onClick={onUnlockAllFree}
                className="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-300 text-xs font-bold flex items-center gap-1.5"
              >
                {Unlock && <Unlock className="w-3.5 h-3.5" />}
                Buka Semua Zona (Mode Latihan)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // 3. MODAL TOKO ALAT PANCING
  const ShopModal = ({ items, upgrades, coins, onBuy, onClose }) => (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border-2 border-amber-300 overflow-hidden my-auto">
        <div className="bg-gradient-to-r from-amber-500 to-yellow-600 text-white px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {ShoppingBag && <ShoppingBag className="w-6 h-6" />}
            <div>
              <h3 className="font-extrabold text-lg">Toko Perlengkapan Nelayan</h3>
              <p className="text-xs text-amber-100">Koin kamu saat ini: <strong>{coins} Koin</strong></p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/20">
            {X && <X className="w-5 h-5" />}
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-3">
          {items.map((item) => {
            const owned = Boolean(upgrades[item.id]);
            const IconComp = window.LucideReact && window.LucideReact[item.icon];
            return (
              <div
                key={item.id}
                className={`rounded-2xl border-2 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  owned ? 'border-emerald-300 bg-emerald-50/70' : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-3 rounded-xl ${owned ? 'bg-emerald-500 text-white' : 'bg-amber-100 text-amber-700'}`}>
                    {IconComp ? <IconComp className="w-6 h-6" /> : '★'}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900">{item.name}</h4>
                    <p className="text-xs text-slate-600 mt-0.5">{item.description}</p>
                  </div>
                </div>
                <div className="shrink-0">
                  {owned ? (
                    <span className="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center gap-1 border border-emerald-300">
                      {Check && <Check className="w-4 h-4" />} Sudah Dimiliki
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={coins < item.price}
                      onClick={() => onBuy(item)}
                      className={`px-4 py-2 rounded-xl font-bold text-sm ${
                        coins >= item.price
                          ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-md'
                          : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      Beli ({item.price} Koin)
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  // 4. BUKU KOLEKSI IKAN (ENSIKLOPEDIA)
  const EncyclopediaModal = ({ speciesList, caughtCounts, onClose }) => {
    const totalCaughtTypes = speciesList.filter((s) => (caughtCounts[s.id] || 0) > 0).length;
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto">
        <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border-2 border-teal-300 overflow-hidden my-auto">
          <div className="bg-gradient-to-r from-teal-600 to-emerald-700 text-white px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {BookOpen && <BookOpen className="w-6 h-6" />}
              <div>
                <h3 className="font-extrabold text-lg">Buku Koleksi Ikan &amp; Harta Aljabar</h3>
                <p className="text-xs text-teal-100">
                  Terkoleksi: <strong>{totalCaughtTypes} / {speciesList.length}</strong> spesies
                </p>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/20">
              {X && <X className="w-5 h-5" />}
            </button>
          </div>

          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[72vh] overflow-y-auto">
            {speciesList.map((sp) => {
              const count = caughtCounts[sp.id] || 0;
              const discovered = count > 0;
              return (
                <div
                  key={sp.id}
                  className={`rounded-xl border-2 p-3.5 transition ${
                    discovered ? 'border-teal-200 bg-white shadow-sm' : 'border-slate-200 bg-slate-50 opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        sp.rarity === 'Legendaris'
                          ? 'bg-amber-100 text-amber-800'
                          : sp.rarity === 'Epik'
                          ? 'bg-purple-100 text-purple-800'
                          : sp.rarity === 'Harta'
                          ? 'bg-yellow-100 text-yellow-800'
                          : sp.rarity === 'Langka'
                          ? 'bg-sky-100 text-sky-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {sp.rarity}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      {discovered ? `Ditangkap: ${count}×` : 'Belum Ditangkap'}
                    </span>
                  </div>

                  {/* Ikon visual sederhana */}
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center font-extrabold text-white text-lg shadow-inner shrink-0"
                      style={{ backgroundColor: discovered ? sp.color : '#94a3b8' }}
                    >
                      {discovered ? (sp.type === 'chest' ? '📦' : sp.type === 'jelly' ? '🪼' : '🐟') : '?'}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">
                        {discovered ? sp.name : 'Spesies Misterius'}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        {sp.zone === 'zone1' ? 'Zona 1: Dermaga' : sp.zone === 'zone2' ? 'Zona 2: Lautan' : 'Zona 3: Palung'}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {discovered ? sp.fact : 'Tangkap spesies ini di zonanya untuk membuka catatan ensiklopedia!'}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // 5. RAPOR & EVALUASI AKHIR
  const ReportCardModal = ({ stats, coins, xp, onResetStats, onClose }) => {
    const competencies = [
      { id: 'zone1', title: 'Kompetensi 1: Pola Tiles & Ekspresi Aljabar', desc: 'Menyatakan pola ubin hitam-merah, n-frame, dan soal cerita.' },
      { id: 'zone2', title: 'Kompetensi 2: Operasi Aljabar (+, -, ×, ÷)', desc: 'Zero-pair, penjumlahan/pengurangan, dan Edge Pieces Model Luas.' },
      { id: 'zone3', title: 'Kompetensi 3: Pecahan Bentuk Aljabar', desc: 'Penyederhanaan faktor, penyamaan penyebut, perkalian & pembagian.' }
    ];

    const totalCorrect = Object.values(stats).reduce((acc, s) => acc + s.correct, 0);
    const totalAttempts = Object.values(stats).reduce((acc, s) => acc + s.attempts, 0);
    const overallAcc = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

    const getPredicate = (acc, att) => {
      if (att === 0) return { label: 'Belum Diuji', badge: 'bg-slate-200 text-slate-700', bar: 'bg-slate-300' };
      if (acc >= 80) return { label: 'Sangat Menguasai', badge: 'bg-emerald-100 text-emerald-800', bar: 'bg-emerald-500' };
      if (acc >= 60) return { label: 'Berkembang Baik', badge: 'bg-sky-100 text-sky-800', bar: 'bg-sky-500' };
      return { label: 'Perlu Latihan Lagi', badge: 'bg-amber-100 text-amber-800', bar: 'bg-amber-500' };
    };

    return (
      <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto">
        <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border-2 border-indigo-300 overflow-hidden my-auto">
          <div className="bg-gradient-to-r from-indigo-700 to-purple-800 text-white px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {BarChart3 && <BarChart3 className="w-6 h-6 text-amber-300" />}
              <div>
                <h3 className="font-extrabold text-lg">Rapor &amp; Evaluasi Belajar Aljabar</h3>
                <p className="text-xs text-indigo-200">Ringkasan akurasi dan penguasaan 3 kompetensi utama</p>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/20">
              {X && <X className="w-5 h-5" />}
            </button>
          </div>

          <div className="p-5 space-y-4">
            {/* Ringkasan Skor Umum */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-3">
                <div className="text-xs font-bold text-indigo-600">Akurasi Total</div>
                <div className="text-2xl font-extrabold text-indigo-900 mt-0.5">{overallAcc}%</div>
                <div className="text-[11px] text-slate-500">{totalCorrect} benar / {totalAttempts} coba</div>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                <div className="text-xs font-bold text-amber-700">Total Poin XP</div>
                <div className="text-2xl font-extrabold text-amber-900 mt-0.5">{xp} XP</div>
                <div className="text-[11px] text-slate-500">Level {Math.floor(xp / 100) + 1}</div>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                <div className="text-xs font-bold text-emerald-700">Koin Terkumpul</div>
                <div className="text-2xl font-extrabold text-emerald-900 mt-0.5">{coins}</div>
                <div className="text-[11px] text-slate-500">Siap dibelanjakan</div>
              </div>
            </div>

            {/* Rincian 3 Kompetensi */}
            <div className="space-y-3">
              {competencies.map((comp) => {
                const st = stats[comp.id] || { correct: 0, attempts: 0, hints: 0 };
                const acc = st.attempts > 0 ? Math.round((st.correct / st.attempts) * 100) : 0;
                const pred = getPredicate(acc, st.attempts);
                return (
                  <div key={comp.id} className="border border-slate-200 rounded-xl p-3.5 bg-slate-50">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="font-bold text-sm text-slate-900">{comp.title}</h4>
                      <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${pred.badge}`}>
                        {pred.label}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mb-2">{comp.desc}</p>
                    <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden mb-1.5">
                      <div className={`h-full transition-all duration-500 ${pred.bar}`} style={{ width: `${acc}%` }} />
                    </div>
                    <div className="flex justify-between text-[11px] font-semibold text-slate-600">
                      <span>Akurasi: {acc}% ({st.correct}/{st.attempts})</span>
                      <span>Bantuan Visual digunakan: {st.hints}×</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Rekomendasi Pedagogis */}
            <div className="bg-sky-50 border border-sky-200 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-sky-900">
              {Award && <Award className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />}
              <div>
                <strong>Saran Belajar:</strong>{' '}
                {totalAttempts === 0
                  ? 'Ayo mulai melempar kail di Zona 1 untuk melihat perkembangan belajarmu!'
                  : overallAcc >= 80
                  ? 'Hebat! Pemahaman visual Algebra Pieces kamu sangat kuat. Coba tantang dirimu di Palung Pecahan Aljabar!'
                  : 'Manfaatkan "Meja Ubin Aljabar" di pojok layar untuk menyusun ubin positif/negatif dan menghapus Zero-Pair sebelum menjawab!'}
              </div>
            </div>

            <div className="flex justify-between items-center pt-1">
              <button
                type="button"
                onClick={onResetStats}
                className="text-xs font-semibold text-rose-600 hover:underline"
              >
                Reset Data Rapor
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm"
              >
                Tutup Rapor
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return {
    SandboxModal,
    ZoneMapModal,
    ShopModal,
    EncyclopediaModal,
    ReportCardModal
  };
})();

window.ModalsAndSandbox = ModalsAndSandbox;
