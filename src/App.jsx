import React from "react";
import Counter from "./Counter";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden flex flex-col justify-between selection:bg-cyan-500 selection:text-slate-950">
      
     
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none"></div>

     
      <main className="relative z-10 flex-1 flex items-center justify-center">
        <Counter />
      </main>

            
    </div>
  );
}

export default App;