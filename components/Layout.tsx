
import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode; gold?: number }> = ({ children, gold = 0 }) => {
  return (
    <div className="min-h-screen flex flex-col items-center py-6 px-4 bg-[#6e2991]">
      <header className="w-full max-w-4xl flex justify-between items-center mb-8 px-4 py-2 bg-[#8c3ab3] rounded-2xl shadow-lg border-b-4 border-black/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-black text-[#6e2991] shadow-inner">Q</div>
          <h1 className="text-2xl font-black text-white tracking-tighter italic">QUIZ BLOOK</h1>
        </div>
        <div className="flex items-center gap-2 bg-[#b357e6] px-4 py-1.5 rounded-full border-2 border-white/30">
          <span className="text-white font-bold">{gold.toLocaleString()}</span>
          <span className="text-xl">💰</span>
        </div>
      </header>
      <main className="w-full max-w-3xl flex-1 flex flex-col justify-center">
        {children}
      </main>
      <footer className="mt-8 text-white/50 text-[10px] uppercase font-bold tracking-widest">
        AI Generated Content • Based on your Screenshots
      </footer>
    </div>
  );
};
