'use client';

export const DESIGN = {
  // Backgrounds
  bg: "#08101e",
  card: "#0c1525",
  cardHover: "#0f1a2e",
  cardAlt: "#0f172a",

  // Borders
  border: "#162034",
  borderLight: "#1e293b",
  borderHover: "#334155",

  // Text hierarchy
  heading: "#f0f4f8",
  body: "#c8d3e0",
  muted: "#8896a8",
  subtle: "#94a3b8",
  dim: "#64748b",
  faint: "#475569",

  // Accents
  blue: "#2563EB",
  blueLight: "#60A5FA",
  red: "#C41E3A",
  redLight: "#FF4D6A",
  green: "#10B981",
  greenLight: "#34D399",
  amber: "#F59E0B",
  amberLight: "#FBBF24",
  purple: "#8B5CF6",
  purpleLight: "#C4B5FD",

  // Typography
  fontMain: "'Instrument Sans', 'DM Sans', system-ui, sans-serif",
  fontMono: "'JetBrains Mono', 'SF Mono', 'Fira Code', monospace",
  fontSerif: "'Instrument Serif', 'Playfair Display', Georgia, serif",

  // Effects
  atmosphericGradient: "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(37,99,235,0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(196,30,58,0.05) 0%, transparent 50%)",
  cardBlur: "blur(12px)",
  cardShadow: "0 24px 80px rgba(0,0,0,0.4)",
};

export const ARCHETYPES = [
  {
    id: 'corporate',
    emoji: '🏢',
    name: 'Corporate Formal',
    namePt: 'Corporativo Formal',
    description: 'Grandes empresas, banca, consultoria',
    color: '#2563EB',
    style: 'Formal, direto, orientado a resultados',
  },
  {
    id: 'startup',
    emoji: '🚀',
    name: 'Startup Casual',
    namePt: 'Startup Casual',
    description: 'Startups, tech, ambiente descontraído',
    color: '#10B981',
    style: 'Descontraído, curioso, culture-fit',
  },
  {
    id: 'tough',
    emoji: '🔥',
    name: 'Tough Interviewer',
    namePt: 'Entrevistador Duro',
    description: 'Pressão, stress-test, desafios',
    color: '#C41E3A',
    style: 'Agressivo, interrupções, pressão constante',
  },
  {
    id: 'friendly',
    emoji: '😊',
    name: 'Friendly HR',
    namePt: 'RH Simpático',
    description: 'Empático, conversacional, soft skills',
    color: '#8B5CF6',
    style: 'Acolhedor, foco em personalidade e equipa',
  },
];

export const STANDARD_QUESTIONS = [
  // OPENING (Questions 1-3)
  { id: "about_yourself", q_pt: "Fale-me de si.", q_en: "Tell me about yourself.", category: "opening", timeLimit: "90s", reedRef: "Q1" },
  { id: "why_this_company", q_pt: "Porque é que quer trabalhar connosco?", q_en: "Why do you want to work for us?", category: "opening", timeLimit: "60s", reedRef: "Q3" },
  { id: "why_leaving", q_pt: "Porque é que está a sair do emprego atual?", q_en: "Why are you leaving your current job?", category: "opening", timeLimit: "60s", reedRef: "Q5" },
  // COMPETENCY (Questions 4-8)
  { id: "biggest_achievement", q_pt: "Qual foi a sua maior conquista profissional?", q_en: "What is your biggest professional achievement?", category: "competency", timeLimit: "90s", reedRef: "Q15" },
  { id: "handle_pressure", q_pt: "Como lida com pressão e prazos apertados?", q_en: "How do you handle pressure and tight deadlines?", category: "competency", timeLimit: "60s", reedRef: "Q22" },
  { id: "teamwork", q_pt: "Dê-me um exemplo de trabalho em equipa.", q_en: "Give me an example of teamwork.", category: "competency", timeLimit: "90s", reedRef: "Q28" },
  { id: "problem_solving", q_pt: "Descreva um problema complexo que resolveu.", q_en: "Describe a complex problem you solved.", category: "competency", timeLimit: "90s", reedRef: "Q31" },
  { id: "leadership", q_pt: "Já liderou uma equipa ou projeto? Como correu?", q_en: "Have you led a team or project? How did it go?", category: "competency", timeLimit: "90s", reedRef: "Q35" },
  // TRICKY (Questions 9-12)
  { id: "weakness", q_pt: "Qual é o seu maior defeito?", q_en: "What is your biggest weakness?", category: "tricky", timeLimit: "60s", reedRef: "Q7" },
  { id: "conflict", q_pt: "Conte-me sobre um conflito no trabalho.", q_en: "Tell me about a workplace conflict.", category: "tricky", timeLimit: "90s", reedRef: "Q40" },
  { id: "failure", q_pt: "Fale-me de um fracasso profissional.", q_en: "Tell me about a professional failure.", category: "tricky", timeLimit: "60s", reedRef: "Q42" },
  { id: "fired", q_pt: "Já foi despedido? Porquê?", q_en: "Have you ever been fired? Why?", category: "tricky", timeLimit: "45s", reedRef: "Q48" },
  // CLOSING (Questions 13-15)
  { id: "salary", q_pt: "Quais são as suas expectativas salariais?", q_en: "What are your salary expectations?", category: "closing", timeLimit: "45s", reedRef: "Q52" },
  { id: "five_years", q_pt: "Onde se vê daqui a 5 anos?", q_en: "Where do you see yourself in 5 years?", category: "closing", timeLimit: "60s", reedRef: "Q55" },
  { id: "questions_for_us", q_pt: "Tem alguma pergunta para nós?", q_en: "Do you have any questions for us?", category: "closing", timeLimit: "90s", reedRef: "Q60" },
];

