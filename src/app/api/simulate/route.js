import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { question, questionEn, answer, archetype, archetypeStyle, category, timeSpent, timeLimit } = body;

    if (!answer || !question) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          feedback:
            'API key não configurada. Configure OPENAI_API_KEY em .env.local para obter feedback personalizado.\n\n' +
            '💡 Dica genérica: Tente usar o método STAR (Situação, Tarefa, Ação, Resultado) nas suas respostas.',
        },
        { status: 200 }
      );
    }

    const isOverTime = timeSpent > parseInt(timeLimit) || 0;

    const systemPrompt = `You are a Portuguese job interview evaluator. You simulate a "${archetype}" interviewer with the style: "${archetypeStyle}".

Your task: evaluate the candidate's answer to an interview question.

RULES:
- Respond ONLY in European Portuguese (pt-PT)
- Be concise (max 150 words)
- Give specific, actionable feedback
- Note if the answer was too long or too short
- If the candidate went over time (${isOverTime ? 'YES - they went over the time limit' : 'no'}), mention it
- Reference the STAR method when applicable
- Match the interviewer archetype personality in your tone
- End with one specific improvement suggestion

FORMAT your response as:
📊 Avaliação: [brief score impression]
💬 Feedback: [main feedback]
🎯 Melhoria: [one specific tip]`;

    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: systemPrompt },
          {
            role: 'user',
            content: `Pergunta: ${question}\n(${questionEn})\nCategoria: ${category}\nTempo: ${timeSpent}s / limite: ${timeLimit}\n\nResposta do candidato:\n"${answer}"`,
          },
        ],
        temperature: 0.7,
        max_tokens: 400,
      }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      console.error('OpenAI API error:', errorData);
      return NextResponse.json(
        { feedback: 'Erro na API do OpenAI. Verifique a sua chave API nas Definições.' },
        { status: 200 }
      );
    }

    const data = await res.json();
    const feedback = data.choices?.[0]?.message?.content || 'Sem feedback disponível.';

    return NextResponse.json({ feedback });
  } catch (error) {
    console.error('Simulate API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
