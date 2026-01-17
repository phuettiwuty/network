
import React, { useState } from 'react';
import { Question } from '../types';

interface QuizViewProps {
  questions: Question[];
  onFinish: (answers: number[]) => void;
  onAnswerCorrect: () => void;
}

const colors = [
  'bg-[#e91e63] hover:bg-[#c2185b] border-[#c2185b]', // Red
  'bg-[#2196f3] hover:bg-[#1976d2] border-[#1976d2]', // Blue
  'bg-[#4caf50] hover:bg-[#388e3c] border-[#388e3c]', // Green
  'bg-[#ff9800] hover:bg-[#f57c00] border-[#f57c00]', // Orange
];

export const QuizView: React.FC<QuizViewProps> = ({ questions, onFinish, onAnswerCorrect }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isShowingFeedback, setIsShowingFeedback] = useState(false);
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);

  const currentQuestion = questions[currentIndex];

  const handleAnswer = (idx: number) => {
    if (isShowingFeedback) return;

    const correct = idx === currentQuestion.correctAnswerIndex;
    setLastCorrect(correct);
    setIsShowingFeedback(true);
    
    if (correct) onAnswerCorrect();

    setTimeout(() => {
      const newAnswers = [...answers, idx];
      if (currentIndex < questions.length - 1) {
        setAnswers(newAnswers);
        setCurrentIndex(prev => prev + 1);
        setIsShowingFeedback(false);
        setLastCorrect(null);
      } else {
        onFinish(newAnswers);
      }
    }, 1000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-8 animate-in fade-in duration-500">
      <div className="bg-white p-16 rounded-[3rem] shadow-[0_15px_0_rgba(0,0,0,0.1)] text-center relative overflow-hidden border-4 border-[#8c3ab3]/10">
        {isShowingFeedback && (
          <div className={`absolute inset-0 flex items-center justify-center animate-in zoom-in duration-200 z-10 ${lastCorrect ? 'bg-[#4caf50]' : 'bg-[#e91e63]'}`}>
            <div className="flex flex-col items-center">
               <span className="text-8xl mb-4">{lastCorrect ? '✅' : '❌'}</span>
               <span className="text-5xl text-white font-black uppercase tracking-widest drop-shadow-md">
                 {lastCorrect ? 'Correct!' : 'Incorrect!'}
               </span>
            </div>
          </div>
        )}
        <h3 className="text-4xl font-black text-slate-800 leading-[1.3] max-w-2xl mx-auto">
          {currentQuestion.text}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[400px]">
        {currentQuestion.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleAnswer(idx)}
            className={`${colors[idx]} text-white p-8 rounded-[2rem] shadow-[0_10px_0_rgba(0,0,0,0.2)] active:shadow-none active:translate-y-2 transition-all flex items-center justify-center text-center font-black text-2xl leading-tight border-b-8`}
          >
            {option}
          </button>
        ))}
      </div>
      
      <div className="flex justify-between items-center px-4">
        <div className="flex gap-2">
           {questions.map((_, i) => (
             <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i === currentIndex ? 'w-8 bg-white' : 'w-2 bg-white/30'}`} />
           ))}
        </div>
        <span className="text-white font-black text-xl uppercase tracking-tighter italic">
          Question {currentIndex + 1} of {questions.length}
        </span>
      </div>
    </div>
  );
};
