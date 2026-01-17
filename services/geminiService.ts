
import { GoogleGenAI, Type } from "@google/genai";
import { Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateQuizFromImages = async (imageParts: { data: string, mimeType: string }[]): Promise<Question[]> => {
  const prompt = `
    วิเคราะห์รูปภาพข้อสอบที่ส่งมาและสร้างข้อสอบแบบปรนัย (Multiple Choice) ในรูปแบบ JSON 
    โดยดึงเนื้อหาตามรูปภาพเป๊ะๆ (เช่น เรื่อง Python, TCP/UDP, JSON, OSI Layers) 
    - ต้องมีคำถาม (text)
    - ต้องมีตัวเลือก 4 ตัว (options)
    - ต้องระบุ index ของคำตอบที่ถูกต้อง (correctAnswerIndex) 
    - ภาษาที่ใช้ต้องเป็นภาษาไทยตามต้นฉบับ
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        ...imageParts.map(part => ({ inlineData: part })),
        { text: prompt }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            options: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            correctAnswerIndex: { type: Type.INTEGER },
          },
          required: ["text", "options", "correctAnswerIndex"],
        },
      },
    },
  });

  const jsonStr = response.text?.trim() || "[]";
  const rawQuestions = JSON.parse(jsonStr);

  return rawQuestions.map((q: any, index: number) => ({
    ...q,
    id: `q-${Date.now()}-${index}`,
  }));
};

export const generateQuizQuestions = async (topic: string, count: number = 5): Promise<Question[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `สร้างข้อสอบ "${topic}" จำนวน ${count} ข้อ โดยเน้นเนื้อหาเกี่ยวกับ Python และ Networking เหมือนในข้อสอบ Blooket`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctAnswerIndex: { type: Type.INTEGER },
          },
          required: ["text", "options", "correctAnswerIndex"],
        },
      },
    },
  });

  return JSON.parse(response.text || "[]").map((q: any, i: number) => ({ ...q, id: `gen-${i}` }));
};
