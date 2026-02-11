'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import {
  DESIGN,
  ARCHETYPES,
  STANDARD_QUESTIONS,
  RECRUITER_THOUGHTS,
  Card,
  Badge,
  Button,
} from '../../components/DesignSystem';
import InterviewerAvatar from '../../components/InterviewerAvatar';
import SpeechBubble from '../../components/SpeechBubble';
import ThoughtCloud from '../../components/ThoughtCloud';
import VoiceControls from '../../components/VoiceControls';

// Phases: setup → interview → review
const PHASES = { SETUP: 'setup', INTERVIEW: 'interview', REVIEW: 'review' };

export default function SimulatePage() {
  const [phase, setPhase] = useState(PHASES.SETUP);
  const [archetype, setArchetype] = useState(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [showThoughts, setShowThoughts] = useState(false);
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [showRaioX, setShowRaioX] = useState(false);
  const chatEndRef = useRef(null);
  const timerRef = useRef(null);

  const currentQuestion = STANDARD_QUESTIONS[currentQIndex];
  const thoughts = currentQuestion ? RECRUITER_THOUGHTS[currentQuestion.id] : null;

  // Timer logic
  useEffect(() => {
    if (timerActive) {
      timerRef.current = setInterval(() => setTimer((t) => t + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [timerActive]);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiResponse, currentAnswer, currentQIndex]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const parseTimeLimit = (tl) => {
    return parseInt(tl) || 60;
  };

  const timeLimitSecs = currentQuestion ? parseTimeLimit(currentQuestion.timeLimit) : 60;
  const isOverTime = timer > timeLimitSecs;

  // Start interview
  const handleStart = (arch) => {
    setArchetype(arch);
    setPhase(PHASES.INTERVIEW);
    setCurrentQIndex(0);
    setAnswers({});
    setTimer(0);
    setTimerActive(true);
    setShowThoughts(false);
    setAiResponse('');
  };

  // Submit answer to API
  const submitAnswer = useCallback(async () => {
    if (!currentAnswer.trim()) return;
    setTimerActive(false);

    const q = STANDARD_QUESTIONS[currentQIndex];
    const savedAnswer = currentAnswer.trim();
    setAnswers((prev) => ({ ...prev, [q.id]: { answer: savedAnswer, time: timer } }));
    setIsLoading(true);
    setAiResponse('');

    try {
      const res = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q.q_pt,
          questionEn: q.q_en,
          answer: savedAnswer,
          archetype: archetype?.id,
          archetypeStyle: archetype?.style,
          category: q.category,
          timeSpent: timer,
          timeLimit: timeLimitSecs,
        }),
      });

      if (!res.ok) throw new Error('API error');

      const data = await res.json();
      setAiResponse(data.feedback || 'Sem resposta do avaliador.');
    } catch {
      setAiResponse(
        'Não foi possível obter feedback. Verifique a sua configuração de API nas Definições.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [currentAnswer, currentQIndex, archetype, timer, timeLimitSecs]);

  // Next question
  const nextQuestion = () => {
    if (currentQIndex < STANDARD_QUESTIONS.length - 1) {
      setCurrentQIndex((i) => i + 1);
      setCurrentAnswer('');
      setAiResponse('');
      setTimer(0);
      setTimerActive(true);
      setShowThoughts(false);
      setShowRaioX(false);
    } else {
      setPhase(PHASES.REVIEW);
      setTimerActive(false);
    }
  };

  // Voice transcript handler
  const handleTranscript = (text, isFinal) => {
    setCurrentAnswer(text);
  };

  // ===================== SETUP PHASE =====================
  if (phase === PHASES.SETUP) {
    return (
      <div style={{ minHeight: '100vh', padding: '32px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <a
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: DESIGN.muted,
              fontSize: '14px',
              marginBottom: '32px',
            }}
          >
            ← Voltar
          </a>
          <h1
            className="fade-up"
            style={{
              fontSize: '32px',
              fontWeight: 700,
              letterSpacing: '-0.8px',
              marginBottom: '12px',
            }}
          >
            🎙️ Simulação de Entrevista
          </h1>
          <p className="fade-up delay-1" style={{ color: DESIGN.muted, marginBottom: '40px' }}>
            Escolha o tipo de entrevistador para começar a sua sessão de prática.
          </p>

          <div
            className="fade-up delay-2"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '16px',
            }}
          >
            {ARCHETYPES.map((arch) => (
              <Card
                key={arch.id}
                onClick={() => handleStart(arch)}
                style={{
                  textAlign: 'center',
                  padding: '32px 20px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <InterviewerAvatar
                  emoji={arch.emoji}
                  color={arch.color}
                  size={72}
                  style={{ margin: '0 auto 16px' }}
                />
                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>
                  {arch.namePt}
                </h3>
                <p style={{ fontSize: '13px', color: DESIGN.muted, marginBottom: '12px' }}>
                  {arch.description}
                </p>
                <Badge color={arch.color}>{arch.style}</Badge>
              </Card>
            ))}
          </div>

          <Card
            className="fade-up delay-3"
            style={{
              marginTop: '32px',
              padding: '20px',
              background: 'rgba(245,158,11,0.06)',
              borderColor: 'rgba(245,158,11,0.15)',
            }}
          >
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '20px' }}>💡</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '14px', color: DESIGN.heading, marginBottom: '4px' }}>
                  Como funciona
                </div>
                <p style={{ fontSize: '13px', color: DESIGN.muted, lineHeight: 1.6 }}>
                  Vai passar por 15 perguntas de entrevista. Para cada pergunta, escreva ou grave
                  a sua resposta. O simulador dá-lhe feedback em tempo real, incluindo os
                  pensamentos do recrutador (Raio X 🧠).
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // ===================== REVIEW PHASE =====================
  if (phase === PHASES.REVIEW) {
    const answeredCount = Object.keys(answers).length;
    const totalTime = Object.values(answers).reduce((sum, a) => sum + (a.time || 0), 0);

    return (
      <div style={{ minHeight: '100vh', padding: '32px' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h1
            className="fade-up"
            style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.5px', marginBottom: '24px' }}
          >
            📊 Resumo da Entrevista
          </h1>

          {/* Stats */}
          <div
            className="fade-up delay-1"
            style={{ display: 'flex', gap: '16px', marginBottom: '32px', flexWrap: 'wrap' }}
          >
            <Card style={{ flex: 1, minWidth: '140px', textAlign: 'center' }}>
              <div style={{ fontFamily: DESIGN.fontMono, fontSize: '28px', color: DESIGN.blue, fontWeight: 700 }}>
                {answeredCount}/{STANDARD_QUESTIONS.length}
              </div>
              <div style={{ fontSize: '12px', color: DESIGN.muted }}>Respondidas</div>
            </Card>
            <Card style={{ flex: 1, minWidth: '140px', textAlign: 'center' }}>
              <div style={{ fontFamily: DESIGN.fontMono, fontSize: '28px', color: DESIGN.green, fontWeight: 700 }}>
                {formatTime(totalTime)}
              </div>
              <div style={{ fontSize: '12px', color: DESIGN.muted }}>Tempo total</div>
            </Card>
            <Card style={{ flex: 1, minWidth: '140px', textAlign: 'center' }}>
              <InterviewerAvatar
                emoji={archetype?.emoji}
                color={archetype?.color}
                size={40}
                style={{ margin: '0 auto 4px' }}
              />
              <div style={{ fontSize: '12px', color: DESIGN.muted }}>{archetype?.namePt}</div>
            </Card>
          </div>

          {/* Answers list */}
          <div className="fade-up delay-2" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {STANDARD_QUESTIONS.map((q) => {
              const a = answers[q.id];
              return (
                <Card key={q.id} style={{ padding: '16px 20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span style={{ fontSize: '12px', color: DESIGN.dim }}>{q.reedRef}</span>
                    <span style={{ fontSize: '14px', fontWeight: 600, color: DESIGN.heading }}>{q.q_pt}</span>
                  </div>
                  {a ? (
                    <div style={{ fontSize: '13px', color: DESIGN.body, lineHeight: 1.5 }}>
                      {a.answer}
                      <span
                        style={{
                          fontFamily: DESIGN.fontMono,
                          fontSize: '11px',
                          color: DESIGN.dim,
                          marginLeft: '8px',
                        }}
                      >
                        ({formatTime(a.time)})
                      </span>
                    </div>
                  ) : (
                    <div style={{ fontSize: '13px', color: DESIGN.faint, fontStyle: 'italic' }}>
                      Não respondida
                    </div>
                  )}
                </Card>
              );
            })}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '32px', justifyContent: 'center' }}>
            <Button variant="secondary" onClick={() => setPhase(PHASES.SETUP)}>
              Nova Sessão
            </Button>
            <a href="/">
              <Button variant="ghost">Voltar ao Início</Button>
            </a>
          </div>
        </div>
      </div>
    );
  }

  // ===================== INTERVIEW PHASE =====================
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top bar */}
      <div
        style={{
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${DESIGN.border}`,
          background: 'rgba(8,16,30,0.9)',
          backdropFilter: 'blur(12px)',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <InterviewerAvatar
            emoji={archetype?.emoji}
            color={archetype?.color}
            size={36}
            speaking={isLoading}
          />
          <div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: DESIGN.heading }}>
              {archetype?.namePt}
            </div>
            <div style={{ fontSize: '11px', color: DESIGN.muted }}>{archetype?.style}</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Timer */}
          <div
            style={{
              fontFamily: DESIGN.fontMono,
              fontSize: '18px',
              fontWeight: 600,
              color: isOverTime ? DESIGN.redLight : DESIGN.heading,
            }}
          >
            {formatTime(timer)}
            <span style={{ fontSize: '11px', color: DESIGN.dim, marginLeft: '4px' }}>
              / {currentQuestion?.timeLimit}
            </span>
          </div>

          {/* Progress */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '120px',
                height: '4px',
                background: DESIGN.border,
                borderRadius: '2px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${((currentQIndex + 1) / STANDARD_QUESTIONS.length) * 100}%`,
                  height: '100%',
                  background: DESIGN.blue,
                  borderRadius: '2px',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
            <span style={{ fontFamily: DESIGN.fontMono, fontSize: '12px', color: DESIGN.muted }}>
              {currentQIndex + 1}/{STANDARD_QUESTIONS.length}
            </span>
          </div>

          {/* Raio X toggle */}
          <Button
            variant={showRaioX ? 'primary' : 'ghost'}
            onClick={() => setShowRaioX(!showRaioX)}
            style={{
              padding: '6px 12px',
              fontSize: '12px',
              background: showRaioX ? 'rgba(245,158,11,0.15)' : 'transparent',
              color: showRaioX ? DESIGN.amberLight : DESIGN.muted,
              border: showRaioX ? '1px solid rgba(245,158,11,0.3)' : 'none',
            }}
          >
            🧠 Raio X
          </Button>
        </div>
      </div>

      {/* Main chat area */}
      <div style={{ flex: 1, display: 'flex' }}>
        {/* Chat column */}
        <div
          style={{
            flex: 1,
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            overflowY: 'auto',
            maxHeight: 'calc(100vh - 200px)',
          }}
        >
          {/* Category badge */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Badge
              color={
                currentQuestion?.category === 'opening'
                  ? DESIGN.blue
                  : currentQuestion?.category === 'competency'
                    ? DESIGN.green
                    : currentQuestion?.category === 'tricky'
                      ? DESIGN.red
                      : DESIGN.purple
              }
            >
              {currentQuestion?.category === 'opening'
                ? '🎯 Abertura'
                : currentQuestion?.category === 'competency'
                  ? '💪 Competência'
                  : currentQuestion?.category === 'tricky'
                    ? '🔥 Difícil'
                    : '🏁 Fecho'}
            </Badge>
            <span style={{ fontFamily: DESIGN.fontMono, fontSize: '11px', color: DESIGN.dim }}>
              {currentQuestion?.reedRef}
            </span>
          </div>

          {/* Question bubble */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <InterviewerAvatar
              emoji={archetype?.emoji}
              color={archetype?.color}
              size={44}
              speaking={isLoading}
            />
            <SpeechBubble side="left" color={archetype?.color}>
              <div style={{ fontWeight: 600, fontSize: '16px', color: DESIGN.heading }}>
                {currentQuestion?.q_pt}
              </div>
              <div
                style={{
                  fontSize: '13px',
                  color: DESIGN.dim,
                  fontStyle: 'italic',
                  marginTop: '4px',
                }}
              >
                {currentQuestion?.q_en}
              </div>
            </SpeechBubble>
          </div>

          {/* Thought clouds (pre-answer) */}
          {showRaioX && thoughts && !currentAnswer && (
            <div
              style={{
                display: 'flex',
                gap: '8px',
                flexWrap: 'wrap',
                paddingLeft: '56px',
              }}
            >
              {thoughts.preThoughts.slice(0, 3).map((t, i) => (
                <ThoughtCloud key={i} thought={t} index={i} delay={i * 0.3} />
              ))}
            </div>
          )}

          {/* AI Response */}
          {aiResponse && (
            <div className="fade-up" style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <InterviewerAvatar
                emoji={archetype?.emoji}
                color={archetype?.color}
                size={44}
              />
              <SpeechBubble side="left" color={archetype?.color}>
                <div style={{ whiteSpace: 'pre-wrap' }}>{aiResponse}</div>
              </SpeechBubble>
            </div>
          )}

          {/* Loading */}
          {isLoading && (
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <InterviewerAvatar
                emoji={archetype?.emoji}
                color={archetype?.color}
                size={44}
                speaking
              />
              <SpeechBubble side="left" color={archetype?.color}>
                <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: DESIGN.muted,
                        animation: `blink 1.2s ease-in-out ${i * 0.2}s infinite`,
                      }}
                    />
                  ))}
                  <span style={{ marginLeft: '8px', fontSize: '13px', color: DESIGN.muted }}>
                    A avaliar a resposta...
                  </span>
                </div>
              </SpeechBubble>
            </div>
          )}

          {/* Raio X - Green/Red flags */}
          {showRaioX && thoughts && aiResponse && (
            <div className="fade-up" style={{ paddingLeft: '56px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {thoughts.greenFlags.map((f, i) => (
                  <Badge key={i} color={DESIGN.green} style={{ fontSize: '11px' }}>
                    ✓ {f}
                  </Badge>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {thoughts.redFlags.map((f, i) => (
                  <Badge key={i} color={DESIGN.red} style={{ fontSize: '11px' }}>
                    ✗ {f}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Raio X sidebar */}
        {showRaioX && thoughts && (
          <div
            className="fade-up"
            style={{
              width: '280px',
              borderLeft: `1px solid ${DESIGN.border}`,
              padding: '24px 16px',
              overflowY: 'auto',
              maxHeight: 'calc(100vh - 200px)',
              background: 'rgba(8,16,30,0.5)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <span style={{ fontSize: '18px' }}>🧠</span>
              <span style={{ fontSize: '14px', fontWeight: 600, color: DESIGN.amberLight }}>
                Raio X do Recrutador
              </span>
            </div>

            <div style={{ fontSize: '12px', fontWeight: 600, color: DESIGN.dim, marginBottom: '8px' }}>
              PENSAMENTOS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
              {thoughts.preThoughts.map((t, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: '12px',
                    color: DESIGN.muted,
                    fontStyle: 'italic',
                    padding: '8px 12px',
                    background: 'rgba(245,158,11,0.05)',
                    borderRadius: '8px',
                    border: '1px solid rgba(245,158,11,0.1)',
                    lineHeight: 1.4,
                  }}
                >
                  &ldquo;{t}&rdquo;
                </div>
              ))}
            </div>

            <div style={{ fontSize: '12px', fontWeight: 600, color: DESIGN.green, marginBottom: '8px' }}>
              ✓ GREEN FLAGS
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '16px' }}>
              {thoughts.greenFlags.map((f, i) => (
                <Badge key={i} color={DESIGN.green} style={{ fontSize: '10px' }}>
                  {f}
                </Badge>
              ))}
            </div>

            <div style={{ fontSize: '12px', fontWeight: 600, color: DESIGN.red, marginBottom: '8px' }}>
              ✗ RED FLAGS
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {thoughts.redFlags.map((f, i) => (
                <Badge key={i} color={DESIGN.red} style={{ fontSize: '10px' }}>
                  {f}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input area */}
      <div
        style={{
          borderTop: `1px solid ${DESIGN.border}`,
          padding: '16px 24px',
          background: 'rgba(8,16,30,0.95)',
          backdropFilter: 'blur(12px)',
        }}
      >
        {!aiResponse ? (
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}>
              <div style={{ flex: 1 }}>
                <textarea
                  value={currentAnswer}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                  placeholder="Escreva ou grave a sua resposta..."
                  rows={3}
                  style={{
                    width: '100%',
                    background: DESIGN.cardAlt,
                    border: `1px solid ${DESIGN.borderLight}`,
                    borderRadius: '12px',
                    padding: '14px 16px',
                    fontSize: '14px',
                    color: DESIGN.body,
                    resize: 'vertical',
                    lineHeight: 1.5,
                    outline: 'none',
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                      submitAnswer();
                    }
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                  <VoiceControls onTranscript={handleTranscript} disabled={isLoading} />
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span style={{ fontSize: '11px', color: DESIGN.faint }}>
                      Ctrl+Enter para enviar
                    </span>
                    <Button
                      variant="primary"
                      onClick={submitAnswer}
                      disabled={!currentAnswer.trim() || isLoading}
                      style={{
                        opacity: !currentAnswer.trim() || isLoading ? 0.5 : 1,
                        padding: '10px 20px',
                      }}
                    >
                      Enviar Resposta
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <Button variant="primary" onClick={nextQuestion}>
              {currentQIndex < STANDARD_QUESTIONS.length - 1
                ? `Próxima Pergunta (${currentQIndex + 2}/${STANDARD_QUESTIONS.length})`
                : '📊 Ver Resumo'}
            </Button>
            <Button variant="ghost" onClick={() => setShowRaioX(!showRaioX)}>
              🧠 {showRaioX ? 'Esconder' : 'Ver'} Raio X
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
