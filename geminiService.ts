
import { GoogleGenAI, Type } from "@google/genai";
import { AgendaItem, MockEmail } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const parseNaturalLanguageEvent = async (text: string): Promise<Partial<AgendaItem>> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Extraia os detalhes do evento desta frase: "${text}". Se não houver data, use o dia de amanhã.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          date: { type: Type.STRING, description: "Formato YYYY-MM-DD" },
          time: { type: Type.STRING, description: "Formato HH:mm" },
          description: { type: Type.STRING },
          category: { type: Type.STRING, enum: ['work', 'personal', 'health', 'other'] }
        },
        required: ["title", "date", "time", "category"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Erro ao processar JSON da IA", e);
    return {};
  }
};

export const extractTasksFromEmail = async (email: MockEmail): Promise<AgendaItem[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analise este e-mail e extraia todos os possíveis compromissos ou tarefas mencionadas:
    Remetente: ${email.sender}
    Assunto: ${email.subject}
    Conteúdo: ${email.body}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            date: { type: Type.STRING },
            time: { type: Type.STRING },
            description: { type: Type.STRING },
            category: { type: Type.STRING, enum: ['work', 'personal', 'health', 'other'] }
          },
          required: ["title", "date", "time"]
        }
      }
    }
  });

  try {
    const tasks = JSON.parse(response.text);
    return tasks.map((t: any) => ({
      ...t,
      id: Math.random().toString(36).substr(2, 9),
      fromEmail: true
    }));
  } catch (e) {
    console.error("Erro ao extrair tarefas do e-mail", e);
    return [];
  }
};
