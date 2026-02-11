import { NextResponse } from 'next/server';

export async function GET() {
  const apiKey = process.env.OPENAI_API_KEY;
  const hasKey = !!apiKey;

  let openaiReachable = false;

  if (hasKey) {
    try {
      const res = await fetch('https://api.openai.com/v1/models', {
        headers: { Authorization: `Bearer ${apiKey}` },
        signal: AbortSignal.timeout(5000),
      });
      openaiReachable = res.ok;
    } catch {
      openaiReachable = false;
    }
  }

  const status = hasKey && openaiReachable ? 'ok' : hasKey ? 'degraded' : 'error';

  return NextResponse.json({
    status,
    openai: hasKey && openaiReachable,
    hasKey,
    timestamp: new Date().toISOString(),
    message:
      status === 'ok'
        ? 'Todos os serviços operacionais'
        : status === 'degraded'
          ? 'API key configurada mas a API OpenAI não está acessível'
          : 'API key não configurada — adicione OPENAI_API_KEY ao .env.local',
  });
}
