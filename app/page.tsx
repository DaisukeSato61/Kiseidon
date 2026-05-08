"use client";

import React, { useState, useEffect } from 'react';

// --- インラインアイコン ---
const IconBug = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/></svg>
);
const IconShield = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>
);
const IconWaves = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 3 0 3-2 5.5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 3 0 3-2 5.5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>
);
const IconUser = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);
const IconTrophy = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
);
const IconArrowRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
);

// --- ゲームデータ定義 ---

const PARASITE_TYPES = [
  { name: "アニサキス", points: 3, count: 6 },
  { name: "ニベリニア", points: 3, count: 5 },
  { name: "テンタクラリア", points: 3, count: 2 },
  { name: "日本海裂頭条虫", points: 5, count: 2 },
  { name: "タイノエ", points: 1, count: 4 },
  { name: "サケジラミ", points: 2, count: 3 },
  { name: "カニビル", points: 4, count: 2 },
];

const HOST_TYPES = [
  { name: "オキアミ", count: 6 },
  { name: "ケンミジンコ", count: 5 },
  { name: "サケ", count: 3 },
  { name: "タイ", count: 4 },
  { name: "サメ", count: 3 },
  { name: "クジラ", count: 7 },
  { name: "カツオ", count: 3 },
  { name: "ヒト", count: 2 },
  { name: "カニ", count: 2 },
  { name: "イカ", count: 1 },
];

const EVENT_TYPES = [
  { name: "宿主解放戦線", count: 2 },
  { name: "ダイオウイカ様", count: 2 },
  { name: "怪盗クロサギ", count: 3 },
];

const LIFECYCLES = [
  { parasite: "アニサキス", hosts: ["オキアミ", "タイ", "クジラ"] },
  { parasite: "アニサキス", hosts: ["オキアミ", "カツオ", "クジラ"] },
  { parasite: "アニサキス", hosts: ["オキアミ", "イカ", "クジラ"] },
  { parasite: "アニサキス", hosts: ["ケンミジンコ", "タイ", "クジラ"] },
  { parasite: "アニサキス", hosts: ["ケンミジンコ", "カツオ", "クジラ"] },
  { parasite: "アニサキス", hosts: ["ケンミジンコ", "イカ", "クジラ"] },
  { parasite: "ニベリニア", hosts: ["オキアミ", "タイ", "クジラ"] },
  { parasite: "ニベリニア", hosts: ["オキアミ", "カツオ", "クジラ"] },
  { parasite: "ニベリニア", hosts: ["オキアミ", "イカ", "クジラ"] },
  { parasite: "ニベリニア", hosts: ["オキアミ", "タイ", "サメ"] },
  { parasite: "ニベリニア", hosts: ["オキアミ", "カツオ", "サメ"] },
  { parasite: "ニベリニア", hosts: ["オキアミ", "イカ", "サメ"] },
  { parasite: "テンタクラリア", hosts: ["カツオ", "サメ"] },
  { parasite: "日本海裂頭条虫", hosts: ["ケンミジンコ", "サケ", "ヒト"] },
  { parasite: "タイノエ", hosts: ["タイ"] },
  { parasite: "サケジラミ", hosts: ["サケ"] },
  { parasite: "カニビル", hosts: ["カニ", "サメ"] },
];

// --- 型定義 ---

type Card = {
  id: string;
  type: 'parasite' | 'host' | 'event';
  name: string;
  points?: number;
};

type IkesuSlot = {
  parasite: Card;
  attachedHosts: Card[];
};

type CompletedSet = {
  parasite: Card;
  hosts: Card[];
};

type Player = {
  id: number;
  name: string;
  points: number;
  hand: Card[];
  ikesu: IkesuSlot[]; 
  ryokai: CompletedSet[]; 
};

type GamePhase = 'lobby' | 'draw' | 'process_parasite' | 'action' | 'discard' | 'result';

