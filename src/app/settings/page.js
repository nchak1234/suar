'use client';

import { useState, useEffect, useCallback } from 'react';
import { DESIGN, Card, Badge, Button } from '../../components/DesignSystem';

export default function SettingsPage() {
  const [apiStatus, setApiStatus] = useState(null);
  const [isChecking, setIsChecking] = useState(false);
  const [lastChecked, setLastChecked] = useState(null);

  const checkHealth = useCallback(async () => {
    setIsChecking(true);
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      setApiStatus(data);
      setLastChecked(new Date().toLocaleTimeString('pt-PT'));
    } catch {
      setApiStatus({ status: 'error', message: 'Não foi possível verificar a API' });
      setLastChecked(new Date().toLocaleTimeString('pt-PT'));
    } finally {
      setIsChecking(false);
    }
  }, []);

  useEffect(() => {
    checkHealth();
  }, [checkHealth]);

  const statusColor =
    apiStatus?.status === 'ok'
      ? DESIGN.green
      : apiStatus?.status === 'degraded'
        ? DESIGN.amber
        : DESIGN.red;

  const statusLabel =
    apiStatus?.status === 'ok'
      ? 'Operacional'
      : apiStatus?.status === 'degraded'
        ? 'Degradado'
        : 'Erro';

  return (
    <div style={{ minHeight: '100vh', padding: '32px' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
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
            fontSize: '28px',
            fontWeight: 700,
            letterSpacing: '-0.5px',
            marginBottom: '8px',
          }}
        >
          ⚙️ Definições
        </h1>
        <p className="fade-up delay-1" style={{ color: DESIGN.muted, marginBottom: '40px' }}>
          Painel de estado da API e configurações do simulador.
        </p>

        {/* API Status Card */}
        <Card
          className="fade-up delay-2"
          style={{
            padding: '28px',
            marginBottom: '20px',
            borderColor: `${statusColor}33`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: statusColor,
                  boxShadow: `0 0 12px ${statusColor}66`,
                }}
              />
              <h2 style={{ fontSize: '18px', fontWeight: 600 }}>Estado da API</h2>
            </div>
            <Badge color={statusColor}>{statusLabel}</Badge>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* OpenAI Proxy */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 16px',
                background: DESIGN.cardAlt,
                borderRadius: '10px',
                border: `1px solid ${DESIGN.border}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '16px' }}>🤖</span>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 500, color: DESIGN.heading }}>
                    OpenAI GPT-4o
                  </div>
                  <div style={{ fontSize: '12px', color: DESIGN.dim }}>
                    /api/simulate
                  </div>
                </div>
              </div>
              <Badge color={apiStatus?.openai ? DESIGN.green : DESIGN.red}>
                {apiStatus?.openai ? '● Ativo' : '● Inativo'}
              </Badge>
            </div>

            {/* Health Endpoint */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 16px',
                background: DESIGN.cardAlt,
                borderRadius: '10px',
                border: `1px solid ${DESIGN.border}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '16px' }}>🏥</span>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 500, color: DESIGN.heading }}>
                    Health Check
                  </div>
                  <div style={{ fontSize: '12px', color: DESIGN.dim }}>
                    /api/health
                  </div>
                </div>
              </div>
              <Badge color={DESIGN.green}>● Ativo</Badge>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '16px' }}>
            <span style={{ fontSize: '12px', color: DESIGN.faint }}>
              {lastChecked ? `Última verificação: ${lastChecked}` : ''}
            </span>
            <Button
              variant="secondary"
              onClick={checkHealth}
              disabled={isChecking}
              style={{ fontSize: '13px', padding: '8px 16px', opacity: isChecking ? 0.5 : 1 }}
            >
              {isChecking ? 'A verificar...' : '🔄 Verificar agora'}
            </Button>
          </div>
        </Card>

        {/* Configuration Info */}
        <Card className="fade-up delay-3" style={{ padding: '28px', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>
            📋 Configuração
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '12px 0',
                borderBottom: `1px solid ${DESIGN.border}`,
                fontSize: '14px',
              }}
            >
              <span style={{ color: DESIGN.muted }}>Modelo de IA</span>
              <span style={{ fontFamily: DESIGN.fontMono, color: DESIGN.heading, fontSize: '13px' }}>
                GPT-4o
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '12px 0',
                borderBottom: `1px solid ${DESIGN.border}`,
                fontSize: '14px',
              }}
            >
              <span style={{ color: DESIGN.muted }}>Idioma</span>
              <span style={{ color: DESIGN.heading }}>Português (pt-PT)</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '12px 0',
                borderBottom: `1px solid ${DESIGN.border}`,
                fontSize: '14px',
              }}
            >
              <span style={{ color: DESIGN.muted }}>Perguntas</span>
              <span style={{ fontFamily: DESIGN.fontMono, color: DESIGN.heading, fontSize: '13px' }}>
                15
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '12px 0',
                fontSize: '14px',
              }}
            >
              <span style={{ color: DESIGN.muted }}>Arquétipos</span>
              <span style={{ fontFamily: DESIGN.fontMono, color: DESIGN.heading, fontSize: '13px' }}>
                4
              </span>
            </div>
          </div>
        </Card>

        {/* Environment Variables Info */}
        <Card
          className="fade-up delay-4"
          style={{
            padding: '20px',
            background: 'rgba(37,99,235,0.06)',
            borderColor: 'rgba(37,99,235,0.15)',
          }}
        >
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '20px' }}>💡</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: '14px', color: DESIGN.heading, marginBottom: '4px' }}>
                Variáveis de ambiente
              </div>
              <p style={{ fontSize: '13px', color: DESIGN.muted, lineHeight: 1.6 }}>
                Para usar o simulador, configure a variável{' '}
                <code
                  style={{
                    fontFamily: DESIGN.fontMono,
                    background: 'rgba(37,99,235,0.1)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontSize: '12px',
                  }}
                >
                  OPENAI_API_KEY
                </code>{' '}
                no ficheiro{' '}
                <code
                  style={{
                    fontFamily: DESIGN.fontMono,
                    background: 'rgba(37,99,235,0.1)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontSize: '12px',
                  }}
                >
                  .env.local
                </code>
              </p>
            </div>
          </div>
        </Card>

        {/* Footer nav */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '32px', justifyContent: 'center' }}>
          <a href="/simulate">
            <Button variant="primary">🎙️ Ir para Simulação</Button>
          </a>
          <a href="/">
            <Button variant="ghost">Voltar ao Início</Button>
          </a>
        </div>
      </div>
    </div>
  );
}
