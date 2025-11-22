
import React, { useState, useEffect } from 'react';
import { TAROT_DECK } from '../types';
import { TRANSLATIONS } from '../translations';
import { Language } from '../types';

interface Props {
  onComplete: (cards: string[]) => void;
  language: Language;
}

// Fisher-Yates Shuffle Algorithm
function shuffleArray(array: string[]) {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

const TarotSelection: React.FC<Props> = ({ onComplete, language }) => {
  // State for the shuffled deck
  const [deck, setDeck] = useState<string[]>([]);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const t = TRANSLATIONS[language].tarot;

  // Shuffle deck on mount
  useEffect(() => {
    const shuffled = shuffleArray([...TAROT_DECK, ...TAROT_DECK]); // Double deck for variety or just single
    // Let's just use the predefined list but shuffled
    setDeck(shuffleArray(TAROT_DECK));
  }, []);

  const handleCardClick = (index: number) => {
    if (selectedIndices.includes(index)) return; // Already selected

    if (selectedIndices.length < 3) {
      setSelectedIndices(prev => [...prev, index]);
    }
  };

  const getSelectedCards = () => {
    return selectedIndices.map(idx => deck[idx]);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto p-4">
      <div className="text-center mb-6 animate-fade-in">
        <h3 className="text-3xl font-light text-indigo-300 mb-2 tracking-widest">{t.title}</h3>
        <p className="text-slate-400 text-sm">{t.subtitle}</p>
        <div className="mt-2 flex gap-2 justify-center">
           {/* Progress Dots */}
           {[0, 1, 2].map(i => (
             <div key={i} className={`w-2 h-2 rounded-full transition-colors duration-300 ${selectedIndices.length > i ? 'bg-indigo-400' : 'bg-slate-700'}`} />
           ))}
        </div>
      </div>
      
      {/* Card Grid */}
      <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 w-full h-[50vh] overflow-y-auto p-4 scrollbar-thin perspective-1000">
        {deck.map((cardName, index) => {
          const isSelected = selectedIndices.includes(index);
          const delay = index * 50; // Staggered animation for entry

          return (
            <div
              key={index}
              onClick={() => handleCardClick(index)}
              style={{ animationDelay: `${delay}ms` }}
              className={`
                relative w-full aspect-[2/3] cursor-pointer group perspective-1000
                animate-fade-in-up
              `}
            >
              <div className={`
                w-full h-full transition-all duration-700 transform-style-3d
                ${isSelected ? 'rotate-y-180' : 'hover:-translate-y-2'}
              `}>
                
                {/* Front of Card (Face Down / Pattern) */}
                <div className={`
                  absolute inset-0 backface-hidden rounded-lg border border-slate-700/50
                  bg-mystic-card flex items-center justify-center overflow-hidden
                  ${isSelected ? '' : 'shadow-lg group-hover:shadow-indigo-500/30'}
                `}>
                   {/* Mystic Pattern */}
                   <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                   <div className="w-full h-full border-4 border-double border-indigo-900/50 rounded-lg m-1 flex items-center justify-center">
                      <span className="text-indigo-800 text-2xl opacity-50">✧</span>
                   </div>
                </div>

                {/* Back of Card (Face Up / Content) */}
                <div className={`
                  absolute inset-0 backface-hidden rotate-y-180 rounded-lg
                  bg-gradient-to-br from-indigo-900 to-slate-900 border border-indigo-400/50
                  flex flex-col items-center justify-center text-center p-2 shadow-[0_0_20px_rgba(99,102,241,0.4)]
                `}>
                   <span className="text-2xl mb-2 animate-pulse">🔮</span>
                   <span className="text-[10px] md:text-xs font-bold text-indigo-100 leading-tight">{cardName}</span>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Action Area */}
      <div className="mt-8 h-20 flex items-center justify-center w-full">
        {selectedIndices.length === 3 ? (
          <button
            onClick={() => onComplete(getSelectedCards())}
            className="
              px-10 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full 
              text-white font-bold tracking-widest shadow-[0_0_20px_rgba(79,70,229,0.4)] 
              hover:shadow-[0_0_30px_rgba(79,70,229,0.6)] hover:scale-105 transition-all 
              animate-float
            "
          >
            {t.reveal}
          </button>
        ) : (
          <div className="text-slate-500 text-sm animate-pulse flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-slate-500 rounded-full animate-bounce"></span>
            {t.waiting}
          </div>
        )}
      </div>
      
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.5s ease-out forwards; opacity: 0; }
      `}</style>
    </div>
  );
};

export default TarotSelection;
