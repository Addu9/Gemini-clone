const apiKey = "AIzaSyCsvJCF5vgn4qF-lGtgQifYx_ifMrlG0F4";

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey : "AIzaSyCsvJCF5vgn4qF-lGtgQifYx_ifMrlG0F4"});

export const main = async(prompt) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });
  console.log(response.text);
  return response.text;
}

