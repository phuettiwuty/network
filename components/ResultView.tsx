
import React from 'react';
import { QuizResult } from '../types';

interface ResultViewProps {
  result: QuizResult;
  onRestart: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ result, onRestart }) => {
  const percentage = (result.score / result.total) * 100;

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-10 duration-700">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_12px_0_rgba(0,0,0,0.1)] border-4 border-[#8c3ab3] text-center">
        <h2 className="text-4xl font-black text-slate-800 mb-2">จบเกม!</h2>
        <p className="text-slate-500 font-bold uppercase tracking-widest mb-6">สรุปผลคะแนนของคุณ</p>
        
        <div className="inline-block bg-[#f3e8ff] px-10 py-6 rounded-3xl border-4 border-[#8c3ab3]/20 mb-8">
          <div className="text-7xl font-black text-[#6e2991] mb-2">{result.score}/{result.total}</div>
          <div className="text-xl font-bold text-slate-400">({Math.round(percentage)}%)</div>
        </div>

        <div className="flex justify-center gap-6 mb-8 text-2xl font-black">
           <div className="flex flex-col items-center">
              <span className="text-yellow-500">💰</span>
              <span className="text-slate-700">+{result.goldEarned}</span>
           </div>
        </div>

        <button
          onClick={onRestart}
          className="w-full py-5 bg-[#6e2991] hover:bg-[#8c3ab3] text-white font-black text-2xl rounded-2xl transition-all shadow-[0_8px_0_#4a1961] active:translate-y-2 active:shadow-none"
        >
          เล่นใหม่อีกครั้ง
        </button>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-black text-white text-center uppercase tracking-widest">เฉลยข้อสอบ</h3>
        {result.questions.map((q, idx) => {
          const isCorrect = result.userAnswers[idx] === q.correctAnswerIndex;
          return (
            <div key={idx} className={`p-6 rounded-2xl bg-white border-b-4 ${isCorrect ? 'border-green-500' : 'border-red-500'}`}>
              <div className="flex gap-4">
                <span className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-bold text-white ${isCorrect ? 'bg-green-500' : 'bg-red-500'}`}>
                  {isCorrect ? '✓' : '✗'}
                </span>
                <div>
                  <p className="font-bold text-slate-800 mb-2">{q.text}</p>
                  <p className="text-sm text-slate-500">
                    ตอบ: <span className="text-green-600 font-bold">{q.options[q.correctAnswerIndex]}</span>
                  </p>
                  {!isCorrect && (
                    <p className="text-sm text-red-400">
                      คุณตอบ: {q.options[result.userAnswers[idx]]}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
