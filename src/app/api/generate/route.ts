import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { OpenAI } = await import("openai");
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const body = await req.json();
    const { bodyType, personalStyle, lifestyle, budget, climate, existingWardrobeItems } = body;

    const prompt = `You are an expert personal stylist and wardrobe consultant. Generate a comprehensive AI Personal Styling Report & Capsule Wardrobe Plan based on the following inputs:

**Inputs:**
- Body Type: ${bodyType || "Not specified"}
- Personal Style: ${personalStyle || "Not specified"}
- Lifestyle: ${lifestyle || "Not specified"}
- Budget: ${budget || "Not specified"}
- Climate: ${climate || "Not specified"}
- Existing Wardrobe Items: ${existingWardrobeItems || "Not specified"}

**Output a detailed report with these sections:**

## 1. Personal Styling Tips
Provide 6-8 personalized styling tips specific to their body type, including: silhouette recommendations, proportion tips, color advice, and specific garment suggestions that flatter their shape.

## 2. 30-Piece Capsule Wardrobe List
Organize exactly 30 essential wardrobe pieces across these categories:
- Tops (8 pieces)
- Bottoms (5 pieces)
- Dresses/Jumpsuits (3 pieces)
- Outerwear (4 pieces)
- Shoes (5 pieces)
- Accessories/Bags (5 pieces)
For each piece, specify: item description, fabric/material suggestion, color, and estimated budget range.

## 3. Outfit Combinations
Provide 10-15 specific outfit combinations that maximize versatility from the capsule wardrobe pieces. List them as "Outfit #X: [Top] + [Bottom] + [Shoes] + [Accessory] — Occasion: [when to wear]"

## 4. Shopping Priorities
Rank the top 8-10 shopping priorities (missing key pieces) with specific purchasing guidance including: where to shop at their budget tier, what to look for, and approximate cost ranges.

## 5. Style Evolution Notes
Provide 3-4 actionable tips for evolving their personal style over the next 6 months.

Format everything clearly with headers and lists. Be specific, practical, and personally tailored.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: "You are a world-class personal stylist and wardrobe consultant with expertise in body type analysis, color theory, and capsule wardrobe design. Provide practical, inspiring, and personalized style guidance.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.8,
      max_tokens: 2500,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    console.error("Generate error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
