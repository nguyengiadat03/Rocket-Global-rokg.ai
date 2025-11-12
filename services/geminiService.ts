
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// The setup assumes `process.env.API_KEY` is available in the environment.
const API_KEY = process.env.API_KEY;

// A simple check to see if the API_KEY is placeholder.
// In a real app, you'd have more robust checks.
const isApiKeyAvailable = API_KEY && API_KEY !== "YOUR_API_KEY_HERE";

let ai: GoogleGenAI | null = null;
if (API_KEY) {
  // FIX: Initialize GoogleGenAI with a named apiKey parameter.
  ai = new GoogleGenAI({ apiKey: API_KEY });
}

interface ChatResponse {
  success: boolean;
  message: string;
}

/**
 * Sends a message to the Gemini API and returns a streamed response.
 * This is a stubbed function for demonstration.
 * @param message The message to send.
 * @returns A mocked response from the AI.
 */
export const sendChatMessage = async (message: string): Promise<ChatResponse> => {
  console.log("Sending message to Gemini:", message);

  if (!ai) {
    console.warn("Gemini API key not configured. Returning a mock response.");
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
    return {
      success: true,
      message: "Đây là câu trả lời mẫu từ AI. Vui lòng cấu hình API key để nhận câu trả lời thật.",
    };
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `User question: "${message}". Please provide a helpful and concise answer in Vietnamese.`,
    });
    
    // FIX: Directly access the `text` property from the response object.
    return {
        success: true,
        message: response.text
    };

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return {
      success: false,
      message: "Đã có lỗi xảy ra khi kết nối tới AI. Vui lòng thử lại sau.",
    };
  }
};
