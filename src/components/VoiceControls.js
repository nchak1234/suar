'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { DESIGN, Button } from './DesignSystem';

export default function VoiceControls({ onTranscript, disabled = false }) {
  const [isRecording, setIsRecording] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef(null);
  const animFrameRef = useRef(null);
  const analyserRef = useRef(null);
  const streamRef = useRef(null);

  const stopAudioAnalysis = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    analyserRef.current = null;
    setAudioLevel(0);
  }, []);

  const startAudioAnalysis = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const ctx = new AudioContext();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        analyser.getByteFrequencyData(dataArray);
        const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
        setAudioLevel(Math.min(avg / 128, 1));
        animFrameRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      // Microphone not available
    }
  }, []);

  const startRecording = useCallback(() => {
    if (disabled) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setTranscript('O seu browser não suporta reconhecimento de voz.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'pt-PT';
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let final = '';
      let interim = '';
      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript;
        } else {
          interim += event.results[i][0].transcript;
        }
      }
      const full = final + interim;
      setTranscript(full);
      if (onTranscript) onTranscript(full, event.results[event.results.length - 1].isFinal);
    };

    recognition.onerror = () => {
      setIsRecording(false);
      stopAudioAnalysis();
    };

    recognition.onend = () => {
      setIsRecording(false);
      stopAudioAnalysis();
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsRecording(true);
    startAudioAnalysis();
  }, [disabled, onTranscript, startAudioAnalysis, stopAudioAnalysis]);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsRecording(false);
    stopAudioAnalysis();
  }, [stopAudioAnalysis]);

  useEffect(() => {
    return () => {
      stopRecording();
    };
  }, [stopRecording]);

  // Audio level bars
  const bars = 5;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Voice wave visualization */}
      {isRecording && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '3px',
            height: '32px',
          }}
        >
          {Array.from({ length: bars }).map((_, i) => {
            const delay = i * 0.15;
            const h = 4 + audioLevel * 24 * Math.sin((Date.now() / 200 + i) * 0.8);
            return (
              <div
                key={i}
                style={{
                  width: '4px',
                  height: `${Math.max(4, h)}px`,
                  borderRadius: '2px',
                  background: DESIGN.blueLight,
                  transition: 'height 0.1s ease',
                  animationDelay: `${delay}s`,
                }}
              />
            );
          })}
        </div>
      )}

      {/* Controls */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        {!isRecording ? (
          <Button
            variant="primary"
            onClick={startRecording}
            disabled={disabled}
            style={{
              borderRadius: '50%',
              width: '56px',
              height: '56px',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              opacity: disabled ? 0.5 : 1,
            }}
          >
            🎙️
          </Button>
        ) : (
          <Button
            variant="primary"
            onClick={stopRecording}
            style={{
              borderRadius: '50%',
              width: '56px',
              height: '56px',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              background: DESIGN.red,
              boxShadow: `0 0 20px ${DESIGN.red}44`,
            }}
          >
            ⏹️
          </Button>
        )}
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: '12px',
              color: isRecording ? DESIGN.blueLight : DESIGN.muted,
              fontWeight: 500,
            }}
          >
            {isRecording ? 'A gravar... fale agora' : 'Clique para gravar a sua resposta'}
          </div>
          {transcript && (
            <div
              style={{
                fontSize: '13px',
                color: DESIGN.body,
                marginTop: '4px',
                maxHeight: '60px',
                overflow: 'auto',
                lineHeight: 1.4,
              }}
            >
              {transcript}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
