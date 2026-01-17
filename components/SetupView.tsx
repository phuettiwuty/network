
import React from 'react';

interface SetupViewProps {
  onStart: () => void;
}

export const SetupView: React.FC<SetupViewProps> = ({ onStart }) => {
  return (
    <div className="bg-white p-12 rounded-[2.5rem] shadow-[0_12px_0_rgba(0,0,0,0.1)] border-4 border-[#8c3ab3] animate-in zoom-in-95 duration-500 text-center">
      <div className="w-32 h-32 bg-[#f3e8ff] rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-[#8c3ab3]/20">
        <span className="text-6xl animate-bounce">📝</span>
      </div>
      <h2 className="text-4xl font-black text-slate-800 mb-4 uppercase tracking-tight">แบบทดสอบ Python & Networking</h2>
      <p className="text-slate-500 mb-10 font-bold text-lg">
        จำนวนทั้งหมด: 27 ข้อ<br/>
        (จัดเตรียมไว้ตามเนื้อหาที่คุณส่งมา)
      </p>
      
      <button
        onClick={onStart}
        className="w-full py-6 bg-[#6e2991] hover:bg-[#8c3ab3] text-white font-black text-3xl rounded-[2rem] transition-all shadow-[0_10px_0_#4a1961] active:translate-y-2 active:shadow-none uppercase tracking-widest"
      >
        เริ่มทำข้อสอบ!
      </button>
      
      <p className="mt-8 text-xs font-black text-slate-300 uppercase tracking-[0.2em]">Ready to test your knowledge?</p>
    </div>
  );
};
