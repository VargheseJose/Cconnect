
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { HANDBOOK_CONTENT, SYSTEM_INSTRUCTION } from '../constants';

if (!process.env.API_KEY) {
  console.error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

let chat: Chat | null = null;

function initializeChat(): Chat {
    if (!chat) {
        chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
            },
        });
    }
    return chat;
}

export async function getChatResponse(userMessage: string): Promise<string> {
    if (!process.env.API_KEY) {
        throw new Error("Gemini API key is not configured.");
    }

    try {
        const chatInstance = initializeChat();
        const fullPrompt = `DOCUMENT CONTENT:\n---\n${HANDBOOK_CONTENT}\n---\n\nUSER QUESTION: ${userMessage}`;
        
        const response: GenerateContentResponse = await chatInstance.sendMessage({ message: fullPrompt });
        
        if (response && response.text) {
            return response.text;
        } else {
            throw new Error("Received an empty response from the AI.");
        }
    } catch (error) {
        console.error("Error fetching response from Gemini API:", error);
        if (error instanceof Error) {
           throw new Error(`Failed to get response from AI: ${error.message}`);
        }
        throw new Error("An unknown error occurred while communicating with the AI.");
    }
}
