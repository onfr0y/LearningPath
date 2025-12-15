"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { LearningPath } from "@/lib/types";
import { generateLearningPath } from "@/lib/ai-service"; // Import mock for fallback

const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export async function getLearningPathAction(topic: string): Promise<LearningPath | null> {
    if (!genAI) {
        console.warn("Gemini API key not found, using mock data.");
        return await generateLearningPath(topic);
    }

    // List of models to try in order of preference
    const modelsToTry = ["gemini-2.0-flash-exp", "gemini-1.5-flash", "gemini-1.5-pro"];

    for (const modelName of modelsToTry) {
        try {
            console.log(`Trying model: ${modelName}`);
            const model = genAI.getGenerativeModel({ model: modelName });

            const prompt = `
            You are an expert video content curator.
            Topic: "${topic}"
            
            Task: Create a learning path where EVERY resource is a specific, playable YouTube video with a known ID.
            
            Constraint: You MUST provide the 11-character YouTube Video ID (e.g. "dQw4w9WgXcQ") for every single recommendation.
            Do NOT provide search links.
            If you are not 100% sure of an ID for a specific niche video, swap it for a famous, well-known tutorial on the same standard topic where you DO know the ID (e.g. from FreeCodeCamp, CrashCourse, TED, etc.).

            Output JSON structure:
            {
              "topic": "${topic}",
              "description": "Short description.",
              "steps": [
                {
                  "id": "step-1",
                  "title": "Step Title",
                  "description": "Description",
                  "duration": "Duration",
                  "status": "locked", 
                  "resources": [
                    {
                      "id": "res-1",
                      "title": "Video Title",
                      "videoId": "11_CHAR_ID", 
                      "channelName": "Channel Name",
                      "duration": "10:00"
                    }
                  ]
                }
              ]
            }
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();
            const data = JSON.parse(cleanedText);

            data.steps.forEach((step: any) => {
                step.resources.forEach((res: any) => {
                    let vidId = res.videoId;
                    if (!vidId || vidId.length !== 11) {
                        vidId = "k2W8aGfq51Y";
                        res.title = `(AI Suggested) ${res.title}`;
                    }

                    res.url = `https://www.youtube.com/watch?v=${vidId}`;
                    res.thumbnailUrl = `https://img.youtube.com/vi/${vidId}/mqdefault.jpg`;
                });
            });

            return data as LearningPath;

        } catch (error: any) {
            console.warn(`Model ${modelName} failed:`, error.message?.substring(0, 100)); // Log brief error
            // Continue to next model loop
        }
    }

    // If all models fail, return fallback
    console.error("All Gemini models failed. Using fallback.");
    return await generateLearningPath(topic);
}
