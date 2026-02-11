'use client';

import { useState } from 'react';
import { DESIGN, ARCHETYPES, STANDARD_QUESTIONS, Card, Badge, Button } from '../components/DesignSystem';
import InterviewerAvatar from '../components/InterviewerAvatar';

export default function LandingPage() {
  const [hoveredArchetype, setHoveredArchetype] = useState(null);

  const categories = [
    { key: 'opening', label: 'Abertura', color: DESIGN.blue, icon: '🎯' },
    { key: 'competency', label: 'Competência', color: DESIGN.green, icon: '💪' },
    { key: 'tricky', label: 'Difíceis', color: DESIGN.red, icon: '🔥' },
    { key: 'closing', label: 'Fecho', color: DESIGN.purple, icon: '🏁' },
  ];

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Navigation */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          padding: '16px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(8,16,30,0.8)',
          backdropFilter: 'blur(16px)',
          borderBottom: `1px solid ${DESIGN.border}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '28px' }}>🎙️</span>
          <span
            style={{
              fontFamily: DESIGN.fontMain,
              fontWeight: 700,
              fontSize: '22px',
              color: DESIGN.heading,
              letterSpacing: '-0.5px',
            }}
          >
            SUAR
          </span>
          <Badge color={DESIGN.amber} style={{ fontSize: '10px' }}>BETA</Badge>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <a href="/settings">
            <Button variant="ghost">⚙️ Definições</Button>
          </a>
          <a href="/simulate">
            <Button variant="primary">Começar Simulação</Button>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="fade-up"
        style={{
          padding: '80px 32px 60px',
          maxWidth: '900px',
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        <div style={{ marginBottom: '24px' }}>
          <Badge color={DESIGN.red} style={{ fontSize: '11px', padding: '6px 16px' }}>
            🇵🇹 Preparação para o mercado português
          </Badge>
        </div>
        <h1
          style={{
            fontFamily: DESIGN.fontMain,
            fontSize: 'clamp(36px, 5vw, 56px)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-1.5px',
            marginBottom: '24px',
          }}
        >
          Prepare-se para{' '}
          <span style={{ color: DESIGN.blueLight }}>entrevistas</span>
          <br />
          como um{' '}
          <span
            className="serif"
            style={{
              fontStyle: 'italic',
              color: DESIGN.redLight,
              fontFamily: DESIGN.fontSerif,
            }}
          >
            profissional
          </span>
        </h1>
        <p
          style={{
            fontSize: '18px',
            color: DESIGN.muted,
            maxWidth: '560px',
            margin: '0 auto 40px',
            lineHeight: 1.7,
          }}
        >
          Simulador de entrevistas com IA. Pratique com diferentes tipos de
          entrevistadores e descubra o que o recrutador{' '}
          <span style={{ color: DESIGN.amberLight }}>realmente pensa</span>.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="/simulate">
            <Button
              variant="primary"
              style={{
                fontSize: '16px',
                padding: '16px 32px',
                borderRadius: '14px',
                boxShadow: '0 8px 32px rgba(37,99,235,0.3)',
              }}
            >
              🎙️ Iniciar Simulação
            </Button>
          </a>
          <a href="#archetypes">
            <Button
              variant="secondary"
              style={{ fontSize: '16px', padding: '16px 32px', borderRadius: '14px' }}
            >
              Ver Arquétipos
            </Button>
          </a>
        </div>
      </section>

      {/* Stats Row */}
      <section
        className="fade-up delay-1"
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '48px',
          padding: '0 32px 60px',
          flexWrap: 'wrap',
        }}
      >
        {[
          { value: '15', label: 'Perguntas-chave', color: DESIGN.blue },
          { value: '4', label: 'Arquétipos', color: DESIGN.green },
          { value: '60+', label: 'Pensamentos do recrutador', color: DESIGN.amber },
          { value: 'GPT-4o', label: 'Motor de IA', color: DESIGN.purple },
        ].map((stat) => (
          <div key={stat.label} style={{ textAlign: 'center' }}>
            <div
              style={{
                fontFamily: DESIGN.fontMono,
                fontSize: '32px',
                fontWeight: 700,
                color: stat.color,
                marginBottom: '4px',
              }}
            >
              {stat.value}
            </div>
            <div style={{ fontSize: '13px', color: DESIGN.muted }}>{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Archetypes Section */}
      <section
        id="archetypes"
        className="fade-up delay-2"
        style={{
          padding: '60px 32px',
          maxWidth: '1000px',
          margin: '0 auto',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2
            style={{
              fontSize: '32px',
              fontWeight: 700,
              letterSpacing: '-0.8px',
              marginBottom: '12px',
            }}
          >
            Arquétipos de Entrevistador
          </h2>
          <p style={{ color: DESIGN.muted, fontSize: '16px' }}>
            Cada entrevistador tem um estilo diferente. Prepare-se para todos.
          </p>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
          }}
        >
          {ARCHETYPES.map((arch) => (
            <Card
              key={arch.id}
              onClick={() => setHoveredArchetype(hoveredArchetype === arch.id ? null : arch.id)}
              style={{
                textAlign: 'center',
                padding: '32px 24px',
                borderColor:
                  hoveredArchetype === arch.id ? arch.color + '66' : DESIGN.border,
                background:
                  hoveredArchetype === arch.id
                    ? `linear-gradient(180deg, ${arch.color}08, ${DESIGN.card})`
                    : DESIGN.card,
              }}
            >
              <InterviewerAvatar
                emoji={arch.emoji}
                color={arch.color}
                size={72}
                style={{ margin: '0 auto 16px' }}
              />
              <h3
                style={{
                  fontSize: '16px',
                  fontWeight: 700,
                  marginBottom: '6px',
                  color: DESIGN.heading,
                }}
              >
                {arch.namePt}
              </h3>
              <p style={{ fontSize: '13px', color: DESIGN.muted, marginBottom: '12px' }}>
                {arch.description}
              </p>
              <Badge color={arch.color}>{arch.style}</Badge>
              {hoveredArchetype === arch.id && (
                <div
                  className="fade-up"
                  style={{
                    marginTop: '16px',
                    paddingTop: '16px',
                    borderTop: `1px solid ${DESIGN.border}`,
                  }}
                >
                  <a href="/simulate">
                    <Button
                      variant="primary"
                      style={{
                        background: arch.color,
                        fontSize: '13px',
                        padding: '10px 20px',
                        width: '100%',
                      }}
                    >
                      Praticar com este estilo
                    </Button>
                  </a>
                </div>
              )}
            </Card>
          ))}
        </div>
      </section>

      {/* Questions Preview Section */}
      <section
        className="fade-up delay-3"
        style={{
          padding: '60px 32px',
          maxWidth: '1000px',
          margin: '0 auto',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2
            style={{
              fontSize: '32px',
              fontWeight: 700,
              letterSpacing: '-0.8px',
              marginBottom: '12px',
            }}
          >
            15 Perguntas Essenciais
          </h2>
          <p style={{ color: DESIGN.muted, fontSize: '16px' }}>
            As perguntas que mais aparecem em entrevistas portuguesas.
          </p>
        </div>
        {categories.map((cat) => (
          <div key={cat.key} style={{ marginBottom: '32px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '16px',
              }}
            >
              <span style={{ fontSize: '20px' }}>{cat.icon}</span>
              <h3
                style={{
                  fontSize: '18px',
                  fontWeight: 600,
                  color: cat.color,
                }}
              >
                {cat.label}
              </h3>
              <Badge color={cat.color}>
                {STANDARD_QUESTIONS.filter((q) => q.category === cat.key).length} perguntas
              </Badge>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {STANDARD_QUESTIONS.filter((q) => q.category === cat.key).map((q) => (
                <Card
                  key={q.id}
                  style={{
                    padding: '16px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '15px', fontWeight: 500, color: DESIGN.heading }}>
                      {q.q_pt}
                    </div>
                    <div
                      style={{
                        fontSize: '13px',
                        color: DESIGN.dim,
                        fontStyle: 'italic',
                        marginTop: '4px',
                      }}
                    >
                      {q.q_en}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexShrink: 0 }}>
                    <span
                      style={{
                        fontFamily: DESIGN.fontMono,
                        fontSize: '12px',
                        color: DESIGN.muted,
                      }}
                    >
                      {q.timeLimit}
                    </span>
                    <Badge color={cat.color} style={{ fontSize: '10px' }}>
                      {q.reedRef}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Raio X Feature Section */}
      <section
        className="fade-up delay-4"
        style={{
          padding: '60px 32px 80px',
          maxWidth: '700px',
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        <Card
          style={{
            padding: '48px 32px',
            background: `linear-gradient(180deg, rgba(245,158,11,0.06), ${DESIGN.card})`,
            borderColor: 'rgba(245,158,11,0.2)',
          }}
        >
          <span style={{ fontSize: '48px', display: 'block', marginBottom: '16px' }}>🧠</span>
          <h2
            style={{
              fontSize: '28px',
              fontWeight: 700,
              letterSpacing: '-0.5px',
              marginBottom: '12px',
            }}
          >
            Raio X do Recrutador
          </h2>
          <p
            style={{
              color: DESIGN.muted,
              fontSize: '16px',
              lineHeight: 1.7,
              marginBottom: '24px',
              maxWidth: '480px',
              margin: '0 auto 24px',
            }}
          >
            Descubra o que o entrevistador{' '}
            <span style={{ color: DESIGN.amberLight, fontWeight: 600 }}>realmente pensa</span>{' '}
            enquanto responde. Green flags, red flags e pensamentos internos — tudo visível em
            tempo real.
          </p>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Badge color={DESIGN.green}>✓ Green Flags</Badge>
            <Badge color={DESIGN.red}>✗ Red Flags</Badge>
            <Badge color={DESIGN.amber}>💭 Pensamentos</Badge>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: '32px',
          borderTop: `1px solid ${DESIGN.border}`,
          textAlign: 'center',
          color: DESIGN.dim,
          fontSize: '13px',
        }}
      >
        <p>
          SUAR — Simulador Único de Avaliação para Recrutamento
        </p>
        <p style={{ marginTop: '8px', color: DESIGN.faint }}>
          Feito em Portugal 🇵🇹 · Powered by GPT-4o
        </p>
      </footer>
    </div>
  );
}
