import { callLLM } from "../utils/openai.js";

export async function summarizer(data) {
  const prompt = `Summarize this:\n${data}`;
  return await callLLM(prompt);
}