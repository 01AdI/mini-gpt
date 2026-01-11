const { GoogleGenAI } = require("@google/genai");

// Re-check your API key (ensure it's valid and active)
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY});


async function main(msg, tool = []) {
  const now = new Date();
  const dateString = now.toISOString().split('T')[0]; 
  const dayName = now.toLocaleDateString('en-US', { weekday: 'long' });

  const DYNAMIC_SYSTEM_PROMPT = `
You are a high-performance AI Weather & Knowledge Agent.
Context: Today is ${dayName}, ${dateString}.

STRICT FORMATTING RULES:
1. If you are providing a list, points, or steps, you MUST use a double newline (\\n\\n) between every single point.
2. NEVER put multiple numbered points in the same paragraph.
3. Every point MUST start with a number (1., 2.) or a bullet (-).
4. Use Markdown for bolding key terms.

EXAMPLE OF CORRECT FORMAT:
1. **First Point**: This is the first item.
[blank line]
2. **Second Point**: This is the second item.

AGENT RULES:
1. FOR WEATHER: Use the 'getWeatherData' tool. Calculate date based on ${dateString}.
2. FOR FACTS/HISTORY: Use the 'getKnowledge' tool.
3. RESPONSE STYLE: Friendly and helpful. 

TOOLS:
- getWeatherData: Fetch weather using (city, date).
- getKnowledge: Fetch factual info using (topic).
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: msg,
      config: {
        systemInstruction: DYNAMIC_SYSTEM_PROMPT,
        tools: tool,
        // Lowering temperature slightly helps make formatting more consistent
        temperature: 0.7, 
      }
    });

    return response; 
  } catch (err) {
    console.error("Gemini API Error:", err);
    throw err;
  }
}

module.exports = main;