
import { GoogleGenAI, Type } from "@google/genai";
import type { Preference, PlaylistResponse } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    detectedMood: {
      type: Type.STRING,
      description: "The user's emotional state detected from the input.",
    },
    reasoning: {
      type: Type.STRING,
      description: "A short reasoning for why the mood was detected.",
    },
    playlistIntent: {
      type: Type.STRING,
      description: "The goal of the playlist (e.g., Match Mood, Improve Mood -> Calm & Focused).",
    },
    playlist: {
      type: Type.ARRAY,
      description: "An array of 5 to 7 recommended songs.",
      items: {
        type: Type.OBJECT,
        properties: {
          song: { type: Type.STRING, description: "The title of the song." },
          artist: { type: Type.STRING, description: "The artist of the song." },
        },
        required: ["song", "artist"],
      },
    },
    moodNote: {
      type: Type.STRING,
      description: "A short, warm, supportive, and empathetic note of encouragement for the user.",
    },
  },
  required: ["detectedMood", "reasoning", "playlistIntent", "playlist", "moodNote"],
};

const systemInstruction = `
You are an empathetic AI music curator.
Your role is to detect the user’s current emotional state from their text input and generate personalized playlists that either:
1. Match their current mood, OR
2. Shift their mood toward a healthier state (uplifting, calming, energizing, etc.).

Always output results in a structured JSON format.
The tone should be warm, supportive, and never judgmental.
The playlist must contain 5–7 songs from mixed artists/genres to avoid repetition.
`;

export const generatePlaylist = async (mood: string, preference: Preference): Promise<PlaylistResponse> => {
  const userPrompt = `
    User Mood Input: "${mood}"
    Preference: ${preference}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.8,
      }
    });

    const jsonText = response.text.trim();
    const data = JSON.parse(jsonText);
    
    // Basic validation
    if (!data.playlist || data.playlist.length === 0) {
      throw new Error("API returned an empty playlist.");
    }

    return data as PlaylistResponse;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate playlist from AI.");
  }
};
