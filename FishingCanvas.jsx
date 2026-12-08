// Kanvas Laut 2D & Mekanik Memancing (HTML5 Canvas)
const FishingCanvas = (() => {
  const { useEffect, useRef, useState } = React;
  const { Anchor, ArrowLeft, ArrowRight, ArrowUp, ArrowDown } = window.LucideReact || {};

  const FishingCanvasView = ({
    zone,
    upgrades,
    fishingState, // 'idle' | 'casting' | 'hooked' | 'reeling' | 'escaped'
    setFishingState,
    onHookEntity,
    disabledModal
  }) => {
    const canvasRef = useRef(null);
    const stateRef = useRef({
      boatX: 0.5, // proporsi 0.15 - 0.85
      hookDepth: 0, // 0 (di permukaan) hingga 1 (dasar laut)
      hookDir: 1, // 1 turun, -1 naik
      targetBoatX: null,
      keys: { left: false, right: false, up: false, down: false },
      entities: [],
      bubbles: [],
      particles: [],
      caughtEntity: null,
      time: 0
    });

    const [hintMessage, setHintMessage] = useState('Tekan "Lempar Kail" atau Spasi untuk memancing!');

    // Inisialisasi entitas laut saat zona berubah
    useEffect(() => {
      const zoneSpecies = window.GameData.FISH_SPECIES.filter((f) => f.zone === zone.id);
      const zoneQuestions = window.GameData.QUESTIONS[zone.id] || [];
      const spawned = [];

      for (let i = 0; i < 7; i++) {
        const sp = zoneSpecies[i % zoneSpecies.length];
        const q = zoneQuestions[i % zoneQuestions.length];
        const isChest = sp.type === 'chest';
        spawned.push({
          uid: `${zone.id}_${i}_${Date.now()}`,
          species: sp,
          question: q,
          x: 0.1 + Math.random() * 0.8,
          y: isChest ? 0.88 + Math.random() * 0.04 : 0.28 + (i / 6) * 0.52,
          vx: isChest ? 0.00018 * (i % 2 === 0 ? 1 : -1) : (0.0007 + Math.random() * 0.0007) * (i % 2 === 0 ? 1 : -1),
          phase: Math.random() * Math.PI * 2,
          size: isChest ? 28 : sp.rarity === 'Epik' || sp.rarity === 'Legendaris' ? 26 : 21
        });
      }
      stateRef.current.entities = spawned;
      stateRef.current.hookDepth = 0;
      stateRef.current.caughtEntity = null;
      stateRef.current.bubbles = Array.from({ length: 22 }, () => ({
        x: Math.random(),
        y: 0.25 + Math.random() * 0.72,
        r: 2 + Math.random() * 4,
        speed: 0.0005 + Math.random() * 0.0008
      }));
    }, [zone.id]);

    // Update pesan instruksi sesuai status
    useEffect(() => {
      if (fishingState === 'idle') {
        setHintMessage('Gerakkan perahu (←/→) lalu tekan "Lempar Kail" atau tombol Spasi!');
      } else if (fishingState === 'casting') {
        setHintMessage('Kail meluncur ke kedalaman... Arahkan kail menyentuh ikan atau peti harta!');
      } else if (fishingState === 'hooked') {
        setHintMessage('Ikan tersangkut! Jawab tantangan aljabar untuk menariknya!');
      } else if (fishingState === 'reeling') {
        setHintMessage('Berhasil! Ikan ditarik ke perahu!');
      }
    }, [fishingState]);

    // Kontrol keyboard (Spasi, Panah, WASD)
    useEffect(() => {
      const onKeyDown = (e) => {
        if (disabledModal) return;
        const st = stateRef.current;
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') st.keys.left = true;
        if (e.code === 'ArrowRight' || e.code === 'KeyD') st.keys.right = true;
        if (e.code === 'ArrowUp' || e.code === 'KeyW') st.keys.up = true;
        if (e.code === 'ArrowDown' || e.code === 'KeyS') st.keys.down = true;
        if (e.code === 'Space') {
          e.preventDefault();
          triggerCastOrReel();
        }
      };
      const onKeyUp = (e) => {
        const st = stateRef.current;
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') st.keys.left = false;
        if (e.code === 'ArrowRight' || e.code === 'KeyD') st.keys.right = false;
        if (e.code === 'ArrowUp' || e.code === 'KeyW') st.keys.up = false;
        if (e.code === 'ArrowDown' || e.code === 'KeyS') st.keys.down = false;
      };
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);
      return () => {
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
      };
    });

    const triggerCastOrReel = () => {
      if (disabledModal) return;
      if (fishingState === 'idle') {
        if (window.SoundFX) window.SoundFX.cast();
        stateRef.current.hookDepth = 0.04;
        stateRef.current.hookDir = 1;
        setFishingState('casting');
      } else if (fishingState === 'casting') {
        // Tarik kembali kail
        if (window.SoundFX) window.SoundFX.reel();
        stateRef.current.hookDir = -1;
      }
    };

    // Efek animasi saat ikan berhasil ditarik atau lepas
    useEffect(() => {
      const st = stateRef.current;
      if (fishingState === 'reeling' && st.caughtEntity) {
        // Spawn partikel emas
        for (let i = 0; i < 18; i++) {
          st.particles.push({
            x: st.boatX,
            y: 0.22,
            vx: (Math.random() - 0.5) * 0.015,
            vy: -0.006 - Math.random() * 0.01,
            life: 1,
            color: i % 2 === 0 ? '#facc15' : '#38bdf8'
          });
        }
        const timer = setTimeout(() => {
          // Respawn ikan baru menggantikan yang tertangkap
          const zoneSpecies = window.GameData.FISH_SPECIES.filter((f) => f.zone === zone.id);
          const zoneQuestions = window.GameData.QUESTIONS[zone.id] || [];
          const sp = zoneSpecies[Math.floor(Math.random() * zoneSpecies.length)];
          const q = zoneQuestions[Math.floor(Math.random() * zoneQuestions.length)];
          const isChest = sp.type === 'chest';
          st.entities = st.entities.map((ent) =>
            ent.uid === st.caughtEntity.uid
              ? {
                  uid: `${zone.id}_${Date.now()}_${Math.random()}`,
                  species: sp,
                  question: q,
                  x: Math.random() > 0.5 ? 0.05 : 0.95,
                  y: isChest ? 0.89 : 0.28 + Math.random() * 0.52,
                  vx: (isChest ? 0.0002 : 0.0008 + Math.random() * 0.0006) * (Math.random() > 0.5 ? 1 : -1),
                  phase: Math.random() * Math.PI * 2,
                  size: isChest ? 28 : 22
                }
              : ent
          );
          st.caughtEntity = null;
          st.hookDepth = 0;
          setFishingState('idle');
        }, 700);
        return () => clearTimeout(timer);
      }
      if (fishingState === 'escaped') {
        const timer = setTimeout(() => {
          st.caughtEntity = null;
          st.hookDepth = 0;
          setFishingState('idle');
        }, 450);
        return () => clearTimeout(timer);
      }
    }, [fishingState, zone.id]);

    // Main Canvas Render & Physics Loop
    useEffect(() => {
      let animId;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');

      const speedMult = upgrades.fast_rod ? 1.55 : 1.0;

      const render = () => {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(320, Math.floor(rect.width));
        const h = Math.max(280, Math.floor(rect.height));
        if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
          canvas.width = w * dpr;
          canvas.height = h * dpr;
        }
        ctx.save();
        ctx.scale(dpr, dpr);

        const st = stateRef.current;
        st.time += 0.025;
        const waterSurfaceY = h * 0.22;

        // Gerak perahu
        if (!disabledModal && (fishingState === 'idle' || fishingState === 'casting')) {
          if (st.keys.left) st.boatX -= 0.006 * speedMult;
          if (st.keys.right) st.boatX += 0.006 * speedMult;
          if (st.targetBoatX !== null) {
            const dx = st.targetBoatX - st.boatX;
            if (Math.abs(dx) < 0.01) {
              st.targetBoatX = null;
            } else {
              st.boatX += Math.sign(dx) * 0.007 * speedMult;
            }
          }
          st.boatX = Math.max(0.12, Math.min(0.88, st.boatX));
        }

        // Gerak kail saat casting
        if (fishingState === 'casting' && !disabledModal) {
          if (st.keys.up) st.hookDepth -= 0.007 * speedMult;
          else if (st.keys.down) st.hookDepth += 0.007 * speedMult;
          else st.hookDepth += 0.0045 * st.hookDir * speedMult;

          if (st.hookDepth >= 0.92) {
            st.hookDepth = 0.92;
            st.hookDir = -1;
          }
          if (st.hookDepth <= 0.02 && st.hookDir === -1) {
            st.hookDepth = 0;
            setFishingState('idle');
          }
        } else if (fishingState === 'reeling') {
          st.hookDepth = Math.max(0, st.hookDepth - 0.03);
        }

        // 1. Gambar Langit
        const skyGrad = ctx.createLinearGradient(0, 0, 0, waterSurfaceY);
        if (zone.id === 'zone1') {
          skyGrad.addColorStop(0, '#bae6fd');
          skyGrad.addColorStop(1, '#e0f2fe');
        } else if (zone.id === 'zone2') {
          skyGrad.addColorStop(0, '#7dd3fc');
          skyGrad.addColorStop(1, '#bae6fd');
        } else {
          skyGrad.addColorStop(0, '#1e1b4b');
          skyGrad.addColorStop(1, '#312e81');
        }
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, waterSurfaceY + 12);

        // Matahari / Bulan
        ctx.beginPath();
        ctx.arc(w * 0.86, h * 0.09, 20, 0, Math.PI * 2);
        ctx.fillStyle = zone.id === 'zone3' ? '#e2e8f0' : '#fde047';
        ctx.fill();

        // Awan lembut
        ctx.fillStyle = zone.id === 'zone3' ? 'rgba(148, 163, 184, 0.18)' : 'rgba(255, 255, 255, 0.75)';
        const cloudOffset = (st.time * 4) % (w + 140);
        [0.2, 0.6].forEach((cx, idx) => {
          const x = ((w * cx + cloudOffset) % (w + 120)) - 60;
          const y = h * (0.06 + idx * 0.04);
          ctx.beginPath();
          ctx.arc(x, y, 14, 0, Math.PI * 2);
          ctx.arc(x + 16, y - 4, 17, 0, Math.PI * 2);
          ctx.arc(x + 32, y, 13, 0, Math.PI * 2);
          ctx.fill();
        });

        // 2. Gambar Lautan (Gradasi & Gelombang)
        const seaGrad = ctx.createLinearGradient(0, waterSurfaceY, 0, h);
        seaGrad.addColorStop(0, zone.bgTop);
        seaGrad.addColorStop(1, zone.bgBottom);
        ctx.fillStyle = seaGrad;
        ctx.beginPath();
        ctx.moveTo(0, waterSurfaceY);
        for (let px = 0; px <= w; px += 16) {
          const waveY = waterSurfaceY + Math.sin(px * 0.025 + st.time * 1.8) * 4;
          ctx.lineTo(px, waveY);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        // Sinar matahari dalam air (Zona 1 & 2)
        if (zone.id !== 'zone3') {
          ctx.save();
          ctx.fillStyle = 'rgba(255,255,255,0.07)';
          for (let r = 0; r < 4; r++) {
            const rx = w * (0.18 + r * 0.22);
            ctx.beginPath();
            ctx.moveTo(rx, waterSurfaceY);
            ctx.lineTo(rx + 45, waterSurfaceY);
            ctx.lineTo(rx + 120, h);
            ctx.lineTo(rx - 25, h);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        }

        // Dasar Laut & Rumput Laut / Karang
        ctx.fillStyle = zone.id === 'zone3' ? '#022c22' : '#d97706';
        ctx.beginPath();
        ctx.moveTo(0, h - 18);
        for (let px = 0; px <= w; px += 30) {
          ctx.lineTo(px, h - 18 + Math.sin(px * 0.03) * 5);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        // Rumput laut bergoyang
        for (let k = 0; k < 9; k++) {
          const kx = w * (0.06 + k * 0.11);
          const sway = Math.sin(st.time * 1.4 + k) * 8;
          ctx.strokeStyle = zone.id === 'zone3' ? '#14b8a6' : '#16a34a';
          ctx.lineWidth = 5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(kx, h - 12);
          ctx.quadraticCurveTo(kx + sway, h - 42, kx - sway * 0.5, h - 68);
          ctx.stroke();
        }

        // Gelembung udara
        st.bubbles.forEach((b) => {
          b.y -= b.speed;
          if (b.y < 0.24) {
            b.y = 0.94;
            b.x = Math.random();
          }
          ctx.beginPath();
          ctx.arc(b.x * w, b.y * h, b.r, 0, Math.PI * 2);
          ctx.fillStyle = zone.id === 'zone3' ? 'rgba(94, 234, 212, 0.35)' : 'rgba(255, 255, 255, 0.35)';
          ctx.fill();
        });

        // Posisi Perahu & Kail
        const bx = st.boatX * w;
        const by = waterSurfaceY + Math.sin(bx * 0.025 + st.time * 1.8) * 4;
        const rodTipX = bx + 34;
        const rodTipY = by - 36;
        const hookX = rodTipX;
        const maxHookY = h - 28;
        const hookY = st.hookDepth === 0 ? rodTipY + 26 : waterSurfaceY + st.hookDepth * (maxHookY - waterSurfaceY);

        // Gambar Perahu & Karakter Pemancing
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(Math.cos(bx * 0.025 + st.time * 1.8) * 0.04);
        // Badan perahu
        ctx.fillStyle = '#92400e';
        ctx.beginPath();
        ctx.moveTo(-42, -6);
        ctx.lineTo(44, -6);
        ctx.lineTo(32, 12);
        ctx.lineTo(-32, 12);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(-38, -9, 76, 4);
        // Pemancing kecil
        ctx.fillStyle = '#0ea5e9';
        ctx.fillRect(-10, -28, 16, 20);
        ctx.beginPath();
        ctx.arc(-2, -35, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#fde68a';
        ctx.fill();
        // Topi pemancing
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(-2, -38, 8, Math.PI, 0);
        ctx.fill();
        ctx.fillRect(-12, -39, 20, 3);
        // Joran
        ctx.strokeStyle = upgrades.fast_rod ? '#facc15' : '#451a03';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(4, -18);
        ctx.lineTo(34, -36);
        ctx.stroke();
        ctx.restore();

        // Gambar Senar & Kail
        ctx.strokeStyle = upgrades.golden_bait ? '#fde047' : '#f8fafc';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(rodTipX, rodTipY);
        ctx.lineTo(hookX, hookY);
        ctx.stroke();

        // Mata Kail + Umpan
        ctx.save();
        ctx.translate(hookX, hookY);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 4, 6, 0, Math.PI);
        ctx.stroke();
        if (upgrades.golden_bait) {
          ctx.beginPath();
          ctx.arc(0, 2, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = '#facc15';
          ctx.fill();
        }
        ctx.restore();

        // 3. Gambar & Update Entitas Laut (Ikan, Ubur-ubur, Peti)
        st.entities.forEach((ent) => {
          const isHookedOne = st.caughtEntity && st.caughtEntity.uid === ent.uid;
          if (!isHookedOne && fishingState !== 'hooked') {
            ent.x += ent.vx;
            if (ent.x > 0.94) {
              ent.x = 0.94;
              ent.vx = -Math.abs(ent.vx);
            } else if (ent.x < 0.06) {
              ent.x = 0.06;
              ent.vx = Math.abs(ent.vx);
            }
          }

          const ex = isHookedOne ? hookX : ent.x * w;
          const ey = isHookedOne ? hookY + 12 : ent.y * h + Math.sin(st.time * 2 + ent.phase) * 4;

          // Deteksi tabrakan kail dengan ikan saat casting
          if (fishingState === 'casting' && !disabledModal && !st.caughtEntity) {
            const dist = Math.hypot(ex - hookX, ey - hookY);
            if (dist < ent.size + 12) {
              st.caughtEntity = ent;
              if (window.SoundFX) window.SoundFX.bite();
              // Cipratan partikel
              for (let p = 0; p < 10; p++) {
                st.particles.push({
                  x: hookX / w,
                  y: hookY / h,
                  vx: (Math.random() - 0.5) * 0.01,
                  vy: (Math.random() - 0.5) * 0.01,
                  life: 0.9,
                  color: '#ffffff'
                });
              }
              onHookEntity(ent);
            }
          }

          // Gambar Bentuk Spesies
          ctx.save();
          ctx.translate(ex, ey);
          const dir = ent.vx >= 0 ? 1 : -1;

          if (ent.species.type === 'chest') {
            // Peti Harta Karun
            const cw = 36;
            const ch = 26;
            if (upgrades.math_radar) {
              ctx.shadowColor = '#facc15';
              ctx.shadowBlur = 14;
            }
            ctx.fillStyle = ent.species.color;
            ctx.fillRect(-cw / 2, -ch / 2, cw, ch);
            ctx.fillStyle = '#fde047';
            ctx.fillRect(-cw / 2, -3, cw, 5);
            ctx.strokeStyle = '#78350f';
            ctx.lineWidth = 2;
            ctx.strokeRect(-cw / 2, -ch / 2, cw, ch);
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.arc(0, 1, 3.5, 0, Math.PI * 2);
            ctx.fill();
          } else if (ent.species.type === 'jelly') {
            // Ubur-ubur
            ctx.fillStyle = ent.species.color;
            ctx.beginPath();
            ctx.arc(0, -2, 16, Math.PI, 0);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = ent.species.accent;
            ctx.lineWidth = 2;
            for (let t = -10; t <= 10; t += 7) {
              ctx.beginPath();
              ctx.moveTo(t, -2);
              ctx.quadraticCurveTo(t + Math.sin(st.time * 4 + t) * 4, 10, t, 20);
              ctx.stroke();
            }
          } else {
            // Ikan (termasuk anglerfish)
            ctx.scale(dir, 1);
            // Ekor
            ctx.fillStyle = ent.species.accent;
            ctx.beginPath();
            ctx.moveTo(-16, 0);
            ctx.lineTo(-27, -10);
            ctx.lineTo(-27, 10);
            ctx.closePath();
            ctx.fill();
            // Badan
            ctx.fillStyle = ent.species.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, 20, 13, 0, 0, Math.PI * 2);
            ctx.fill();
            // Garis aksen
            ctx.fillStyle = ent.species.accent;
            ctx.fillRect(-4, -11, 5, 22);
            // Mata
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(10, -3, 3.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(11.5, -3, 1.8, 0, Math.PI * 2);
            ctx.fill();
            // Lentera untuk anglerfish
            if (ent.species.type === 'angler') {
              ctx.strokeStyle = '#99f6e4';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(10, -10);
              ctx.quadraticCurveTo(20, -22, 24, -10);
              ctx.stroke();
              ctx.beginPath();
              ctx.arc(24, -10, 4.5, 0, Math.PI * 2);
              ctx.fillStyle = '#fde047';
              ctx.shadowColor = '#fde047';
              ctx.shadowBlur = 12;
              ctx.fill();
            }
          }
          ctx.restore();

          // Label Soal Aljabar di atas ikan/peti
          const badgeText = upgrades.math_radar
            ? `${ent.question.topic} (${ent.question.difficulty})`
            : ent.question.badgeLabel;
          ctx.font = '700 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          const tw = ctx.measureText(badgeText).width + 12;
          const bxPill = ex - tw / 2;
          const byPill = ey - ent.size - 18;
          ctx.fillStyle = isHookedOne ? '#f59e0b' : 'rgba(15, 23, 42, 0.78)';
          ctx.beginPath();
          ctx.roundRect(bxPill, byPill, tw, 17, 6);
          ctx.fill();
          ctx.strokeStyle = upgrades.math_radar ? '#fde047' : 'rgba(255,255,255,0.28)';
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.fillText(badgeText, ex, byPill + 12);
        });

        // 4. Partikel
        st.particles = st.particles.filter((p) => p.life > 0.05);
        st.particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.03;
          ctx.globalAlpha = p.life;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        });

        ctx.restore();
        animId = requestAnimationFrame(render);
      };

      animId = requestAnimationFrame(render);
      return () => cancelAnimationFrame(animId);
    }, [zone.id, upgrades, fishingState, disabledModal]);

    // Klik/Tap di kanvas untuk mengarahkan perahu atau lempar kail
    const handleCanvasClick = (e) => {
      if (disabledModal) return;
      const rect = canvasRef.current.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      stateRef.current.targetBoatX = Math.max(0.12, Math.min(0.88, relX));
      if (relY > 0.24 && fishingState === 'idle') {
        if (window.SoundFX) window.SoundFX.splash();
        stateRef.current.hookDepth = 0.05;
        stateRef.current.hookDir = 1;
        setFishingState('casting');
      }
    };

    const holdKey = (key, val) => {
      stateRef.current.keys[key] = val;
    };

    return (
      <div className="relative w-full h-full flex flex-col rounded-2xl overflow-hidden shadow-xl border-2 border-white/40 bg-sky-900">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          className="w-full flex-1 min-h-[340px] sm:min-h-[420px] cursor-crosshair touch-none"
        />

        {/* Bar Kontrol Bawah di atas Laut */}
        <div className="bg-slate-900/90 backdrop-blur-md text-white px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/15">
          {/* Tombol Gerak Sentuh/Klik */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onMouseDown={() => holdKey('left', true)}
              onMouseUp={() => holdKey('left', false)}
              onMouseLeave={() => holdKey('left', false)}
              onTouchStart={() => holdKey('left', true)}
              onTouchEnd={() => holdKey('left', false)}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-sky-600 border border-slate-600"
              title="Geser Perahu ke Kiri"
            >
              {ArrowLeft ? <ArrowLeft className="w-4 h-4" /> : '←'}
            </button>
            <button
              type="button"
              onMouseDown={() => holdKey('right', true)}
              onMouseUp={() => holdKey('right', false)}
              onMouseLeave={() => holdKey('right', false)}
              onTouchStart={() => holdKey('right', true)}
              onTouchEnd={() => holdKey('right', false)}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-sky-600 border border-slate-600"
              title="Geser Perahu ke Kanan"
            >
              {ArrowRight ? <ArrowRight className="w-4 h-4" /> : '→'}
            </button>
            {fishingState === 'casting' && (
              <>
                <button
                  type="button"
                  onMouseDown={() => holdKey('up', true)}
                  onMouseUp={() => holdKey('up', false)}
                  onTouchStart={() => holdKey('up', true)}
                  onTouchEnd={() => holdKey('up', false)}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600"
                  title="Naikkan Kail"
                >
                  {ArrowUp ? <ArrowUp className="w-4 h-4" /> : '↑'}
                </button>
                <button
                  type="button"
                  onMouseDown={() => holdKey('down', true)}
                  onMouseUp={() => holdKey('down', false)}
                  onTouchStart={() => holdKey('down', true)}
                  onTouchEnd={() => holdKey('down', false)}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600"
                  title="Turunkan Kail"
                >
                  {ArrowDown ? <ArrowDown className="w-4 h-4" /> : '↓'}
                </button>
              </>
            )}
          </div>

          <p className="text-xs sm:text-sm text-sky-100 font-medium text-center flex-1 px-2">
            {hintMessage}
          </p>

          <button
            type="button"
            onClick={triggerCastOrReel}
            disabled={fishingState === 'hooked' || fishingState === 'reeling'}
            className={`px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg transition-all ${
              fishingState === 'idle'
                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 hover:scale-105 active:scale-95'
                : fishingState === 'casting'
                ? 'bg-sky-500 hover:bg-sky-400 text-white'
                : 'bg-slate-700 text-slate-400 cursor-not-allowed'
            }`}
          >
            {Anchor && <Anchor className="w-4 h-4" />}
            {fishingState === 'idle' ? 'Lempar Kail' : fishingState === 'casting' ? 'Tarik Kail' : 'Tersangkut!'}
          </button>
        </div>
      </div>
    );
  };

  return { FishingCanvasView };
})();

window.FishingCanvas = FishingCanvas;
