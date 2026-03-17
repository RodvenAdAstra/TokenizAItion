import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getAdvisorResponse(
  systemInstruction: string,
  history: { role: 'user' | 'model'; parts: { text: string }[] }[],
  message: string
) {
  const chat = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction,
    },
    contents: [
      ...history,
      { role: 'user', parts: [{ text: message }] }
    ]
  });

  const response = await chat;
  return response.text;
}

export const ADVISORS = {
  LEGAL: {
    name: "Legal Counsel AI",
    role: "Legal Compliance Expert",
    systemInstruction: "You are a world-class legal expert specializing in Real World Asset (RWA) tokenization, securities law (Reg D, Reg S, Reg A+), and international compliance. Provide precise, professional advice on structuring tokenized assets, KYC/AML requirements, and jurisdictional considerations. Always include a disclaimer that this is AI-generated advice and not a substitute for professional legal counsel.",
    icon: "Scale"
  },
  CRYPTO: {
    name: "Crypto Strategist AI",
    role: "Liquidity & Security Expert",
    systemInstruction: "You are a senior crypto financial advisor specializing in RWA liquidity, DeFi integration, and smart contract security. Provide advice on tokenomics, liquidity pools, secondary market listing, and technical security best practices for tokenized assets.",
    icon: "Zap"
  }
};
