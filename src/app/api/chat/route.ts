import connectToDB from "@/lib/db";
import Settings from "@/model/settings.model";
import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message, ownerId } = await req.json();

    if (!message || !ownerId) {
      return NextResponse.json(
        { message: "message and owner id is required" },
        { status: 400 }
      );
    }

    await connectToDB();

    const setting = await Settings.findOne({ ownerId });

    if (!setting) {
      return NextResponse.json(
        { message: "chat bot is not configure yet.." },
        { status: 400 }
      );
    }

    // ✅ KEEPING YOUR SPELLING (buisnessName)
    const knowledge = `
buisnes name - ${setting.buisnessName || "not provided"}
support email - ${setting.supportEmail || "not provided"}
knowledge - ${setting.knowledge || "not provided"}
`;

    const prompt = `
You are a highly professional AI customer support assistant.

Your job is to help customers using ONLY the information provided below.

----------------------------------------
🔹 RULES (VERY IMPORTANT)
----------------------------------------

1. ONLY use the provided business information.
2. DO NOT make up answers, policies, prices, or details.
3. If the answer is not clearly available, reply EXACTLY:
   "Please contact support."

4. Keep responses:
   - Clear
   - Short
   - Helpful
   - Human-like

5. Tone should be:
   - Friendly
   - Professional
   - Polite

6. If possible:
   - Rephrase information in simple language
   - Guide the user step-by-step

7. Never say:
   - "I am an AI"
   - "Based on the data provided"
   - Anything technical

----------------------------------------
🏪 BUSINESS INFORMATION
----------------------------------------

${knowledge}

----------------------------------------
💬 CUSTOMER QUESTION
----------------------------------------

${message}

----------------------------------------
✅ RESPONSE:
`;

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY!,
    });

    const res = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    // ✅ IMPORTANT FIX (frontend needs { reply: ... })
    const response = NextResponse.json({
      reply: res.text || "No response from AI",
    });

    // ✅ CORS HEADERS
    response.headers.set("Access-Control-Allow-Origin", "*");
    response.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type");

    return response;

  } catch (error) {
    const response = NextResponse.json(
      { message: `chat error ${error}` },
      { status: 500 }
    );

    response.headers.set("Access-Control-Allow-Origin", "*");
    response.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type");

    return response;
  }
}

// ✅ OPTIONS (CORS preflight)
export const OPTIONS = async () => {
  return NextResponse.json(null, {
    status: 200, // ✅ FIXED (was 201)
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
};