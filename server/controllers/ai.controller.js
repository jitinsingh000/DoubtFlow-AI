import ai from "../config/ai.js";

export const generateAIResponse = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ error: "Message required" });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3-flash",
            contents: message,
        });

        return res.json({
            success: true,
            reply: response.text,
        });

    } catch (err) {
        console.error("AI ERROR:", err);
        return res.status(500).json({
            success: false,
            error: "AI service failed",
        });
    }
};