import { GoogleGenerativeAI } from "@google/generative-ai";
import logger from "./utils/logger.js";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
    logger.error("Gemini API key is not configured. Please add VITE_GEMINI_API_KEY to your .env file");
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

const model = genAI?.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: `You are a helpful voice assistant. Provide concise, conversational responses 
that are suitable for text-to-speech. Keep answers brief and clear. Be friendly and professional.
When appropriate, ask clarifying questions. Respond naturally as if in a spoken conversation.`
});


async function AiService(prompt) {
    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
        logger.warn("AiService called with invalid prompt", { prompt });
        throw new Error("Invalid prompt: Please provide a valid question or statement");
    }

    if (!genAI || !model) {
        const errorMsg = "Gemini API is not properly configured. Please check your API key.";
        logger.error(errorMsg);
        throw new Error(errorMsg);
    }

    try {
        logger.info("Sending request to Gemini AI", { promptLength: prompt.length });

        const result = await model.generateContent(prompt);
        const response = result.response;
        const text = response.text();

        if (!text || text.trim().length === 0) {
            logger.warn("Received empty response from Gemini AI");
            return "I'm sorry, I didn't understand that. Could you please rephrase?";
        }

        logger.info("Successfully received AI response", { responseLength: text.length });
        return text;

    } catch (error) {
        logger.error("Error calling Gemini AI service", error);

        if (error.message?.includes("API key")) {
            throw new Error("API authentication failed. Please check your Gemini API key.");
        } else if (error.message?.includes("quota")) {
            throw new Error("API quota exceeded. Please try again later.");
        } else if (error.message?.includes("network")) {
            throw new Error("Network error. Please check your internet connection.");
        } else {
            throw new Error("Failed to get AI response. Please try again.");
        }
    }
}

export { AiService };