export const RECRUITER_THOUGHTS = {
  about_yourself: {
    preThoughts: [
      "Espero que não me conte a vida toda desde o liceu...",
      "Se começar com 'nasci em...' já sei que não se preparou.",
      "Quero ouvir: último cargo → competências → motivação. 90 segundos.",
      "Se fala mais de 2 minutos, não tem capacidade de síntese.",
      "A primeira resposta define o tom da entrevista toda.",
    ],
    greenFlags: ["Estruturado", "Curto e relevante", "Ligação ao cargo"],
    redFlags: ["Biografia completa", "Demasiado pessoal", "Sem foco"],
  },
  why_this_company: {
    preThoughts: [
      "Se não pesquisou a empresa, já sei tudo o que preciso.",
      "Quero ouvir algo específico, não genérico.",
      "'Gosto da vossa cultura' sem detalhes = não fez trabalho de casa.",
      "Os melhores candidatos ligam as suas competências à nossa missão.",
    ],
    greenFlags: ["Pesquisa feita", "Ligação específica", "Entusiasmo genuíno"],
    redFlags: ["Genérico", "Só fala de salário", "Não conhece a empresa"],
  },
  why_leaving: {
    preThoughts: [
      "Se falar mal do chefe atual, fará o mesmo connosco.",
      "Quero ouvir motivação positiva, não fuga.",
      "Cuidado com o candidato que muda de emprego todos os anos.",
      "A resposta ideal foca crescimento, não insatisfação.",
    ],
    greenFlags: ["Crescimento", "Novo desafio", "Positivo"],
    redFlags: ["Fala mal do chefe", "Conflitos", "Instabilidade"],
  },
  biggest_achievement: {
    preThoughts: [
      "Quero números, métricas, impacto real.",
      "Se não consegue articular uma conquista, preocupa-me.",
      "A conquista deve ser relevante para esta posição.",
      "STAR method: Situação, Tarefa, Ação, Resultado.",
    ],
    greenFlags: ["Métricas concretas", "Método STAR", "Relevante"],
    redFlags: ["Vago", "Sem números", "Conquista de equipa como individual"],
  },
  handle_pressure: {
    preThoughts: [
      "Todos dizem que lidam bem. Quero um exemplo real.",
      "Se nunca teve pressão, a posição pode não ser adequada.",
      "Quero ouvir estratégias concretas, não clichés.",
    ],
    greenFlags: ["Exemplo concreto", "Estratégia clara", "Resultado positivo"],
    redFlags: ["Genérico", "Nunca teve pressão", "Parece stressado a responder"],
  },
  teamwork: {
    preThoughts: [
      "Se usa 'eu' em vez de 'nós', nota-se.",
      "Quero ouvir o papel específico que teve na equipa.",
      "Conflitos resolvidos em equipa são a melhor resposta.",
    ],
    greenFlags: ["Papel claro", "Resultado de equipa", "Gestão de conflito"],
    redFlags: ["Protagonismo", "Sem exemplos", "Trabalha melhor sozinho"],
  },
  problem_solving: {
    preThoughts: [
      "Aqui vejo capacidade analítica e criatividade.",
      "O processo importa mais que o resultado.",
      "Quero ver pensamento estruturado.",
    ],
    greenFlags: ["Processo claro", "Criatividade", "Impacto mensurável"],
    redFlags: ["Solução óbvia", "Sem processo", "Problema trivial"],
  },
  leadership: {
    preThoughts: [
      "Liderança não é só ter o título.",
      "Quero exemplos de influência, não autoridade.",
      "Como lidou com membros difíceis da equipa?",
    ],
    greenFlags: ["Influência", "Desenvolvimento da equipa", "Resultados"],
    redFlags: ["Autoritário", "Sem exemplos", "Liderança por título"],
  },
  weakness: {
    preThoughts: [
      "Por favor, não me digas 'perfeccionista'. Por favor.",
      "Se disser que trabalha demais vou escrever 'resposta ensaiada'.",
      "Quero ouvir algo REAL + o que fez para melhorar.",
      "Auto-conhecimento = potencial de crescimento.",
      "Se não admite defeitos, não é honesto ou não se conhece.",
    ],
    greenFlags: ["Defeito real", "Ação corretiva", "Auto-awareness"],
    redFlags: ["Perfeccionista", "Trabalho demais", "Defeito disfarçado"],
  },
  conflict: {
    preThoughts: [
      "Se diz que nunca teve conflitos, está a mentir.",
      "Quero ver maturidade emocional e resolução.",
      "O foco deve ser na solução, não no drama.",
    ],
    greenFlags: ["Resolução construtiva", "Empatia", "Aprendizagem"],
    redFlags: ["Culpa os outros", "Drama", "Não resolveu"],
  },
  failure: {
    preThoughts: [
      "Um fracasso real mostra coragem e aprendizagem.",
      "Se o fracasso é insignificante, está a evitar a questão.",
      "O que aprendeu é mais importante que o fracasso.",
    ],
    greenFlags: ["Fracasso real", "Lições aprendidas", "Mudança de comportamento"],
    redFlags: ["Fracasso falso", "Culpa externa", "Sem aprendizagem"],
  },
  fired: {
    preThoughts: [
      "Honestidade é crucial aqui.",
      "Se foi despedido e aprendeu, isso mostra maturidade.",
      "Mentir aqui é o maior red flag.",
    ],
    greenFlags: ["Honesto", "Aprendeu", "Sem rancor"],
    redFlags: ["Mentira óbvia", "Culpa total no empregador", "Rancor"],
  },
  salary: {
    preThoughts: [
      "Se não pesquisou o mercado, vai perder dinheiro ou a vaga.",
      "Quero ver que sabe o seu valor sem ser arrogante.",
      "A melhor resposta inclui uma faixa, não um número fixo.",
    ],
    greenFlags: ["Pesquisa de mercado", "Faixa realista", "Flexibilidade"],
    redFlags: ["Sem ideia", "Demasiado alto", "Aceita qualquer coisa"],
  },
  five_years: {
    preThoughts: [
      "Se quer o meu lugar, é bom sinal (se for subtil).",
      "Se não sabe, falta de visão.",
      "A resposta deve alinhar com o que oferecemos.",
    ],
    greenFlags: ["Ambição realista", "Alinhado com a empresa", "Crescimento"],
    redFlags: ["Sem visão", "Quer sair rápido", "Irrealista"],
  },
  questions_for_us: {
    preThoughts: [
      "Se não tem perguntas, não está interessado.",
      "As melhores perguntas mostram pesquisa e curiosidade.",
      "'Qual é o salário?' como única pergunta é mau sinal.",
    ],
    greenFlags: ["Perguntas inteligentes", "Sobre a equipa/cultura", "Curiosidade genuína"],
    redFlags: ["Sem perguntas", "Só sobre benefícios", "Perguntas óbvias"],
  },
};

