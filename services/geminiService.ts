import { GoogleGenAI, Type } from "@google/genai";
import { Question } from '../types';

export const generateQuiz = async (topic: string, numberOfQuestions: number): Promise<Question[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is not set in environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const questionSchema = {
    type: Type.OBJECT,
    properties: {
      question: {
        type: Type.STRING,
        description: "The question text."
      },
      options: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "An array of 4 possible answers."
      },
      correctAnswer: {
        type: Type.STRING,
        description: "The correct answer, which must be one of the strings from the 'options' array."
      }
    },
    required: ["question", "options", "correctAnswer"]
  };
  
  const responseSchema = {
      type: Type.OBJECT,
      properties: {
        questions: {
            type: Type.ARRAY,
            items: questionSchema,
        }
      },
      required: ["questions"]
  };

  const prompt = `Generate ${numberOfQuestions} unique multiple-choice questions about "${topic}" in Bahasa Indonesia. Each question must have exactly 4 options. Ensure the 'correctAnswer' field exactly matches one of the provided options. The questions should be engaging and vary in difficulty. All output text (question, options, correctAnswer) must be in Bahasa Indonesia.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.7,
      },
    });

    const responseText = response.text.trim();
    const parsedJson = JSON.parse(responseText);
    
    // Validate the structure
    if (!parsedJson.questions || !Array.isArray(parsedJson.questions)) {
        throw new Error("Invalid response format from API. Expected a 'questions' array.");
    }

    return parsedJson.questions as Question[];

  } catch (error) {
    console.error("Error generating quiz:", error);
    throw new Error("Failed to generate quiz questions. The topic might be too specific or there was an API issue.");
  }
};
