import Job from "../models/Job.js";
import buildRecommendationPrompt from "../utils/aiHelper.js";

export const getJobRecommendations = async (req, res) => {
    try {
        const jobs = await Job.find({ status: "open" });
        console.log("Jobs found:", jobs.length);
        console.log("Gemini Key exists:", !!process.env.GEMINI_API_KEY);
        
        const prompt = buildRecommendationPrompt(req.user.name, jobs);
        
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }]
                })
            }
        );

        const data = await response.json();
        console.log("Gemini response:", JSON.stringify(data));
        
        const text = data.candidates[0].content.parts[0].text;
        res.status(200).json({ recommendations: text });
    } catch (error) {
        console.log("AI Error:", error.message);
        res.status(500).json({ message: error.message });
    }
};