import React, { useEffect, useMemo, useState } from 'react';

const STORE = 'aljabar-fishing-save-v1';
const blankStats = () => Object.fromEntries(['zone1','zone2','zone3'].map(id => [id,{correct:0,attempts:0,hints:0}]));
const freshSave = () => ({currentZoneId:'zone1',unlockedZones:['zone1'],coins:0,xp:0,upgrades:{},caughtCounts:{},stats:blankStats()});

export default function App(){
  const [save,setSave] = useState(()=>{try{return {...freshSave(),...JSON.parse(localStorage.getItem(STORE)||'{}')};}catch{return freshSave();}});
  const [fishingState,setFishingState] = useState('idle');
  const [challenge,setChallenge] = useState(null);
  const [modal,setModal] = useState('');
  const [toast,setToast] = useState('');
  useEffect(()=>{localStorage.setItem(STORE,JSON.stringify(save));},[save]);
  useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(''),2600);return()=>clearTimeout(id);},[toast]);

  const zones=window.GameData.ZONES;
  const zone=useMemo(()=>zones.find(z=>z.id===save.currentZoneId)||zones[0],[zones,save.currentZoneId]);
  const Icon=window.LucideReact;
  const {FishingCanvasView}=window.FishingCanvas;
  const {ChallengeModalView}=window.ChallengeModal;
  const Parts=window.ModalsAndSandbox;
  const recordAttempt=(q,correct,hint)=>setSave(p=>{const s=p.stats[p.currentZoneId]||{correct:0,attempts:0,hints:0};return {...p,stats:{...p.stats,[p.currentZoneId]:{correct:s.correct+(correct?1:0),attempts:s.attempts+1,hints:s.hints+(hint?1:0)}}};});
  const onSuccess=(entity,hint)=>{
    const mult=save.upgrades.golden_bait?2:1, coins=entity.species.coins*mult, xp=entity.species.xp*mult;
    setSave(p=>{const total=p.coins+coins,unlocked=[...p.unlockedZones];if(total>=40&&!unlocked.includes('zone2'))unlocked.push('zone2');if(total>=80&&!unlocked.includes('zone3'))unlocked.push('zone3');return {...p,coins:total,xp:p.xp+xp,unlockedZones:unlocked,caughtCounts:{...p.caughtCounts,[entity.species.id]:(p.caughtCounts[entity.species.id]||0)+1}};});
    setChallenge(null);setFishingState('reeling');setToast(`Berhasil! +${coins} koin · +${xp} XP${hint?' · Bantuan digunakan':''}`);setTimeout(()=>setFishingState('idle'),900);
  };
  const buyItem=item=>{if(save.upgrades[item.id]||save.coins<item.price){setToast('Koin belum cukup atau item sudah dimiliki.');return;}setSave(p=>({...p,coins:p.coins-item.price,upgrades:{...p.upgrades,[item.id]:true}}));setToast(`${item.name} berhasil dibeli!`);};
  const unlockZone=z=>{if(save.coins<z.unlockCost)return;setSave(p=>({...p,coins:p.coins-z.unlockCost,unlockedZones:[...p.unlockedZones,z.id]}));};
  const resetProgress=()=>{if(confirm('Hapus seluruh progres permainan?')){setSave(freshSave());setModal('');}};
  const totalAttempts=Object.values(save.stats).reduce((n,s)=>n+s.attempts,0);
  const totalCorrect=Object.values(save.stats).reduce((n,s)=>n+s.correct,0);

  return <main className="min-h-screen bg-gradient-to-b from-sky-100 via-cyan-50 to-blue-100">
    <header className="sticky top-0 z-30 border-b border-sky-200 bg-white/90 shadow-sm backdrop-blur"><div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-3 sm:px-5">
      <div className="flex items-center gap-3"><div className="rounded-xl bg-sky-700 p-2 text-white"><Icon.Fish className="h-6 w-6"/></div><div><h1 className="text-lg font-black text-sky-950 sm:text-xl">ALJABAR FISHING</h1><p className="hidden text-xs text-sky-700 sm:block">Petualangan Memancing Aljabar</p></div></div>
      <div className="flex gap-2 text-xs font-extrabold sm:text-sm"><span className="rounded-full bg-amber-100 px-3 py-2 text-amber-800"><Icon.Coins className="mr-1 inline h-4 w-4"/>{save.coins}</span><span className="rounded-full bg-indigo-100 px-3 py-2 text-indigo-800"><Icon.Star className="mr-1 inline h-4 w-4"/>{save.xp} XP</span></div>
    </div></header>
    <div className="mx-auto max-w-7xl px-3 py-4 sm:px-5 sm:py-6">
      <section className="mb-4 flex flex-col justify-between gap-3 rounded-2xl bg-gradient-to-r from-sky-800 via-blue-800 to-indigo-900 p-4 text-white shadow-lg sm:flex-row sm:items-center sm:p-5"><div><p className="text-xs font-bold uppercase tracking-widest text-sky-200">Wilayah aktif</p><h2 className="mt-1 text-xl font-black sm:text-2xl">{zone.name}</h2><p className="mt-1 text-sm text-sky-100">{zone.subtitle}</p></div><div className="flex gap-2"><button onClick={()=>setModal('map')} className="rounded-xl bg-white/15 px-3 py-2 text-sm font-bold hover:bg-white/25"><Icon.Map className="mr-1 inline h-4 w-4"/>Peta Zona</button><button onClick={()=>setModal('shop')} className="rounded-xl bg-amber-400 px-3 py-2 text-sm font-extrabold text-amber-950 hover:bg-amber-300"><Icon.ShoppingBag className="mr-1 inline h-4 w-4"/>Toko</button></div></section>
      <section className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3"><Stat icon={<Icon.Trophy/>} label="Level" value={Math.floor(save.xp/100)+1}/><Stat icon={<Icon.Fish/>} label="Jenis koleksi" value={Object.keys(save.caughtCounts).length}/><Stat icon={<Icon.Target/>} label="Soal dijawab" value={totalAttempts}/><Stat icon={<Icon.CheckCircle2/>} label="Jawaban benar" value={totalCorrect}/></section>
      <section className="mt-4 overflow-hidden rounded-2xl border border-sky-200 bg-slate-900 shadow-xl"><div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 bg-slate-800 px-4 py-3 text-white"><div><h3 className="font-extrabold">Area Memancing</h3><p className="text-xs text-slate-300">Gerakkan perahu dengan tombol panah/WASD, lalu lempar kail ke arah ikan.</p></div><span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-300">{zone.shortName}</span></div><FishingCanvasView zone={zone} upgrades={save.upgrades} fishingState={fishingState} setFishingState={setFishingState} onHookEntity={e=>{setChallenge(e);setFishingState('hooked');}} disabledModal={Boolean(challenge||modal)}/></section>
      <section className="mt-4 grid gap-3 md:grid-cols-[1.3fr_.7fr]"><div className="rounded-2xl border border-sky-200 bg-white p-4 shadow-sm"><h3 className="font-extrabold">Misi Pembelajaran</h3><p className="mt-1 text-sm text-slate-600">{zone.description}</p><div className="mt-3 grid gap-2 sm:grid-cols-3">{zones.map((z,i)=><button key={z.id} onClick={()=>setModal('map')} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left hover:border-sky-300"><span className="text-[11px] font-black uppercase text-sky-700">Zona {i+1}</span><span className="mt-1 block text-sm font-bold">{z.shortName}</span><span className="mt-1 block text-xs text-slate-500">{save.unlockedZones.includes(z.id)?'Terbuka':'Terkunci'}</span></button>)}</div></div>
      <div className="rounded-2xl border border-indigo-200 bg-white p-4 shadow-sm"><h3 className="font-extrabold">Peralatan & Aktivitas</h3><div className="mt-3 grid grid-cols-2 gap-2"><Action icon={<Icon.LayoutGrid/>} label="Meja Ubin" onClick={()=>setModal('sandbox')}/><Action icon={<Icon.BookOpen/>} label="Ensiklopedia" onClick={()=>setModal('encyclopedia')}/><Action icon={<Icon.BarChart3/>} label="Rapor Belajar" onClick={()=>setModal('report')}/><Action icon={<Icon.RotateCcw/>} label="Reset Progres" onClick={resetProgress}/></div><p className="mt-3 text-xs text-slate-500">Progres tersimpan otomatis di browser/perangkat ini.</p></div></section>
    </div>
    {challenge&&<ChallengeModalView entity={challenge} upgrades={save.upgrades} onSuccess={onSuccess} onEscape={()=>{setChallenge(null);setFishingState('idle');setToast('Ikan terlepas. Coba lagi!');}} onAttemptRecord={recordAttempt}/>}
    {modal==='map'&&<Parts.ZoneMapModal zones={zones} currentZoneId={save.currentZoneId} unlockedZones={save.unlockedZones} coins={save.coins} onSelectZone={id=>setSave(p=>({...p,currentZoneId:id}))} onUnlockZone={unlockZone} onUnlockAllFree={()=>setSave(p=>({...p,unlockedZones:zones.map(z=>z.id)}))} onClose={()=>setModal('')}/>}
    {modal==='shop'&&<Parts.ShopModal items={window.GameData.SHOP_ITEMS} upgrades={save.upgrades} coins={save.coins} onBuy={buyItem} onClose={()=>setModal('')}/>}
    {modal==='sandbox'&&<Parts.SandboxModal onClose={()=>setModal('')}/>}
    {modal==='encyclopedia'&&<Parts.EncyclopediaModal speciesList={window.GameData.FISH_SPECIES} caughtCounts={save.caughtCounts} onClose={()=>setModal('')}/>}
    {modal==='report'&&<Parts.ReportCardModal stats={save.stats} coins={save.coins} xp={save.xp} onResetStats={()=>setSave(p=>({...p,stats:blankStats()}))} onClose={()=>setModal('')}/>}
    {toast&&<div role="status" className="fixed bottom-4 left-1/2 z-[70] -translate-x-1/2 rounded-xl bg-slate-950 px-4 py-3 text-center text-sm font-bold text-white shadow-xl">{toast}</div>}
    <footer className="pb-5 text-center text-xs text-slate-500">Aljabar Fishing · Media Pembelajaran Interaktif Matematika</footer>
  </main>;
}
function Stat({icon,label,value}){return <div className="flex items-center gap-3 rounded-xl border border-sky-200 bg-white p-3 text-sky-700"><span className="[&>svg]:h-5 [&>svg]:w-5">{icon}</span><div><p className="text-[11px] font-bold">{label}</p><p className="text-xl font-black">{value}</p></div></div>}
function Action({icon,label,onClick}){return <button onClick={onClick} className="flex min-h-14 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-left text-sm font-bold text-slate-700 hover:border-sky-300 hover:bg-sky-50"><span className="text-sky-700 [&>svg]:h-5 [&>svg]:w-5">{icon}</span>{label}</button>}
