
import React, { useState } from 'react';
import { AnalysisResult, Language, DetailedReport } from '../types';
import VectorRadar from './RadarChart';
import { TRANSLATIONS } from '../translations';

interface Props {
  data: AnalysisResult;
  onReset: () => void;
  language: Language;
}

const ReportCard: React.FC<{ 
  title: string; 
  data: DetailedReport; 
  icon: string; 
  t: any 
}> = ({ title, data, icon, t }) => (
  <div className="glass-panel p-6 rounded-xl hover:bg-slate-800/40 transition-colors group border border-white/5 hover:border-indigo-500/30">
    <div className="flex justify-between items-start mb-4">
      <div className="flex items-center gap-3">
        <span className="text-2xl bg-slate-800/80 p-2 rounded-lg group-hover:scale-110 transition-transform shadow-lg">{icon}</span>
        <h3 className="text-lg font-bold text-indigo-100">{title}</h3>
      </div>
      <div className="flex flex-col items-end">
         <span className="text-[10px] text-slate-400 uppercase tracking-wider">{t.score}</span>
         <div className="relative">
            <svg className="w-12 h-12 transform -rotate-90">
              <circle cx="24" cy="24" r="20" stroke="#1e293b" strokeWidth="4" fill="transparent" />
              <circle cx="24" cy="24" r="20" stroke={data.score > 75 ? '#34d399' : data.score > 50 ? '#818cf8' : '#fbbf24'} strokeWidth="4" fill="transparent" strokeDasharray={125.6} strokeDashoffset={125.6 - (125.6 * data.score) / 100} className="transition-all duration-1000" />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">{data.score}</span>
         </div>
      </div>
    </div>
    
    <div className="mb-4 flex flex-wrap gap-2">
      {data.keywords.map((kw, i) => (
        <span key={i} className="px-2 py-1 text-[10px] uppercase tracking-wider font-bold rounded bg-white/5 text-indigo-200 border border-white/10">
          {kw}
        </span>
      ))}
    </div>

    <p className="text-slate-300 text-sm leading-relaxed mb-4 border-l-2 border-indigo-500/30 pl-3 italic">
      "{data.insight}"
    </p>

    <div className="bg-black/20 rounded-lg p-3 border border-white/5">
      <h4 className="text-[10px] font-bold text-slate-500 uppercase mb-2 tracking-widest">{t.advice}</h4>
      <ul className="space-y-2">
        {data.advice.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
            <span className="text-indigo-500 mt-0.5">✦</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const Dashboard: React.FC<Props> = ({ data, onReset, language }) => {
  const { archetype, summary, vector, reports, aiImagePrompt, generatedImage } = data;
  const t = TRANSLATIONS[language].dashboard;
  const [copied, setCopied] = useState(false);

  const copyPrompt = () => {
    navigator.clipboard.writeText(aiImagePrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-8 pb-20 animate-fade-in">
      
      {/* --- HERO SECTION --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-center">
        
        {/* Left: Title & Meta */}
        <div className="lg:col-span-7 text-left space-y-6 order-2 lg:order-1">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/50 border border-indigo-500/30 text-indigo-300 text-xs font-bold tracking-widest uppercase">
             <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
             {t.archetype}
           </div>
           
           <div>
             <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-purple-200 drop-shadow-[0_0_25px_rgba(139,92,246,0.3)] leading-tight">
               {archetype.title}
             </h1>
             <p className="text-2xl md:text-3xl text-slate-400 font-serif italic mt-2">"{archetype.name}"</p>
           </div>

           <div className="flex flex-wrap gap-4 text-sm text-slate-300">
              <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                 <span className="text-xl">🔮</span>
                 <div>
                    <div className="text-[10px] uppercase text-slate-500">Symbol</div>
                    <div className="font-bold">{archetype.symbol}</div>
                 </div>
              </div>
              <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                 <span className="text-xl">⚔</span>
                 <div>
                    <div className="text-[10px] uppercase text-slate-500">Guardian</div>
                    <div className="font-bold">{archetype.guardianPower}</div>
                 </div>
              </div>
           </div>

           <p className="text-lg text-slate-300 leading-relaxed border-l-4 border-indigo-500 pl-6 py-2 bg-gradient-to-r from-indigo-900/20 to-transparent">
             {summary.core}
           </p>
        </div>

        {/* Right: AI Avatar */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end relative group">
           <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-[2rem] blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-1000"></div>
           <div className="relative w-full max-w-md aspect-square rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-black/50">
             {generatedImage ? (
               <img 
                 src={generatedImage} 
                 alt={archetype.title} 
                 className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
               />
             ) : (
               <div className="w-full h-full flex items-center justify-center bg-slate-900 text-slate-600">
                 <span>Image Generation Unavailable</span>
               </div>
             )}
             {/* Overlay Info */}
             <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                <div className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-1">{t.theme}</div>
                <div className="text-white font-serif italic">"{archetype.theme2025}"</div>
             </div>
           </div>
        </div>
      </div>

      {/* --- BENTO GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 mb-12">
        
        {/* 1. RADAR CHART */}
        <div className="md:col-span-5 glass-panel rounded-2xl p-4 flex flex-col min-h-[350px]">
          <div className="flex justify-between items-center mb-2">
             <h3 className="text-xs text-slate-500 uppercase tracking-wider">{t.vector}</h3>
          </div>
          <VectorRadar data={vector} labels={TRANSLATIONS[language].dimensions} />
        </div>

        {/* 2. DUALITY CARD */}
        <div className="md:col-span-3 glass-panel rounded-2xl p-6 flex flex-col justify-between bg-gradient-to-b from-slate-900/80 to-indigo-900/20 border-t border-indigo-500/20">
           <div className="space-y-6">
             <div>
               <div className="text-xs text-pink-400 font-bold uppercase mb-1 tracking-wider">{t.shadow}</div>
               <div className="text-sm text-slate-300">{archetype.shadowSide}</div>
             </div>
             <div>
               <div className="text-xs text-emerald-400 font-bold uppercase mb-1 tracking-wider">{t.gift}</div>
               <div className="text-sm text-slate-300">{archetype.gift}</div>
             </div>
           </div>
           <div className="mt-6 pt-4 border-t border-white/5">
             <div className="text-xs text-amber-500 font-bold uppercase mb-1 tracking-wider">⚠ Paradox</div>
             <div className="text-xs text-amber-100 italic opacity-80">{summary.contradiction}</div>
           </div>
        </div>

        {/* 3. TAROT READING */}
        <div className="md:col-span-4 glass-panel rounded-2xl p-0 overflow-hidden flex flex-col">
           <div className="p-4 bg-indigo-950/50 border-b border-indigo-500/10 flex items-center gap-2">
              <span className="text-xl">🔮</span>
              <h3 className="font-bold text-indigo-200 text-sm tracking-wider">{t.reports.tarot}</h3>
           </div>
           <div className="p-6 flex-1 flex flex-col justify-between space-y-4 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]">
              <div className="grid grid-cols-3 gap-2 text-center">
                 <div className="bg-black/40 p-2 rounded border border-white/5">
                    <div className="text-[10px] text-slate-500 uppercase">Past</div>
                    <div className="text-xs text-white font-bold truncate">{reports.tarot.past}</div>
                 </div>
                 <div className="bg-indigo-900/40 p-2 rounded border border-indigo-500/30">
                    <div className="text-[10px] text-indigo-300 uppercase">Present</div>
                    <div className="text-xs text-white font-bold truncate">{reports.tarot.present}</div>
                 </div>
                 <div className="bg-black/40 p-2 rounded border border-white/5">
                    <div className="text-[10px] text-slate-500 uppercase">Future</div>
                    <div className="text-xs text-white font-bold truncate">{reports.tarot.future}</div>
                 </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed italic">
                 "{reports.tarot.reading}"
              </p>
              <div className="bg-white/5 p-3 rounded text-xs text-center text-indigo-200 border border-white/10">
                 Action: {reports.tarot.action}
              </div>
           </div>
        </div>
      </div>

      {/* --- DETAILED REPORTS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
        <ReportCard title={t.reports.love} data={reports.love} icon="❤" t={t} />
        <ReportCard title={t.reports.career} data={reports.career} icon="⚔" t={t} />
        <ReportCard title={t.reports.social} data={reports.social} icon="🤝" t={t} />
        <ReportCard title={t.reports.health} data={reports.health} icon="⚡" t={t} />
      </div>

      {/* --- PROMPT SECTION --- */}
      <div className="border-t border-white/10 pt-8 text-center">
         <p className="text-slate-500 text-xs mb-4 uppercase tracking-widest">{t.promptTitle}</p>
         <div 
           onClick={copyPrompt}
           className="max-w-3xl mx-auto p-4 rounded-lg bg-black/40 border border-white/5 text-xs font-mono text-slate-400 hover:text-slate-200 hover:border-indigo-500/30 cursor-pointer transition-all break-all"
         >
           {copied ? <span className="text-emerald-400 font-bold">{t.copied}</span> : aiImagePrompt}
         </div>
      </div>

      <div className="text-center mt-12">
         <button onClick={onReset} className="group relative px-8 py-3 bg-transparent overflow-hidden rounded-full">
            <div className="absolute inset-0 w-0 bg-white transition-all duration-[250ms] ease-out group-hover:w-full opacity-10"></div>
            <span className="relative text-slate-400 group-hover:text-white text-sm uppercase tracking-widest transition-colors">{t.reset}</span>
         </button>
      </div>
    </div>
  );
};

export default Dashboard;
