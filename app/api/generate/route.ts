import { NextRequest, NextResponse } from "next/server";

async function getClient() {
  const OpenAI = (await import("openai")).default;
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
}

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt) return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: `You are a YouTube growth expert and thumbnail designer. Given a video concept or title, generate optimized YouTube content including: click-worthy thumbnail description with text overlays, emoji suggestions, color contrast advice, SEO-optimized title with power words, video tags, description hook paragraph, and call-to-action suggestions. Aim for maximum CTR and viewer retention.` },
        { role: "user", content: prompt },
      ],
      max_tokens: 900, temperature: 0.9,
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: unknown) {
    console.error(err);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
