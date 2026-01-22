
import { GoogleGenAI, Type } from "@google/genai";
import { Task } from '../types';

export const generateSuggestedTasks = async (projectName: string, description: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a list of 5 actionable project tasks for a project titled "${projectName}" with description: "${description}".`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            priority: { type: Type.STRING, enum: ['Low', 'Medium', 'High'] },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ['title', 'description', 'priority']
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return [];
  }
};

export const getProjectHealthReport = async (tasks: Task[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const taskSummary = tasks.map(t => `- ${t.title} (${t.status}, ${t.priority})`).join('\n');
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the following tasks and provide a concise status report (health summary, risks, and next steps):\n\n${taskSummary}`,
  });

  return response.text;
};
