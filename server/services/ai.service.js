import genAI from "../config/ai.js";

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const CHAT_HISTORY_LIMIT = Number(process.env.CHAT_HISTORY_LIMIT || 10);

export const getChatHistoryLimit = () => CHAT_HISTORY_LIMIT;

export const streamAI = async ({ message, mode, contents }, onChunk) => {
    const finalContents = contents || [
        {
            role: "user",
            parts: [{
                text: mode === "ask"
                    ? `Answer in 40-50 words only. Be concise.\n\nQuestion: ${message}`
                    : message,
            }],
        },
    ];

    const result = await genAI.models.generateContentStream({
        model: GEMINI_MODEL,
        contents: finalContents,
    });

    let fullText = "";

    for await (const chunk of result) {
        const text =
            chunk?.text ||
            chunk?.candidates?.[0]?.content?.parts?.[0]?.text ||
            "";

        if (text) {
            fullText += text;
            onChunk?.(text);
        }
    }

    return fullText;
};

export const getAskAIResponse = async (messages, question) => {
    const context = messages
        .slice(-CHAT_HISTORY_LIMIT)
        .map((m) => `${m.role}: ${m.content}`)
        .join("\n");

    const prompt = `
You are a helpful AI assistant.

Chat context:
${context}

User question:
${question}

Rules:
- Answer in max 40-50 words
- Be concise and relevant to context
`;

    const result = await genAI.models.generateContent({
        model: GEMINI_MODEL,
        contents: [
            {
                role: "user",
                parts: [{ text: prompt }],
            },
        ],
    });

    return (
        result?.text ||
        result?.candidates?.[0]?.content?.parts?.[0]?.text ||
        ""
    );
};
