import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  
  const getCountColor = () => {
    if (count > 0) return "text-emerald-400 drop-shadow-[0_0_20px_rgba(52,211,153,0.4)]";
    if (count < 0) return "text-rose-400 drop-shadow-[0_0_20px_rgba(251,113,133,0.4)]";
    return "text-cyan-400 drop-shadow-[0_0_20px_rgba(6,182,212,0.4)]";
  };

  return (
    <div className="flex justify-center items-center min-h-[85vh] px-4">
      <div className="relative group">
        
        <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-cyan-500 to-pink-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-75 transition duration-500 animate-pulse"></div>

        
        <div className="relative bg-slate-900/90 backdrop-blur-2xl border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl w-full max-w-sm text-center">
          
          
          <span className="inline-block px-3.5 py-1 text-xs font-semibold tracking-wider uppercase bg-slate-800/80 text-cyan-400 rounded-full border border-cyan-500/30 mb-4 shadow-sm">
            ⚡ Interactive State
          </span>

          <h1 className="text-3xl font-black text-white tracking-tight mb-2">
            Counter App
          </h1>

          
          <div className="bg-slate-950/90 border border-slate-800/80 rounded-2xl py-8 px-4 mb-8 shadow-inner relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900/50 via-transparent to-transparent"></div>
            <h2 className="text-xs font-medium uppercase tracking-widest text-slate-500 mb-1">
              Current Count
            </h2>
            <span className={`text-7xl font-black font-mono tracking-tight transition-all duration-300 inline-block ${getCountColor()}`}>
              {count}
            </span>
          </div>

          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <button
              onClick={decrement}
              className="group/btn relative overflow-hidden bg-slate-800 hover:bg-rose-950/40 text-rose-400 border border-slate-700/80 hover:border-rose-500/50 font-bold py-3.5 px-6 rounded-xl transition-all duration-300 active:scale-95 shadow-lg flex items-center justify-center gap-2"
            >
              <span className="text-lg">-</span> Decrement
            </button>

            <button
              onClick={increment}
              className="group/btn relative overflow-hidden bg-slate-800 hover:bg-emerald-950/40 text-emerald-400 border border-slate-700/80 hover:border-emerald-500/50 font-bold py-3.5 px-6 rounded-xl transition-all duration-300 active:scale-95 shadow-lg flex items-center justify-center gap-2"
            >
              <span className="text-lg">+</span> Increment
            </button>
          </div>

          
          <button
            onClick={reset}
            className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 active:scale-95 shadow-lg shadow-purple-600/25 text-sm tracking-wide"
          >
            🔄 Reset Counter
          </button>

        </div>
      </div>
    </div>
  );
}

export default Counter;