// Card component
export function Card({ children, style, hover, onClick, ...props }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: DESIGN.card,
        border: `1px solid ${DESIGN.border}`,
        borderRadius: '16px',
        padding: '24px',
        backdropFilter: DESIGN.cardBlur,
        boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
        transition: 'all 0.2s ease',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

// Badge component
export function Badge({ children, color = DESIGN.blue, style }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '4px 12px',
        borderRadius: '999px',
        fontSize: '12px',
        fontWeight: 600,
        background: `${color}18`,
        color: color,
        border: `1px solid ${color}33`,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

// Button component
export function Button({ children, variant = 'primary', style, ...props }) {
  const variants = {
    primary: {
      background: DESIGN.blue,
      color: '#fff',
      border: 'none',
      padding: '12px 24px',
      borderRadius: '12px',
      fontWeight: 600,
      fontSize: '14px',
      transition: 'all 0.2s ease',
    },
    secondary: {
      background: 'transparent',
      color: DESIGN.body,
      border: `1px solid ${DESIGN.borderLight}`,
      padding: '12px 24px',
      borderRadius: '12px',
      fontWeight: 500,
      fontSize: '14px',
      transition: 'all 0.2s ease',
    },
    ghost: {
      background: 'transparent',
      color: DESIGN.muted,
      border: 'none',
      padding: '8px 16px',
      borderRadius: '8px',
      fontWeight: 500,
      fontSize: '14px',
      transition: 'all 0.2s ease',
    },
  };

  return (
    <button style={{ ...variants[variant], ...style }} {...props}>
      {children}
    </button>
  );
}
