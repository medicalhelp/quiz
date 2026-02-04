
import React, { useState, useEffect, useCallback } from 'react';
import { Question, ViewType, Status } from './types';
import { INITIAL_QUESTIONS, COLORS } from './constants';
import { Card } from './components/Card';
import { ListView } from './components/ListView';
import { ActionButton } from './components/ActionButton';
import { List, X, Check, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [view, setView] = useState<ViewType>('SINGLE');
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Initialize with a random question
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * INITIAL_QUESTIONS.length);
    setCurrentIndex(randomIndex);
  }, []);

  const currentQuestion = currentIndex >= 0 ? questions[currentIndex] : null;

  const pickNextRandom = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      const pool = questions.filter(q => q.status !== Status.ANSWERED);
      if (pool.length === 0) {
        const randomIndex = Math.floor(Math.random() * questions.length);
        setCurrentIndex(randomIndex);
      } else {
        const randomIndexInPool = Math.floor(Math.random() * pool.length);
        const actualIndex = questions.findIndex(q => q.id === pool[randomIndexInPool].id);
        setCurrentIndex(actualIndex);
      }
      setIsTransitioning(false);
    }, 450);
  }, [questions]);

  const handleAction = (status: Status) => {
    if (currentIndex === -1) return;

    const updatedQuestions = [...questions];
    updatedQuestions[currentIndex] = {
      ...updatedQuestions[currentIndex],
      status
    };
    setQuestions(updatedQuestions);
    pickNextRandom();
  };

  const handleSelectFromList = (question: Question) => {
    const index = questions.findIndex(q => q.id === question.id);
    if (index !== -1) {
      setCurrentIndex(index);
      setView('SINGLE');
    }
  };

  return (
    <div 
      className="fixed inset-0 flex flex-col transition-colors duration-700 select-none overflow-hidden"
      style={{ backgroundColor: COLORS.background }}
    >
      {/* Top Header - Menu button in the top right as per design */}
      <header className="absolute top-0 left-0 right-0 p-8 flex justify-end items-center z-40">
        <button 
          onClick={() => setView('LIST')}
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/5 shadow-md hover:bg-white/20 transition-all active:scale-90"
        >
          <List className="w-6 h-6" style={{ color: COLORS.text }} />
        </button>
      </header>

      {/* Central Question Content */}
      <main className="flex-1 relative overflow-hidden flex items-center justify-center">
        <Card question={currentQuestion} isVisible={!isTransitioning} />
      </main>

      {/* Footer Controls */}
      <footer className="pb-10 flex flex-col items-center gap-8 z-40">
        <div className="flex items-center justify-center gap-8">
          {/* Skip Button */}
          <ActionButton 
            label="SKIP" 
            colorClass="bg-[#e47d81]"
            icon={<X className="w-8 h-8 text-white/90 stroke-[2.5px]" />}
            onClick={() => handleAction(Status.SKIPPED)}
          />

          {/* Refresh Button */}
          <button 
            onClick={pickNextRandom}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/5 transition-all group active:scale-90"
            title="Randomize"
          >
            <RefreshCw className="w-5 h-5 opacity-40 group-hover:opacity-80" style={{ color: COLORS.text }} />
          </button>

          {/* Got it Button */}
          <ActionButton 
            label="GOT IT" 
            colorClass="bg-[#6dbd62]"
            icon={<Check className="w-8 h-8 text-white/90 stroke-[2.5px]" />}
            onClick={() => handleAction(Status.ANSWERED)}
          />
        </div>

        {/* Dash Progress Bar */}
        <div className="w-full max-w-lg flex justify-center gap-1.5 px-6">
          {questions.map((q, i) => (
            <div 
              key={q.id}
              className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                i === currentIndex 
                  ? 'bg-white' 
                  : q.status === Status.ANSWERED 
                    ? 'bg-[#6dbd62]/50' 
                    : q.status === Status.SKIPPED 
                      ? 'bg-[#e47d81]/40' 
                      : 'bg-white/20'
              }`}
            />
          ))}
        </div>
      </footer>

      {/* Overlay Views */}
      {view === 'LIST' && (
        <ListView 
          questions={questions} 
          onClose={() => setView('SINGLE')} 
          onSelectQuestion={handleSelectFromList}
        />
      )}
    </div>
  );
};

export default App;
