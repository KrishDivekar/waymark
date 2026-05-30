"use client";
import React, { useState } from 'react';

export default function Home() {
  // 1: login, 2: selection, 3: quiz, 4: dashboard
  const [step, setStep] = useState(1);
  const [path, setPath] = useState('');

  return (
    <main className="min-h-screen bg-[#050505] text-white font-sans selection:bg-white selection:text-black">

      {/* SCREEN 1: LOGIN */}
      {step === 1 && (
        <div className="flex flex-col items-center justify-center min-h-screen px-8 animate-in fade-in duration-700">
          <div className="w-16 h-16 border-2 border-white rounded-2xl mb-8 flex items-center justify-center">
            <span className="text-3xl font-bold">W</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tighter mb-2">WAYMARK</h1>
          <p className="text-white/40 mb-12 text-center text-sm tracking-widest uppercase">Engineered for Bold Ventures</p>

          <input type="email" placeholder="Email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 mb-4 focus:outline-none focus:border-white/40 transition-all" />
          <input type="password" placeholder="Password" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 mb-8 focus:outline-none focus:border-white/40 transition-all" />

          <button
            onClick={() => setStep(2)}
            className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-white/90 transition-all active:scale-95"
          >
            ENTER WORKFLOW
          </button>
        </div>
      )}

      {/* SCREEN 2: SELECTION */}
      {step === 2 && (
        <div className="flex flex-col justify-center min-h-screen px-8 animate-in slide-in-from-bottom-10 duration-500">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Choose your path</h2>
          <p className="text-white/40 mb-10">Where should Waymark guide you today?</p>

          <div
            onClick={() => { setPath('startup'); setStep(3); }}
            className="group p-6 rounded-2xl border border-white/10 bg-white/5 mb-4 hover:border-white/40 transition-all active:scale-95 cursor-pointer"
          >
            <h3 className="text-xl font-bold mb-1">The Startup Roadmap</h3>
            <p className="text-white/40 text-sm">Turn a wild vision into an executable business plan.</p>
          </div>

          <div
            onClick={() => { setPath('career'); setStep(3); }}
            className="group p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-white/40 transition-all active:scale-95 cursor-pointer"
          >
            <h3 className="text-xl font-bold mb-1">Career Evolution</h3>
            <p className="text-white/40 text-sm">Strategize your ascent to the next level of leadership.</p>
          </div>
        </div>
      )}

      {/* SCREEN 3: QUIZ (Example) */}
      {step === 3 && (
        <div className="flex flex-col justify-center min-h-screen px-8 animate-in fade-in duration-500">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/40 mb-2">Intelligence Phase</span>
          <h2 className="text-2xl font-bold mb-8">What is the core problem you are solving?</h2>
          <textarea
            placeholder="Type your vision here..."
            className="w-full h-48 bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-white/40 transition-all mb-8"
          />
          <button
            onClick={() => setStep(4)}
            className="bg-white text-black font-bold py-4 rounded-xl active:scale-95 transition-all"
          >
            GENERATE ROADMARK
          </button>
        </div>
      )}

      {/* SCREEN 4: DASHBOARD (Your existing UI vibe) */}
      {step === 4 && (
        <div className="pt-20 px-8 pb-32 animate-in slide-in-from-right-10 duration-500">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-2xl font-bold">Active Roadmaps</h2>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">👤</div>
          </div>

          <div className="p-6 rounded-2xl bg-white text-black mb-6">
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-60">Status: Generating</span>
            <h3 className="text-2xl font-bold mt-2">Your {path === 'startup' ? 'Startup' : 'Career'} Path</h3>
          </div>
        </div>
      )}

      {/* Persistent Bottom Nav (Only shows when not on login) */}
      {step > 1 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-4 flex justify-around items-center z-50 shadow-2xl">
          <button onClick={() => setStep(4)} className={`flex flex-col items-center gap-1 ${step === 4 ? 'text-white' : 'text-white/40'}`}>
            <div className="w-5 h-5 border-2 border-current rounded-sm"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
          </button>
          <button onClick={() => setStep(2)} className="flex flex-col items-center gap-1 text-white/40">
            <div className="w-5 h-5 border-2 border-white/40 rounded-sm"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest">Paths</span>
          </button>
        </div>
      )}
    </main>
  );
}
