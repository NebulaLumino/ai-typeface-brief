import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;

async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        baseURL: 'https://api.deepseek.com/v1'
      });
    })();
  }
  return _clientPromise;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const f1: string = body.f1 || '';
    const f2: string = body.f2 || '';
    const f3: string = body.f3 || '';
    const f4: string = body.f4 || '';
    const userContent = `Brand Personality: ${f1}\nIntended Medium: ${f2}\nCultural Context: ${f3}\nLegibility Requirements: ${f4}`;
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: 'You are a master typographer and type designer. Given brand personality, intended medium, cultural context, and legibility requirements, generate a comprehensive typeface design brief including: typeface classification and historical reference, personality traits and emotional qualities the type should convey, key letterform characteristics (stroke contrast, proportions, terminals, etc.), suitable weights and styles to develop, legibility considerations for the medium and audience, cultural and contextual considerations, sample glyphs and character set recommendations, and technical specifications. Format with clear sections.' },
        { role: 'user', content: userContent },
      ]
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}