
import { GoogleGenAI } from "@google/genai";

// Fixed: Initializing GoogleGenAI with the correct named parameter and using process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFashionAdvice = async (userInput: string, products: string) => {
  const prompt = `
    Você é o Personal Stylist da B-S32 Store, uma loja baseada em Moçambique. Sua missão é ajudar clientes a escolherem roupas.
    Aqui está a lista de produtos disponíveis em nossa loja (preços em Meticais Moçambicanos - Mzn):
    ${products}

    O cliente disse: "${userInput}"

    Por favor, forneça uma recomendação de estilo amigável e profissional.
    1. Sugira um ou dois looks completos baseados no catálogo.
    2. Dê dicas de como combinar cores.
    3. Quando mencionar preços, use sempre a moeda Mzn.
    4. Seja breve e encorajador.
    Responda em Português do Brasil (com tom adequado para clientes em Moçambique).
  `;

  try {
    // Fixed: Using ai.models.generateContent directly with model name and prompt.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    // Fixed: Accessing the .text property directly (not as a function).
    return response.text || "Desculpe, não consegui processar seu pedido de estilo agora. Tente novamente!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Ocorreu um erro ao consultar o Stylist AI. Verifique sua conexão.";
  }
};
