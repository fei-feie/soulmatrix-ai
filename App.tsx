
import React, { useState } from 'react';
import { Gender, UserInput, AnalysisResult, Language } from './types';
import { generateAnalysis } from './services/geminiService';
import TarotSelection from './components/TarotSelection';
import Dashboard from './components/Dashboard';
import { TRANSLATIONS } from './translations';

enum Step {
  Input = 0,
  Tarot = 1,
  Loading = 2,
  Result = 3,
  Error = 4
}

export default function App() {
  const [step, setStep] = useState<Step>(Step.Input);
  const [input, setInput] = useState<UserInput>({
    name: '',
    gender: Gender.Female,
    birthDate: '',
    selectedTarotCards: [],
    language: 'zh' // Default to Chinese
  });
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const t = TRANSLATIONS[input.language].input;
  const tCommon = TRANSLATIONS[input.language];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleLanguageChange = (lang: Language) => {
    setInput({ ...input, language: lang });
  };

  const goToTarot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.name || !input.birthDate) {
      alert("Please fill in required fields.");
      return;
    }
    setStep(Step.Tarot);
  };

  const handleTarotComplete = async (cards: string[]) => {
    const finalInput = { ...input, selectedTarotCards: cards };
    setInput(finalInput);
    setStep(Step.Loading);
    
    try {
      if (!process.env.API_KEY) {
        throw new Error("API Key missing. Please set process.env.API_KEY.");
      }
      const analysis = await generateAnalysis(finalInput);
      setResult(analysis);
      setStep(Step.Result);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Failed to commune with the digital spirits.");
      setStep(Step.Error);
    }
  };

  const reset = () => {
    setInput({
      name: '',
      gender: Gender.Female,
      birthDate: '',
      selectedTarotCards: [],
      language: input.language
    });
    setResult(null);
    setStep(Step.Input);
  };

  return (
    <div className="min-h-screen bg-mystic-dark text-slate-100 overflow-x-hidden relative">
      {/* Background Ambient Effects */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[100px]"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-900/20 blur-[120px]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col">
        
        {/* Navigation/Logo */}
        <nav className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-2">
            <span className="text-2xl">✨</span>
            <span className="font-bold text-xl tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400">
              SOULMATRIX
            </span>
          </div>
          
          {/* Language Switcher */}
          {step === Step.Input && (
            <div className="flex gap-2 bg-slate-800/50 rounded-full p-1">
              <button 
                onClick={() => handleLanguageChange('en')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${input.language === 'en' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                EN
              </button>
              <button 
                onClick={() => handleLanguageChange('zh')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${input.language === 'zh' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                中文
              </button>
            </div>
          )}
        </nav>

        {/* Views */}
        <main className="flex-grow flex flex-col items-center justify-center">
          
          {/* STEP 1: INPUT */}
          {step === Step.Input && (
            <div className="w-full max-w-lg animate-fade-in">
              <div className="text-center mb-8">
                <h1 className="text-3xl md:text-4xl font-bold mb-4">{tCommon.title}</h1>
                <p className="text-slate-400">{tCommon.subtitle}</p>
              </div>
              
              <form onSubmit={goToTarot} className="glass-panel p-8 rounded-2xl shadow-2xl space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2">{t.name}</label>
                  <input
                    type="text"
                    name="name"
                    value={input.name}
                    onChange={handleInputChange}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                    placeholder={t.placeholderName}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2">{t.birthDate}</label>
                    <input
                      type="date"
                      name="birthDate"
                      value={input.birthDate}
                      onChange={handleInputChange}
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-white focus:border-indigo-500 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2">{t.birthTime}</label>
                    <input
                      type="time"
                      name="birthTime"
                      value={input.birthTime || ''}
                      onChange={handleInputChange}
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-white focus:border-indigo-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2">{t.gender}</label>
                      <select
                        name="gender"
                        value={input.gender}
                        onChange={handleInputChange}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-white focus:border-indigo-500 outline-none appearance-none"
                      >
                        {Object.values(Gender).map(g => <option key={g} value={g}>{g}</option>)}
                      </select>
                   </div>
                   <div>
                      <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2">{t.mbti}</label>
                      <select
                        name="mbti"
                        value={input.mbti || ''}
                        onChange={handleInputChange}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-white focus:border-indigo-500 outline-none appearance-none"
                      >
                        <option value="">Unknown</option>
                        <option value="INTJ">INTJ</option><option value="INTP">INTP</option>
                        <option value="ENTJ">ENTJ</option><option value="ENTP">ENTP</option>
                        <option value="INFJ">INFJ</option><option value="INFP">INFP</option>
                        <option value="ENFJ">ENFJ</option><option value="ENFP">ENFP</option>
                        <option value="ISTJ">ISTJ</option><option value="ISFJ">ISFJ</option>
                        <option value="ESTJ">ESTJ</option><option value="ESFJ">ESFJ</option>
                        <option value="ISTP">ISTP</option><option value="ISFP">ISFP</option>
                        <option value="ESTP">ESTP</option><option value="ESFP">ESFP</option>
                      </select>
                   </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2">{t.question}</label>
                  <input
                    type="text"
                    name="tarotQuestion"
                    value={input.tarotQuestion || ''}
                    onChange={handleInputChange}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-white focus:border-indigo-500 outline-none"
                    placeholder={t.placeholderQuestion}
                  />
                </div>

                <button type="submit" className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl font-bold text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all transform hover:scale-[1.02]">
                  {t.btn}
                </button>
              </form>
            </div>
          )}

          {/* STEP 2: TAROT */}
          {step === Step.Tarot && (
             <TarotSelection onComplete={handleTarotComplete} language={input.language} />
          )}

          {/* STEP 3: LOADING */}
          {step === Step.Loading && (
            <div className="flex flex-col items-center text-center animate-pulse-slow">
               <div className="w-24 h-24 rounded-full border-4 border-t-indigo-500 border-r-purple-500 border-b-pink-500 border-l-transparent animate-spin mb-8"></div>
               <h2 className="text-2xl font-light text-indigo-200">{tCommon.loading.main}</h2>
               {tCommon.loading.steps.map((txt, i) => (
                  <p key={i} className="text-slate-500 mt-2 text-sm">{txt}</p>
               ))}
               <p className="text-xs text-indigo-400 mt-4 animate-pulse">Generating Soul Avatar...</p>
            </div>
          )}

          {/* STEP 4: RESULT */}
          {step === Step.Result && result && (
            <Dashboard data={result} onReset={reset} language={input.language} />
          )}

          {/* ERROR STATE */}
          {step === Step.Error && (
             <div className="text-center glass-panel p-10 rounded-xl border border-red-500/30">
                <h2 className="text-xl text-red-400 mb-4">{tCommon.error?.title || "Error"}</h2>
                <p className="text-slate-400 mb-6">{errorMsg}</p>
                <button onClick={reset} className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded text-white">{tCommon.error?.tryAgain || "Try Again"}</button>
             </div>
          )}
        </main>
        
        <footer className="text-center text-slate-600 text-xs py-6">
          © 2025 SoulMatrix AI. For entertainment purposes only.
        </footer>
      </div>
    </div>
  );
}