// --- ヘルパー ---
const shuffle = (array: any[]) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('lobby');
  const [players, setPlayers] = useState<Player[]>([
    { id: 1, name: "プレイヤー1", points: 0, hand: [], ikesu: [], ryokai: [] },
    { id: 2, name: "プレイヤー2", points: 0, hand: [], ikesu: [], ryokai: [] },
  ]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [parasiteDeck, setParasiteDeck] = useState<Card[]>([]);
  const [hostEventDeck, setHostEventDeck] = useState<Card[]>([]);
  const [ocean, setOcean] = useState<Card[]>([]);
  const [bay, setBay] = useState<Card[]>([]);
  const [message, setMessage] = useState("リトルキセイドンよ、繁栄大合戦を始めよう。");
  const [drawnCard, setDrawnCard] = useState<Card | null>(null);
  const [selectedHandIndex, setSelectedHandIndex] = useState<number | null>(null);

  const currentPlayer = players[currentPlayerIndex];

  // 初期化
  const initGame = () => {
    let pDeck: Card[] = [];
    PARASITE_TYPES.forEach(pt => {
      for (let i = 0; i < pt.count; i++) {
        pDeck.push({ id: `p-${pt.name}-${i}-${Math.random()}`, type: 'parasite', name: pt.name, points: pt.points });
      }
    });
    pDeck = shuffle(pDeck);

    let hDeck: Card[] = [];
    HOST_TYPES.forEach(ht => {
      for (let i = 0; i < ht.count; i++) {
        hDeck.push({ id: `h-${ht.name}-${i}-${Math.random()}`, type: 'host', name: ht.name });
      }
    });
    EVENT_TYPES.forEach(et => {
      for (let i = 0; i < et.count; i++) {
        hDeck.push({ id: `e-${et.name}-${i}-${Math.random()}`, type: 'event', name: et.name });
      }
    });
    hDeck = shuffle(hDeck);

    const newPlayers = players.map(p => {
      const initialParasites = pDeck.splice(0, 3);
      return {
        ...p,
        ikesu: initialParasites.map(card => ({ parasite: card, attachedHosts: [] })),
        hand: hDeck.splice(0, 3),
        points: 0,
        ryokai: []
      };
    });

    setParasiteDeck(pDeck);
    setHostEventDeck(hDeck);
    setPlayers(newPlayers);
    setPhase('draw');
    setCurrentPlayerIndex(0);
    setMessage("1枚選んで引いてください（山札または大海原）");
  };

  // ドロー処理
  const handleDraw = (source: 'parasite' | 'host' | 'ocean', oceanIndex?: number) => {
    if (phase !== 'draw') return;

    let card: Card;
    if (source === 'parasite') {
      if (parasiteDeck.length === 0) return;
      const newDeck = [...parasiteDeck];
      card = newDeck.pop()!;
      setParasiteDeck(newDeck);
    } else if (source === 'host') {
      if (hostEventDeck.length === 0) return;
      const newDeck = [...hostEventDeck];
      card = newDeck.pop()!;
      setHostEventDeck(newDeck);
    } else {
      if (ocean.length === 0 || oceanIndex === undefined) return;
      const newOcean = [...ocean];
      card = newOcean.splice(oceanIndex, 1)[0];
      setOcean(newOcean);
    }

    if (card.type === 'parasite') {
      setDrawnCard(card);
      setPhase('process_parasite');
      setMessage(`寄生虫「${card.name}」を引きました。生け簀のカードと交換してください。`);
    } else {
      setPlayers(prev => prev.map((p, idx) => 
        idx === currentPlayerIndex ? { ...p, hand: [...p.hand, card] } : p
      ));
      setPhase('action');
      setMessage(`${card.name}を手札に加えました。手札を処理してください。`);
    }
  };

  // 寄生虫の交換処理
  const exchangeParasite = (slotIndex: number) => {
    if (phase !== 'process_parasite' || !drawnCard) return;

    const oldSlot = currentPlayer.ikesu[slotIndex];
    setOcean(prev => [...prev, oldSlot.parasite, ...oldSlot.attachedHosts]);
    
    setPlayers(prev => prev.map((p, idx) => {
      if (idx === currentPlayerIndex) {
        const newIkesu = [...p.ikesu];
        newIkesu[slotIndex] = { parasite: drawnCard, attachedHosts: [] };
        return { ...p, ikesu: newIkesu };
      }
      return p;
    }));

    setDrawnCard(null);
    setPhase('action');
    setMessage("寄生虫を交換しました。");
  };

  // 宿主の寄生（完成判定を含む）
  const attachHost = (slotIndex: number) => {
    if (phase !== 'action' || selectedHandIndex === null) return;

    const hostCard = currentPlayer.hand[selectedHandIndex];
    const slot = currentPlayer.ikesu[slotIndex];

    // 順番チェック
    const possibleLifecycles = LIFECYCLES.filter(l => l.parasite === slot.parasite.name);
    const nextIdx = slot.attachedHosts.length;

    const isValid = possibleLifecycles.some(l => 
      l.hosts.length > nextIdx && 
      l.hosts[nextIdx] === hostCard.name &&
      slot.attachedHosts.every((h, i) => h.name === l.hosts[i])
    );

    if (!isValid) {
      setMessage("寄生の順番が違います！説明メモを確認してください。");
      return;
    }

    // プレイヤー状態の更新と完成チェック
    setPlayers(prevPlayers => {
      const newPlayers = [...prevPlayers];
      const p = { ...newPlayers[currentPlayerIndex] };
      const newIkesu = [...p.ikesu];
      const newHand = [...p.hand];
      
      // 手札から消費
      newHand.splice(selectedHandIndex, 1);
      
      // 生け簀に付着
      const updatedHosts = [...newIkesu[slotIndex].attachedHosts, hostCard];
      newIkesu[slotIndex] = { ...newIkesu[slotIndex], attachedHosts: updatedHosts };

      // 完成判定
      const isComplete = LIFECYCLES.some(l => 
        l.parasite === newIkesu[slotIndex].parasite.name &&
        l.hosts.length === updatedHosts.length &&
        l.hosts.every((name, i) => name === updatedHosts[i].name)
      );

      if (isComplete) {
        const completedParasite = newIkesu[slotIndex].parasite;
        setMessage(`祝！${completedParasite.name}の生活環が完成！領海へ移動しました。`);
        
        // 領海へ移動
        p.ryokai = [...p.ryokai, { parasite: completedParasite, hosts: updatedHosts }];
        p.points += completedParasite.points || 0;

        // 新しい寄生虫を自動ドロー
        const nextDeck = [...parasiteDeck];
        if (nextDeck.length > 0) {
          const newP = nextDeck.pop()!;
          newIkesu[slotIndex] = { parasite: newP, attachedHosts: [] };
          setParasiteDeck(nextDeck);
        } else {
          newIkesu.splice(slotIndex, 1);
        }
      } else {
        setMessage(`${hostCard.name}を寄生させました。`);
      }

      p.hand = newHand;
      p.ikesu = newIkesu;
      newPlayers[currentPlayerIndex] = p;

      if (p.points >= 10) setPhase('result');
      return newPlayers;
    });

    setSelectedHandIndex(null);
  };

  // イベント発動
  const playEvent = (index: number) => {
    const eventCard = currentPlayer.hand[index];
    setBay(prev => [...prev, eventCard]);
    
    setPlayers(prev => prev.map((p, idx) => {
      if (idx === currentPlayerIndex) {
        const newHand = [...p.hand];
        newHand.splice(index, 1);
        return { ...p, hand: newHand };
      }
      return p;
    }));
    
    setMessage(`イベント「${eventCard.name}」を発動しました！`);
  };

  // ターン終了処理
  const endTurnRequest = () => {
    if (currentPlayer.hand.length > 3) {
      setPhase('discard');
      setMessage("手札が制限(3枚)を超えています。捨てるカードを選んでください。");
    } else {
      finishTurn();
    }
  };

  const discardCard = (index: number) => {
    const card = currentPlayer.hand[index];
    setOcean(prev => [...prev, card]);
    
    setPlayers(prev => prev.map((p, idx) => {
      if (idx === currentPlayerIndex) {
        const newHand = [...p.hand];
        newHand.splice(index, 1);
        return { ...p, hand: newHand };
      }
      return p;
    }));

    // 捨てた後の手札チェック
    if (currentPlayer.hand.length - 1 <= 3) {
      finishTurn();
    }
  };

  const finishTurn = () => {
    setSelectedHandIndex(null);
    const nextIndex = (currentPlayerIndex + 1) % players.length;
    setCurrentPlayerIndex(nextIndex);
    setPhase('draw');
    setMessage(`${players[nextIndex].name}の番です。山札か大海原から1枚引いてください。`);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans p-4 select-none">
      {/* Header */}
      <header className="flex justify-between items-center mb-4 border-b border-slate-700 pb-2">
        <div className="flex items-center gap-2">
          <span className="text-emerald-400 animate-pulse"><IconBug /></span>
          <h1 className="text-xl font-black text-emerald-400 tracking-tighter uppercase">Kiseidon</h1>
        </div>
        {phase !== 'lobby' && phase !== 'result' && (
          <div className="bg-emerald-500 text-slate-900 px-4 py-1 rounded-full font-bold text-sm">
            {currentPlayer.name} のターン
          </div>
        )}
      </header>

      {/* Message Area */}
      {phase !== 'lobby' && (
        <div className={`mb-4 p-3 rounded-xl border-2 text-center font-bold text-sm transition-all shadow-lg ${phase === 'draw' ? 'bg-blue-500/10 border-blue-500 text-blue-400' : 'bg-emerald-500/10 border-emerald-500 text-emerald-400'}`}>
          {message}
        </div>
      )}

      {/* Lobby */}
      {phase === 'lobby' && (
        <div className="max-w-md mx-auto bg-slate-800 p-8 rounded-3xl border border-slate-700 text-center shadow-2xl mt-12">
          <IconTrophy size={64} className="text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl font-black mb-6 uppercase">繁栄大合戦 準備</h2>
          <div className="space-y-4 mb-8">
            {players.map((p, i) => (
              <div key={p.id} className="bg-slate-900 p-3 rounded-xl border border-slate-700 flex items-center gap-3">
                <IconUser />
                <input className="bg-transparent outline-none font-bold w-full text-white" value={p.name} onChange={e => {
                  const np = [...players]; np[i].name = e.target.value; setPlayers(np);
                }} />
              </div>
            ))}
          </div>
          <button onClick={initGame} className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-black py-4 rounded-xl text-xl shadow-lg transition transform active:scale-95">合戦開始</button>
        </div>
      )}

      {/* Main Game Interface */}
      {(phase !== 'lobby' && phase !== 'result') && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-3 space-y-4">
            
            {/* Center Field */}
            <div className="grid grid-cols-4 gap-3 h-32">
              <div onClick={() => handleDraw('parasite')} className={`rounded-xl border-2 flex flex-col items-center justify-center transition cursor-pointer ${phase === 'draw' ? 'bg-emerald-900/20 border-emerald-500 hover:scale-105 shadow-lg shadow-emerald-500/20' : 'bg-slate-800 border-slate-700 opacity-50'}`}>
                <IconBug />
                <span className="text-[10px] font-bold mt-1 uppercase text-emerald-400">寄生虫山</span>
                <span className="text-[8px] text-slate-500">{parasiteDeck.length}枚</span>
              </div>
              <div onClick={() => handleDraw('host')} className={`rounded-xl border-2 flex flex-col items-center justify-center transition cursor-pointer ${phase === 'draw' ? 'bg-blue-900/20 border-blue-500 hover:scale-105 shadow-lg shadow-blue-500/20' : 'bg-slate-800 border-slate-700 opacity-50'}`}>
                <IconShield />
                <span className="text-[10px] font-bold mt-1 uppercase text-blue-400">宿主山</span>
                <span className="text-[8px] text-slate-500">{hostEventDeck.length}枚</span>
              </div>
              <div className="bg-slate-800/40 border-2 border-dashed border-slate-700 rounded-xl p-2 relative overflow-hidden">
                <span className="text-[8px] font-black text-slate-600 absolute top-1 left-2 uppercase tracking-widest">大海原 (捨て場)</span>
                <div className="flex gap-1 overflow-x-auto h-full pt-4 items-center scrollbar-hide">
                  {ocean.map((c, i) => (
                    <div key={c.id} onClick={() => handleDraw('ocean', i)} className={`min-w-[45px] h-14 rounded border text-[9px] flex items-center justify-center text-center p-1 font-bold cursor-pointer transition-colors ${phase === 'draw' ? 'bg-slate-700 border-slate-500 hover:bg-slate-600 shadow-sm' : 'bg-slate-800/50 border-slate-800 text-slate-600'}`}>
                      {c.name}
                    </div>
                  ))}
                  {ocean.length === 0 && <div className="text-slate-700 mx-auto"><IconWaves /></div>}
                </div>
              </div>
              <div className="bg-amber-900/10 border-2 border-amber-500/30 rounded-xl p-2 relative overflow-hidden">
                <span className="text-[8px] font-black text-amber-500 absolute top-1 left-2 uppercase tracking-widest">湾 (イベント)</span>
                <div className="flex gap-1 overflow-x-auto h-full pt-4 scrollbar-hide">
                  {bay.map(c => (
                    <div key={c.id} className="min-w-[40px] h-12 bg-amber-500/20 border border-amber-500/40 rounded text-[8px] flex items-center justify-center text-center p-1 text-amber-200">{c.name}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Players Status Display */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {players.map((p, pIdx) => {
                const isCurrent = currentPlayerIndex === pIdx;
                return (
                  <div key={p.id} className={`p-4 rounded-3xl border-2 transition ${isCurrent ? 'bg-slate-800 border-emerald-500 shadow-xl scale-[1.01]' : 'bg-slate-800/20 border-slate-700 opacity-80'}`}>
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-2 font-bold text-sm uppercase">
                        <div className={`w-2 h-2 rounded-full ${isCurrent ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}`}></div>
                        {p.name}
                      </div>
                      <div className="bg-yellow-400/20 text-yellow-400 px-3 py-1 rounded-lg border border-yellow-400/40 flex items-center gap-1 font-black text-xs italic shadow-sm">
                        <IconTrophy size={14} /> {p.points}pt
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      {/* IKESU (Live Box) */}
                      <div className="space-y-1">
                        <p className="text-[9px] font-black text-emerald-500 uppercase tracking-tighter">Ikesu (生け簀)</p>
                        <div className="grid grid-cols-1 gap-1">
                          {p.ikesu.map((slot, sIdx) => (
                            <div key={sIdx} onClick={() => {
                              if (isCurrent && phase === 'process_parasite') exchangeParasite(sIdx);
                              if (isCurrent && phase === 'action' && selectedHandIndex !== null) attachHost(sIdx);
                            }} className={`p-2 rounded-xl border-2 transition min-h-[65px] flex items-start gap-2 ${isCurrent && (phase === 'process_parasite' || (phase === 'action' && selectedHandIndex !== null)) ? 'border-yellow-400 cursor-pointer animate-pulse bg-yellow-400/10 shadow-lg shadow-yellow-500/10' : 'bg-slate-900 border-slate-800'}`}>
                              <div className="flex-shrink-0 flex flex-col items-center">
                                <span className="text-[9px] font-black text-emerald-400 text-center leading-tight">{slot.parasite.name}</span>
                                <span className="text-[7px] text-slate-500">{slot.parasite.points}pt</span>
                              </div>
                              <div className="flex gap-1 flex-wrap content-start">
                                {slot.attachedHosts.map((h, hIdx) => (
                                  <div key={h.id} className="bg-blue-500/20 border border-blue-500/40 rounded px-1 flex items-center gap-1 shadow-sm">
                                    <span className="text-[7px] text-blue-300 font-bold">{hIdx+1}</span>
                                    <span className="text-[8px] text-white whitespace-nowrap">{h.name}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* RYOKAI (Territory) */}
                      <div className="space-y-1">
                        <p className="text-[9px] font-black text-blue-400 uppercase tracking-tighter">Ryokai (領海)</p>
                        <div className="flex gap-1 flex-wrap content-start">
                          {p.ryokai.map((done, dIdx) => (
                            <div key={dIdx} className="bg-emerald-500/10 border border-emerald-500/40 rounded-lg p-1.5 text-center min-w-[60px] shadow-sm animate-in fade-in zoom-in duration-300">
                              <p className="text-[7px] font-black text-emerald-400 uppercase">{done.parasite.name}</p>
                              <div className="h-0.5 bg-emerald-500/20 my-1 w-full rounded"></div>
                              <p className="text-[10px] font-black text-white">{done.parasite.points}pt獲得</p>
                            </div>
                          ))}
                          {p.ryokai.length === 0 && <span className="text-[8px] text-slate-600 italic mt-2 ml-1">完成なし</span>}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sidebar / Hand Control */}
          <div className="lg:col-span-1 space-y-4">
            <div className={`p-6 rounded-3xl border-2 transition-all h-full ${phase === 'action' ? 'bg-slate-800 border-emerald-500 shadow-xl' : phase === 'discard' ? 'bg-red-900/10 border-red-500 shadow-xl' : 'bg-slate-800/40 border-slate-700 opacity-50'}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold flex items-center gap-2"><IconUser /> 手札</h3>
                <span className={`text-xs px-2 py-0.5 rounded font-black ${currentPlayer.hand.length > 3 ? 'bg-red-500 text-white animate-bounce shadow-lg shadow-red-500/20' : 'bg-slate-700'}`}>{currentPlayer.hand.length}/3枚</span>
              </div>
              
              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {currentPlayer.hand.map((card, i) => (
                  <div key={card.id} onClick={() => {
                    if (phase === 'action') {
                      if (card.type === 'host') setSelectedHandIndex(selectedHandIndex === i ? null : i);
                      if (card.type === 'event') playEvent(i);
                    }
                    if (phase === 'discard') discardCard(i);
                  }} className={`p-3 rounded-xl cursor-pointer transition-all border-2 ${selectedHandIndex === i ? 'bg-yellow-500/20 border-yellow-400 scale-105 shadow-lg shadow-yellow-500/10' : 'bg-slate-900 border-slate-700 hover:border-slate-500'}`}>
                    <div className="flex justify-between items-center mb-1">
                      <span className={`text-[8px] font-black uppercase px-1 rounded ${card.type === 'host' ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'}`}>{card.type}</span>
                      {selectedHandIndex === i && <div className="w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>}
                    </div>
                    <p className="font-bold text-sm text-white">{card.name}</p>
                    {phase === 'discard' && <p className="text-[8px] text-red-400 font-bold mt-1 uppercase">捨てる</p>}
                  </div>
                ))}
                {currentPlayer.hand.length === 0 && <div className="text-center py-10 text-slate-600 italic text-sm">手札がありません</div>}
              </div>

              {phase === 'action' && (
                <button onClick={endTurnRequest} className="w-full mt-6 bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95">
                  ターン終了 <IconArrowRight />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Result screen */}
      {phase === 'result' && (
        <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-xl flex items-center justify-center z-50 p-4">
          <div className="max-w-md w-full bg-slate-800 p-12 rounded-[3rem] border-4 border-yellow-500 text-center shadow-[0_0_50px_rgba(234,179,8,0.4)] animate-in zoom-in duration-300">
            <IconTrophy size={100} className="text-yellow-500 mx-auto mb-6 drop-shadow-lg" />
            <h2 className="text-4xl font-black mb-2 uppercase text-yellow-500 tracking-tighter italic">Victory!</h2>
            <p className="text-xl font-bold mb-8 text-white uppercase">{currentPlayer.name} が<br/>次期キセイドンに選ばれました！</p>
            <button onClick={() => { window.location.reload(); }} className="w-full bg-yellow-500 hover:bg-yellow-400 text-slate-900 py-4 rounded-2xl font-black text-xl transition-all shadow-[0_0_20px_rgba(234,179,8,0.3)]">タイトルへ戻る</button>
          </div>
        </div>
      )}

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #475569; border-radius: 10px; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}