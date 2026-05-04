import 'dotenv/config';
import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const run = async () => {
    try {
        const response = await genAI.models.list();
        
        console.log("--- RAW RESPONSE START ---");
        console.log(JSON.stringify(response, null, 2));
        console.log("--- RAW RESPONSE END ---");

        if (response && response.models) {
            console.log("SUCCESS! Available models:", response.models.map(m => m.name));
        } else {
            console.log("The 'models' property is missing from the response.");
        }
    } catch (err) {
        console.error("DEBUG ERROR:", err);
    }
};

run();