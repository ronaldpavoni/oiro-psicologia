import React, { useEffect, useMemo, useState } from 'react';
import { supabase } from './supabaseClient';

const PALETTE = {
  creme: '#F3EEE7',
  superficie: '#FAF8F5',
  marinho: '#17212B',
  vinho: '#5A2632',
  rose: '#C49A9A',
  roseSuave: '#EEDFE0',
  cinza: '#B8B0A7',
};

const STORAGE_APPOINTMENT_KEY = 'oiro_psicologia_latest_appointment';
const STORAGE_HISTORY_KEY = 'oiro_psicologia_session_history';

const PILLARS = [
  {
    id: 'relacionamentos',
    title: 'Relacionamentos',
    heading: 'Relacionamentos: Limites, Padrões e Conexão',
    summary:
      'Compreender padrões de vínculo, conversas difíceis, estabelecimento de limites e intimidade nas relações significativas.',
    details: [
      'Relações importantes podem trazer proximidade, apoio, conflito, dúvidas e frustração. Às vezes, certos padrões se repetem: evitar conversas difíceis, ceder além do que gostaria, ter dificuldade para estabelecer limites ou não conseguir expressar o que precisa.',
      'A terapia e a reflexão direcionada ajudam a compreender esses padrões inconscientes, reconhecer expectativas e experimentar outras formas mais claras e honestas de se posicionar.',
    ],
  },
  {
    id: 'carreira',
    title: 'Carreira',
    heading: 'Carreira: Escolhas, Transições e Autonomia',
    summary:
      'Transições profissionais, inseguranças, procrastinação, autonomia e critérios para escolhas alinhadas com seus valores.',
    details: [
      'Decisões profissionais, mudanças de rota, receio de falhar e sensação de estar no piloto automático costumam gerar desgaste silencioso quando o cotidiano se distancia do que faz sentido para você.',
      'No acompanhamento clínico, investigamos o que sustenta a hesitação e construímos passos concretos alinhados aos seus valores e à realidade da sua rotina.',
    ],
  },
  {
    id: 'vida-pessoal',
    title: 'Vida Pessoal',
    heading: 'Vida Pessoal: Rotina, Presença e Sentido',
    summary:
      'Autoconhecimento, hábitos, autocuidado, identidade em contexto e clareza sobre o que realmente importa no seu dia a dia.',
    details: [
      'Cuidar da vida pessoal vai além de ajustar horários: envolve notar como você responde ao estresse, às cobranças internas e às demandas do dia a dia.',
      'Com escuta cuidadosa e base na Análise do Comportamento e na ACT, ampliamos a flexibilidade psicológica para construir uma rotina mais inteira e sustentável.',
    ],
  },
];

const COURSES = [
  {
    id: 'curso-relacoes',
    tag: 'PILAR RELACIONAMENTOS',
    title: 'Relações: Conversas, Limites e Padrões',
    description:
      'Compreenda os padrões comuns nas relações e pratique formas mais claras de comunicação assertiva e estabelecimento de limites saudáveis.',
    bullets: [
      '5 Módulos práticos em vídeo',
      'Workbook de exercícios de reflexão',
      'Acesso imediato na área do paciente',
    ],
    price: 'R$ 197',
  },
  {
    id: 'curso-carreira',
    tag: 'PILAR CARREIRA',
    title: 'Carreira: Escolhas em Meio à Incerteza',
    description:
      'Organize suas escolhas profissionais, lide com o medo da falha e transforme reflexão em pequenos experimentos práticos de ação.',
    bullets: [
      'Roteiro passo a passo para transições',
      'Ferramentas de mapeamento de valores',
      'Liberação automática na área do paciente',
    ],
    price: 'R$ 197',
  },
];

const QUIZ_BLOCKS = [
  {
    id: 'relacionamentos',
    label: 'Relacionamentos',
    items: [
      { id: 1, text: 'Deixo de expressar o que penso ou sinto em minhas relações para evitar conflitos ou desconfortos.', invert: false },
      { id: 2, text: 'Sinto que aceito demandas dos outros mesmo quando elas ultrapassam meus limites pessoais.', invert: false },
      { id: 3, text: 'Consigo conversar abertamente sobre tópicos difíceis com as pessoas próximas sem me afastar.', invert: true },
      { id: 4, text: 'Permaneço em dinâmicas relacionais insatisfatórias por medo da solidão ou da mudança.', invert: false },
    ],
  },
  {
    id: 'carreira',
    label: 'Carreira',
    items: [
      { id: 5, text: 'Adio tarefas importantes no trabalho por me sentir sobrecarregado ou inseguro sobre o resultado.', invert: false },
      { id: 6, text: 'Tenho clareza dos meus valores profissionais e os utilizo para guiar minhas decisões de carreira.', invert: true },
      { id: 7, text: 'Sinto que trabalho no piloto automático, sem engajamento genuíno com o que estou fazendo.', invert: false },
      { id: 8, text: 'Preocupo-me excessivamente com a possibilidade de errar ou falhar em minhas responsabilidades.', invert: false },
    ],
  },
  {
    id: 'vida-pessoal',
    label: 'Vida Pessoal',
    items: [
      { id: 9, text: 'Dedico tempo regular para atividades que trazem sentido e vitalidade para minha rotina.', invert: true },
      { id: 10, text: 'Tenho dificuldade para me desligar das preocupações quando estou em momentos de lazer.', invert: false },
      { id: 11, text: 'Sinto que meus hábitos diários refletem prioritariamente o que é importante para mim.', invert: true },
      { id: 12, text: 'Percebo quando estou reagindo impulsivamente a sentimentos desconfortáveis.', invert: true },
    ],
  },
  {
    id: 'situacoes-dificeis',
    label: 'Lidando com Situações Difíceis',
    items: [
      { id: 13, text: 'Tento evitar ou eliminar pensamentos e emoções desagradáveis o mais rápido possível.', invert: false },
      { id: 14, text: 'Consigo dar espaço a pensamentos difíceis sem deixar que eles determinem inteiramente minhas ações.', invert: true },
      { id: 15, text: 'Paraliso ou adio planos importantes quando me sinto inseguro ou ansioso.', invert: false },
      { id: 16, text: 'Reconheço que momentos de dor ou frustração fazem parte da experiência humana normal.', invert: true },
    ],
  },
  {
    id: 'direcao',
    label: 'Direção',
    items: [
      { id: 17, text: 'Sei exatamente o que é mais valioso para mim nesta fase da minha vida.', invert: true },
      { id: 18, text: 'Mantenho compromissos com metas de longo prazo mesmo quando o entusiasmo inicial passa.', invert: true },
      { id: 19, text: 'Sinto que minhas escolhas são direcionadas por expectativas de terceiros mais do que pelos meus desejos.', invert: false },
      { id: 20, text: 'Consigo ajustar meus planos com flexibilidade quando os cenários mudam inesperadamente.', invert: true },
    ],
  },
];

const SCALE_OPTIONS = [
  { value: 1, label: 'Nunca' },
  { value: 2, label: 'Raramente' },
  { value: 3, label: 'Às vezes' },
  { value: 4, label: 'Frequentemente' },
  { value: 5, label: 'Quase sempre' },
];

const FALLBACK_BOOKING_DAYS = [
  { label: '15/12/2026 (Terça)', slots: [{ id: null, time: '09:00' }, { id: null, time: '14:00' }, { id: null, time: '16:00' }] },
  { label: '17/12/2026 (Quinta)', slots: [{ id: null, time: '10:00' }, { id: null, time: '15:30' }] },
];

const VALID_SECTIONS = [
  'inicio',
  'terapia-online',
  'temas',
  'questionario',
  'cursos',
  'sobre-ro',
  'area-paciente',
  'agendar',
  'painel-clinico',
  'privacidade',
  'termos',
];

function normalizeEmail(email) {
  return (email || '').trim().toLowerCase();
}

function formatDateInputToLabel(isoDate) {
  if (!isoDate || !isoDate.includes('-')) return isoDate;
  const [year, month, day] = isoDate.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  const weekdays = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  return `${dd}/${mm}/${year} (${weekdays[dateObj.getDay()]})`;
}

function formatMessageTime(isoString) {
  if (!isoString) return '';
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function readStoredAppointment() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_APPOINTMENT_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function readStoredHistory() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getTransformedScore(item, rawAnswers) {
  const raw = rawAnswers[item.id] ?? 3;
  return item.invert ? 6 - raw : raw;
}

function buildNarrativeInsight(rawAnswers, averages) {
  const byId = Object.fromEntries(averages.map((a) => [a.id, a.avg]));
  const relAvg = byId.relacionamentos ?? 3;
  const carAvg = byId.carreira ?? 3;
  const pesAvg = byId['vida-pessoal'] ?? 3;
  const difAvg = byId['situacoes-dificeis'] ?? 3;
  const dirAvg = byId.direcao ?? 3;

  const s1 = getTransformedScore({ id: 1, invert: false }, rawAnswers);
  const s2 = getTransformedScore({ id: 2, invert: false }, rawAnswers);
  const s6 = getTransformedScore({ id: 6, invert: true }, rawAnswers);
  const s9 = getTransformedScore({ id: 9, invert: true }, rawAnswers);
  const s11 = getTransformedScore({ id: 11, invert: true }, rawAnswers);
  const s13 = getTransformedScore({ id: 13, invert: false }, rawAnswers);
  const s15 = getTransformedScore({ id: 15, invert: false }, rawAnswers);
  const s17 = getTransformedScore({ id: 17, invert: true }, rawAnswers);
  const s19 = getTransformedScore({ id: 19, invert: false }, rawAnswers);

  const allBelow25 = averages.every((a) => a.avg < 2.5);

  if (allBelow25) {
    return {
      code: 'Devolutiva 8',
      title: 'Alinhamento Funcional e Manutenção Consciente',
      reading:
        'Suas respostas indicam um repertório consistente de flexibilidade psicológica: você tende a reconhecer limites, sustentar escolhas e lidar com desconfortos sem entrar em longos ciclos de evitação.',
      attention:
        'Mesmo em momentos mais estáveis, o risco sutil é relaxar na auto-observação quando a rotina acelera ou quando surgem mudanças inesperadas.',
      reflection:
        'O que você pode fazer nesta semana para preservar aquilo que já funciona bem sem transformar constância em rigidez?',
      nextStep:
        'Se quiser aprofundar clareza de valores ou sustentar metas de longo prazo, explore os cursos ou agende uma conversa pontual.',
    };
  }

  if (relAvg > 3.5 && (s1 >= 4 || s2 >= 4)) {
    return {
      code: 'Devolutiva 1',
      title: 'Sobrecarga e Evitação em Relacionamentos',
      reading:
        'Seu momento sugere desgaste relacional associado à dificuldade de posicionar limites ou expressar necessidades quando há risco de atrito ou frustração.',
      attention:
        'Engolir o que importa para manter a paz imediata costuma aliviar no curto prazo, mas acumula ressentimento e distância emocional.',
      reflection:
        'Em qual conversa recente você adiou dizer o que pensava ou sentia — e o que estava tentando evitar ao fazer isso?',
      nextStep:
        'Considere experimentar uma pequena conversa honesta com limite claro ou agendar uma sessão para investigar seus padrões de vínculo.',
    };
  }

  if (carAvg > 3.5 && (s6 >= 4 || s9 >= 4)) {
    return {
      code: 'Devolutiva 2',
      title: 'Procrastinação e Incerteza Profissional',
      reading:
        'Os indicadores apontam para hesitação, adiamento ou autocobrança elevada diante de decisões e entregas profissionais.',
      attention:
        'Quando o medo de errar ou de não corresponder pesa demais, adiar parece proteger momentaneamente, mas amplia a sensação de atraso e tensão.',
      reflection:
        'Qual passo pequeno e concreto você poderia dar hoje na sua carreira mesmo sem ter 100% de certeza do resultado?',
      nextStep:
        'Veja o curso focado em carreira e escolhas ou agende uma consulta para organizar seus critérios de decisão.',
    };
  }

  if (pesAvg > 3.5 && (s9 >= 4 || s11 >= 4)) {
    return {
      code: 'Devolutiva 3',
      title: 'Desconexão de Valores e Automação',
      reading:
        'Sua leitura destaca um funcionamento mais automático no dia a dia, com menos espaço vivido para aquilo que traz vitalidade e sentido pessoal.',
      attention:
        'Viver no piloto automático reduz o atrito imediato, mas afasta você do contato com o que realmente importa fora das obrigações.',
      reflection:
        'Se a sua agenda das últimas semanas refletisse o que você valoriza, o que precisaria ganhar espaço já nos próximos dias?',
      nextStep:
        'Escolha um pequeno momento intencional de presença na sua rotina ou marque uma conversa para redefinir prioridades.',
    };
  }

  if (difAvg > 3.5 && (s13 >= 4 || s15 >= 4)) {
    return {
      code: 'Devolutiva 4',
      title: 'Alta Rigidez e Fusão Cognitiva',
      reading:
        'Há sinais de esforço intenso para controlar, afastar ou resolver imediatamente pensamentos e emoções difíceis antes de agir.',
      attention:
        'Lutar contra o desconforto interno costuma consumir energia valiosa e estreitar suas opções de ação em momentos de insegurança.',
      reflection:
        'Quando surge um pensamento duro ou ansioso, como seria tratá-lo como um evento mental passageiro em vez de uma ordem literal?',
      nextStep:
        'Praticar observação sem julgamento e buscar acompanhamento clínico pode ajudar a ampliar sua margem de escolha.',
    };
  }

  if (dirAvg > 3.5 && s17 >= 4) {
    return {
      code: 'Devolutiva 5',
      title: 'Desorientação de Futuro e Metas',
      reading:
        'O resultado sugere dúvida sobre direções de médio e longo prazo e dificuldade de sustentar um rumo estável em meio às demandas.',
      attention:
        'Sem um norte claro, cada convite ou urgência externa pode puxar você para direções diferentes, gerando dispersão.',
      reflection:
        'Qual direção de vida você gostaria de estar construindo daqui a 6 meses, independentemente de oscilações de humor?',
      nextStep:
        'Use este recorte como ponto de partida para organizar suas metas ou agende uma sessão inicial.',
    };
  }

  if (s19 >= 4) {
    return {
      code: 'Devolutiva 6',
      title: 'Conflito de Expectativas Externas vs. Internas',
      reading:
        'Suas respostas indicam forte peso de expectativas alheias ou busca de validação externa orientando escolhas do dia a dia.',
      attention:
        'Priorizar o que os outros esperam pode gerar aprovação momentânea, mas deixar suas próprias necessidades em segundo plano.',
      reflection:
        'Onde você está dizendo "sim" por expectativa externa quando, por dentro, gostaria de dizer "não" ou perguntar melhor?',
      nextStep:
        'A escuta clínica ajuda a diferenciar expectativas herdadas das suas escolhas genuínas.',
    };
  }

  return {
    code: 'Devolutiva 7',
    title: 'Perfil de Transição e Busca de Reestruturação',
    reading:
      'Você parece estar atravessando um momento de reorganização, com alternância entre pontos de tensão e abertura para ajustar caminhos.',
    attention:
      'Fases de transição pedem paciência com o processo: tentar resolver tudo de uma vez pode gerar cansaço desnecessário.',
    reflection:
      'O que está mudando de verdade na sua vida agora — e qual ajuste simples tornaria essa transição mais sustentável?',
    nextStep:
      'Explore os conteúdos temáticos ou agende uma consulta para estruturar esse momento com mais clareza.',
  };
}

function PillarIcon({ type }) {
  if (type === 'relacionamentos') {
    return (
      <svg className="w-4 h-4 text-[#5A2632]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 20.5s-7-4.4-9.2-8.8C1.2 8.4 3.4 5 6.8 5c2 0 3.8 1 5.2 2.6C13.4 6 15.2 5 17.2 5c3.4 0 5.6 3.4 4 6.7-2.2 4.4-9.2 8.8-9.2 8.8z" />
      </svg>
    );
  }
  if (type === 'carreira') {
    return (
      <svg className="w-4 h-4 text-[#5A2632]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M3 12h18" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4 text-[#5A2632]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  );
}

function EmbeddedVideoPlayer({ roomUrl, title, onClose }) {
  if (!roomUrl) return null;
  return (
    <div className="rounded-2xl overflow-hidden border border-[#F3EEE7]/20 bg-[#111820] space-y-3 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="text-xs font-medium text-[#F3EEE7]">
          {title || 'Sala de Atendimento Online em andamento'}
        </span>
        <div className="flex items-center gap-2">
          <a
            href={roomUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full border border-[#F3EEE7]/25 text-[#F3EEE7]/90 hover:bg-[#F3EEE7]/10"
          >
            Abrir em nova aba
          </a>
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#5A2632] text-[#F3EEE7]"
          >
            Encerrar chamada
          </button>
        </div>
      </div>
      <iframe
        title={title || 'Videochamada da Sessão'}
        src={roomUrl}
        allow="camera; microphone; fullscreen; display-capture; autoplay"
        className="w-full h-[460px] rounded-xl border-0 bg-black"
      />
    </div>
  );
}

export default function App() {
  const [section, setSection] = useState('inicio');
  const [selectedPillarId, setSelectedPillarId] = useState('relacionamentos');

  // Questionário dividido em etapas por bloco
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizBlockIndex, setQuizBlockIndex] = useState(0);
  const [quizRespondentName, setQuizRespondentName] = useState('');
  const [quizRespondentEmail, setQuizRespondentEmail] = useState('');
  const [quizFormError, setQuizFormError] = useState('');
  const [answers, setAnswers] = useState({});
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [quizSaveMsg, setQuizSaveMsg] = useState('');
  const [isSubmittingQuiz, setIsSubmittingQuiz] = useState(false);

  // Horários dinâmicos do Supabase
  const [availableSlots, setAvailableSlots] = useState([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);

  // Agendamento e Área do Paciente
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [patientCpf, setPatientCpf] = useState('');
  const [contractAccepted, setContractAccepted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('PIX');
  const [bookingFinished, setBookingFinished] = useState(false);
  const [bookingSaveMsg, setBookingSaveMsg] = useState('');
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);
  const [latestAppointment, setLatestAppointment] = useState(readStoredAppointment);
  const [sessionHistory, setSessionHistory] = useState(readStoredHistory);
  const [activePatientCallUrl, setActivePatientCallUrl] = useState('');

  // Login do paciente com e-mail e senha
  const [patientAuthMode, setPatientAuthMode] = useState('login');
  const [patientAuthName, setPatientAuthName] = useState('');
  const [patientAuthEmail, setPatientAuthEmail] = useState('');
  const [patientAuthPassword, setPatientAuthPassword] = useState('');
  const [patientAuthStatus, setPatientAuthStatus] = useState('');
  const [isSubmittingPatientAuth, setIsSubmittingPatientAuth] = useState(false);

  // Chat / Recados de Contingência (Paciente & Terapeuta)
  const [patientMessages, setPatientMessages] = useState([]);
  const [newPatientMessage, setNewPatientMessage] = useState('');
  const [messageStatus, setMessageStatus] = useState('');
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [clinicianReplyText, setClinicianReplyText] = useState('');
  const [clinicianReplyTargetKey, setClinicianReplyTargetKey] = useState('');
  const [isSendingClinicianReply, setIsSendingClinicianReply] = useState(false);

  // Autenticação e Painel Clínico
  const [session, setSession] = useState(null);
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [patientRef, setPatientRef] = useState('');
  const [clinicalNote, setClinicalNote] = useState('');
  const [noteStatus, setNoteStatus] = useState('');
  const [isSavingNote, setIsSavingNote] = useState(false);
  const [savedNotes, setSavedNotes] = useState([]);
  const [savedAppointments, setSavedAppointments] = useState([]);
  const [selectedPatientFilter, setSelectedPatientFilter] = useState('ALL');
  const [activeClinicianCallUrl, setActiveClinicianCallUrl] = useState('');
  const [activeClinicianCallLabel, setActiveClinicianCallLabel] = useState('');

  // Gestão de horários no Painel Clínico
  const [newSlotDateIso, setNewSlotDateIso] = useState('');
  const [newSlotTime, setNewSlotTime] = useState('14:00');
  const [slotAdminStatus, setSlotAdminStatus] = useState('');
  const [isSavingSlot, setIsSavingSlot] = useState(false);

  useEffect(() => {
    const syncHash = () => {
      const cleanHash = window.location.hash.replace(/^#/, '');
      if (VALID_SECTIONS.includes(cleanHash)) {
        setSection(cleanHash);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session || null));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession || null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  async function loadAvailableSlots() {
    if (!supabase) return;
    setIsLoadingSlots(true);
    try {
      const { data, error } = await supabase
        .from('available_slots')
        .select('*')
        .order('slot_date', { ascending: true })
        .order('slot_time', { ascending: true });
      if (!error && Array.isArray(data)) {
        setAvailableSlots(data);
      }
    } finally {
      setIsLoadingSlots(false);
    }
  }

  useEffect(() => {
    loadAvailableSlots();
  }, []);

  const bookingDaysList = useMemo(() => {
    const openSlots = availableSlots.filter((s) => !s.is_booked);
    if (openSlots.length === 0) {
      return FALLBACK_BOOKING_DAYS;
    }
    const grouped = new Map();
    for (const s of openSlots) {
      if (!grouped.has(s.slot_date)) {
        grouped.set(s.slot_date, []);
      }
      grouped.get(s.slot_date).push({ id: s.id, time: s.slot_time });
    }
    return Array.from(grouped.entries()).map(([label, slots]) => ({ label, slots }));
  }, [availableSlots]);

  useEffect(() => {
    if (bookingDaysList.length === 0) return;
    const foundDay = bookingDaysList.find((d) => d.label === selectedDay) || bookingDaysList[0];
    if (foundDay.label !== selectedDay) {
      setSelectedDay(foundDay.label);
    }
    const foundSlot = foundDay.slots.find((s) => s.time === selectedTime) || foundDay.slots[0];
    if (foundSlot) {
      if (foundSlot.time !== selectedTime) setSelectedTime(foundSlot.time);
      if (foundSlot.id !== selectedSlotId) setSelectedSlotId(foundSlot.id);
    }
  }, [bookingDaysList, selectedDay, selectedTime, selectedSlotId]);

  const activePatientEmail = useMemo(() => {
    const fromAppt = normalizeEmail(latestAppointment?.patient_email);
    if (fromAppt && fromAppt !== 'não informado') return fromAppt;
    const fromPatientInput = normalizeEmail(patientEmail);
    if (fromPatientInput) return fromPatientInput;
    return normalizeEmail(session?.user?.email);
  }, [latestAppointment, patientEmail, session]);

  const displayPatientName = useMemo(() => {
    const metaName = session?.user?.user_metadata?.full_name;
    if (metaName && String(metaName).trim()) return String(metaName).trim();
    if (latestAppointment?.patient_name && latestAppointment.patient_name !== 'Paciente') {
      return latestAppointment.patient_name;
    }
    if (patientName.trim()) return patientName.trim();
    if (quizRespondentName.trim()) return quizRespondentName.trim();
    if (session?.user?.email) return session.user.email.split('@')[0];
    return '';
  }, [session, latestAppointment, patientName, quizRespondentName]);

  async function loadMessagesForEmail(targetEmail) {
    if (!supabase) return;
    const cleanTarget = normalizeEmail(targetEmail);
    let query = supabase
      .from('patient_messages')
      .select('*')
      .order('created_at', { ascending: true })
      .limit(120);
    if (cleanTarget) {
      query = query.eq('patient_email', cleanTarget);
    }
    const { data, error } = await query;
    if (!error && Array.isArray(data)) {
      setPatientMessages(data);
    }
  }

  useEffect(() => {
    if (section === 'area-paciente') {
      loadMessagesForEmail(activePatientEmail);
    }
  }, [section, activePatientEmail]);

  useEffect(() => {
    if (!supabase) return;
    if (section !== 'area-paciente' && !(section === 'painel-clinico' && session)) return;

    const refreshLiveMessages = () => {
      if (section === 'area-paciente') {
        loadMessagesForEmail(activePatientEmail);
      } else if (section === 'painel-clinico' && session) {
        supabase
          .from('patient_messages')
          .select('*')
          .order('created_at', { ascending: true })
          .limit(150)
          .then(({ data }) => {
            if (Array.isArray(data)) setPatientMessages(data);
          });
      }
    };

    const channel = supabase
      .channel(`oiro-chat-${section}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'patient_messages' },
        refreshLiveMessages
      )
      .subscribe();

    const intervalId = window.setInterval(refreshLiveMessages, 4000);

    return () => {
      window.clearInterval(intervalId);
      supabase.removeChannel(channel);
    };
  }, [section, session, activePatientEmail]);

  useEffect(() => {
    async function syncPatientRecords() {
      const targetEmail = activePatientEmail;
      if (!supabase || !targetEmail) return;
      const { data } = await supabase
        .from('appointments')
        .select('*')
        .eq('patient_email', targetEmail)
        .order('created_at', { ascending: false })
        .limit(10);

      if (data && data.length > 0) {
        const latest = data[0];
        const hydratedLatest = {
          patient_name: latest.patient_name || displayPatientName || targetEmail.split('@')[0],
          patient_email: normalizeEmail(latest.patient_email),
          appointment_date: latest.appointment_date,
          appointment_time: latest.appointment_time,
          modality: 'Psicoterapia Individual Online',
          payment_method: latest.payment_method || 'PIX',
          video_room_url: latest.video_room_url || '',
          status: 'Agendada',
        };
        setLatestAppointment(hydratedLatest);
        setPatientName((prev) => prev.trim() || latest.patient_name || displayPatientName || '');
        setPatientEmail((prev) => prev.trim() || normalizeEmail(latest.patient_email));
        setSessionHistory(
          data.map((item) => ({
            title: `Sessão Agendada (${(item.appointment_date || '').split(' ')[0]} às ${item.appointment_time}) • ${item.patient_name}`,
            meta: `Valor: R$ 220,00 • Pagamento: ${item.payment_method || 'PIX'} • Status: ${item.status || 'Registrada'}`,
          }))
        );
      }
    }
    syncPatientRecords();
  }, [activePatientEmail, displayPatientName]);

  async function loadClinicalData() {
    if (!supabase || !session) return;
    const [{ data: notes }, { data: appts }, { data: msgs }] = await Promise.all([
      supabase.from('clinical_notes').select('*').order('created_at', { ascending: false }).limit(80),
      supabase.from('appointments').select('*').order('created_at', { ascending: false }).limit(80),
      supabase.from('patient_messages').select('*').order('created_at', { ascending: true }).limit(150),
    ]);
    if (notes) setSavedNotes(notes);
    if (appts) setSavedAppointments(appts);
    if (msgs) setPatientMessages(msgs);
    await loadAvailableSlots();
  }

  useEffect(() => {
    if (section === 'painel-clinico' && session) {
      loadClinicalData();
    }
  }, [section, session]);

  function navigateTo(nextSection) {
    if (nextSection === 'agendar') {
      const knownName =
        displayPatientName ||
        latestAppointment?.patient_name ||
        quizRespondentName.trim();
      const knownEmail =
        activePatientEmail ||
        normalizeEmail(latestAppointment?.patient_email) ||
        normalizeEmail(quizRespondentEmail);

      if (!patientName.trim() && knownName && knownName !== 'Paciente') {
        setPatientName(knownName);
      }
      if (!patientEmail.trim() && knownEmail && knownEmail !== 'não informado') {
        setPatientEmail(knownEmail);
      }
      setBookingFinished(false);
      setBookingSaveMsg('');
      setBookingStep(1);
      loadAvailableSlots();
    }
    setSection(nextSection);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleSendPatientMessage(e) {
    e.preventDefault();
    if (isSendingMessage || !newPatientMessage.trim()) return;
    if (!supabase) {
      setMessageStatus('Canal indisponível no momento.');
      return;
    }
    const cleanEmail = activePatientEmail || 'contato-rapido@paciente.local';
    const cleanName = displayPatientName || 'Paciente';
    setIsSendingMessage(true);
    setMessageStatus('');
    try {
      const { error } = await supabase.from('patient_messages').insert([
        {
          patient_email: cleanEmail,
          patient_name: cleanName,
          sender_role: 'patient',
          content: newPatientMessage.trim(),
        },
      ]);
      if (error) {
        setMessageStatus('Não foi possível enviar a mensagem agora. Confira se a tabela patient_messages foi criada.');
      } else {
        setNewPatientMessage('');
        setMessageStatus('Mensagem enviada.');
        await loadMessagesForEmail(cleanEmail);
      }
    } finally {
      setIsSendingMessage(false);
    }
  }

  const groupedPatients = useMemo(() => {
    const map = new Map();

    const ensureEntry = (rawEmail, fallbackName) => {
      const key = normalizeEmail(rawEmail) || 'sem-email';
      if (!map.has(key)) {
        map.set(key, {
          key,
          label: key === 'sem-email' ? 'Sem e-mail informado' : key,
          name: fallbackName && fallbackName.trim() ? fallbackName.trim() : 'Paciente',
          appointments: [],
          notes: [],
          messages: [],
        });
      } else if (fallbackName && fallbackName.trim() && fallbackName !== 'Paciente' && map.get(key).name === 'Paciente') {
        map.get(key).name = fallbackName.trim();
      }
      return map.get(key);
    };

    for (const appt of savedAppointments) {
      ensureEntry(appt.patient_email, appt.patient_name).appointments.push(appt);
    }

    for (const note of savedNotes) {
      const cleanRef = normalizeEmail(note.patient_reference);
      if (cleanRef && cleanRef.includes('@')) {
        ensureEntry(cleanRef, cleanRef).notes.push(note);
      } else {
        const key = cleanRef || 'registro-geral';
        if (!map.has(key)) {
          map.set(key, {
            key,
            label: note.patient_reference || 'Registro Geral',
            name: note.patient_reference || 'Registro Geral',
            appointments: [],
            notes: [],
            messages: [],
          });
        }
        map.get(key).notes.push(note);
      }
    }

    for (const msg of patientMessages) {
      ensureEntry(msg.patient_email, msg.patient_name).messages.push(msg);
    }

    return Array.from(map.values());
  }, [savedAppointments, savedNotes, patientMessages]);

  const selectablePatientsForClinician = useMemo(
    () => groupedPatients.filter((p) => p.key.includes('@')),
    [groupedPatients]
  );

  useEffect(() => {
    if (selectedPatientFilter !== 'ALL' && selectedPatientFilter !== 'registro-geral' && selectedPatientFilter !== 'sem-email') {
      setClinicianReplyTargetKey(selectedPatientFilter);
      setPatientRef(selectedPatientFilter);
    } else if (!clinicianReplyTargetKey && selectablePatientsForClinician.length > 0) {
      setClinicianReplyTargetKey(selectablePatientsForClinician[0].key);
    }
  }, [selectedPatientFilter, selectablePatientsForClinician, clinicianReplyTargetKey]);

  async function handleSendClinicianReply(e) {
    e.preventDefault();
    if (isSendingClinicianReply || !clinicianReplyText.trim()) return;
    const targetKey =
      selectedPatientFilter !== 'ALL' && selectedPatientFilter !== 'registro-geral' && selectedPatientFilter !== 'sem-email'
        ? selectedPatientFilter
        : clinicianReplyTargetKey;
    if (!targetKey || !targetKey.includes('@')) return;

    setIsSendingClinicianReply(true);
    try {
      const targetPatient = groupedPatients.find((p) => p.key === targetKey);
      const { error } = await supabase.from('patient_messages').insert([
        {
          patient_email: targetKey,
          patient_name: targetPatient?.name || 'Paciente',
          sender_role: 'psychologist',
          content: clinicianReplyText.trim(),
        },
      ]);
      if (!error) {
        setClinicianReplyText('');
        await loadClinicalData();
      }
    } finally {
      setIsSendingClinicianReply(false);
    }
  }

  async function handleAddAvailableSlot(e) {
    e.preventDefault();
    if (isSavingSlot) return;
    if (!supabase || !session) {
      setSlotAdminStatus('Faça login no painel para liberar horários.');
      return;
    }
    if (!newSlotDateIso || !newSlotTime.trim()) {
      setSlotAdminStatus('Escolha a data e o horário para liberar.');
      return;
    }
    setIsSavingSlot(true);
    setSlotAdminStatus('');
    try {
      const formattedDate = formatDateInputToLabel(newSlotDateIso);
      const cleanTime = newSlotTime.trim();
      const alreadyExists = availableSlots.some(
        (s) => s.slot_date === formattedDate && s.slot_time === cleanTime
      );
      if (alreadyExists) {
        setSlotAdminStatus('Este dia e horário já estão cadastrados na agenda.');
        return;
      }
      const { error } = await supabase.from('available_slots').insert([
        {
          slot_date: formattedDate,
          slot_time: cleanTime,
          is_booked: false,
        },
      ]);
      if (error) {
        setSlotAdminStatus('Não foi possível salvar o horário. Confira se a tabela available_slots foi criada no Supabase.');
      } else {
        setSlotAdminStatus(`Horário ${formattedDate} às ${cleanTime} liberado na agenda.`);
        await loadAvailableSlots();
      }
    } finally {
      setIsSavingSlot(false);
    }
  }

  async function handleToggleSlotBooked(slot) {
    if (!supabase || !session) return;
    await supabase
      .from('available_slots')
      .update({ is_booked: !slot.is_booked })
      .eq('id', slot.id);
    await loadAvailableSlots();
  }

  async function handleDeleteSlot(slotId) {
    if (!supabase || !session) return;
    await supabase.from('available_slots').delete().eq('id', slotId);
    await loadAvailableSlots();
  }

  async function handlePatientPasswordAuth(e) {
    e.preventDefault();
    if (isSubmittingPatientAuth) return;
    const cleanEmail = normalizeEmail(patientAuthEmail);
    const cleanName = patientAuthName.trim();

    if (!cleanEmail || !cleanEmail.includes('@')) {
      setPatientAuthStatus('Informe um e-mail válido.');
      return;
    }
    if (!patientAuthPassword || patientAuthPassword.length < 6) {
      setPatientAuthStatus('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    if (patientAuthMode === 'signup' && !cleanName) {
      setPatientAuthStatus('Informe seu nome completo para criar a conta.');
      return;
    }
    if (!supabase) {
      setPatientAuthStatus('Autenticação indisponível no momento.');
      return;
    }

    setIsSubmittingPatientAuth(true);
    setPatientAuthStatus('');
    try {
      if (patientAuthMode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password: patientAuthPassword,
          options: {
            data: { full_name: cleanName },
          },
        });
        if (error) {
          setPatientAuthStatus('Não foi possível concluir o cadastro agora. Verifique os dados e tente novamente.');
        } else {
          setPatientName(cleanName);
          setPatientEmail(cleanEmail);
          setPatientAuthPassword('');
          if (data?.session) {
            setPatientAuthStatus('Cadastro concluído. Seu acesso já está liberado.');
          } else {
            setPatientAuthStatus(
              'Cadastro realizado. Se a confirmação por e-mail estiver habilitada para o seu acesso, confira sua caixa de entrada e a pasta de spam antes de entrar.'
            );
          }
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password: patientAuthPassword,
        });
        if (error) {
          setPatientAuthStatus('E-mail ou senha inválidos.');
        } else {
          const userMetaName = data?.user?.user_metadata?.full_name;
          if (userMetaName) setPatientName(String(userMetaName));
          setPatientEmail(cleanEmail);
          setPatientAuthPassword('');
          setPatientAuthStatus('');
        }
      }
    } finally {
      setIsSubmittingPatientAuth(false);
    }
  }

  async function handlePatientSignOut() {
    setActivePatientCallUrl('');
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(STORAGE_APPOINTMENT_KEY);
        window.localStorage.removeItem(STORAGE_HISTORY_KEY);
      } catch {
        // Ignora falhas de armazenamento local
      }
    }
    setLatestAppointment(null);
    setSessionHistory([]);
    setPatientMessages([]);
    setPatientName('');
    setPatientEmail('');
    setPatientAuthPassword('');
    setPatientAuthStatus('');
    if (supabase && session) {
      await supabase.auth.signOut();
    }
    navigateTo('inicio');
  }

  const activeDayObj = useMemo(
    () => bookingDaysList.find((d) => d.label === selectedDay) || bookingDaysList[0],
    [bookingDaysList, selectedDay]
  );

  const activePillar = useMemo(
    () => PILLARS.find((p) => p.id === selectedPillarId) || PILLARS[0],
    [selectedPillarId]
  );

  const allItems = useMemo(() => QUIZ_BLOCKS.flatMap((b) => b.items), []);
  const activeQuizBlock = QUIZ_BLOCKS[quizBlockIndex] || QUIZ_BLOCKS[0];

  const blockAverages = useMemo(() => {
    return QUIZ_BLOCKS.map((block) => {
      const scores = block.items.map((item) => getTransformedScore(item, answers));
      const avg = scores.reduce((acc, v) => acc + v, 0) / scores.length;
      return { id: block.id, label: block.label, avg: Number(avg.toFixed(2)) };
    });
  }, [answers]);

  const narrativeInsight = useMemo(
    () => buildNarrativeInsight(answers, blockAverages),
    [answers, blockAverages]
  );

  function handleAnswerChange(itemId, value) {
    setAnswers((prev) => ({ ...prev, [itemId]: value }));
  }

  async function handleQuizSubmit(e) {
    e.preventDefault();
    if (isSubmittingQuiz) return;

    const cleanName = quizRespondentName.trim();
    const cleanEmail = normalizeEmail(quizRespondentEmail);
    if (!cleanName || !cleanEmail || !cleanEmail.includes('@')) {
      setQuizFormError('Preencha seu nome e um e-mail válido para vincular esta leitura.');
      return;
    }

    setQuizFormError('');
    setIsSubmittingQuiz(true);
    setShowQuizResult(true);
    setQuizSaveMsg('');

    setPatientName((prev) => prev.trim() || cleanName);
    setPatientEmail((prev) => prev.trim() || cleanEmail);

    try {
      if (!supabase) return;
      const { error } = await supabase.from('quiz_responses').insert([
        {
          respondent_name: cleanName,
          respondent_email: cleanEmail,
          answers,
          block_averages: blockAverages,
          top_context: narrativeInsight.title,
          top_average: Math.max(...blockAverages.map((b) => b.avg)),
        },
      ]);
      setQuizSaveMsg(
        error
          ? 'Devolutiva exibida na tela; não foi possível salvar no banco agora.'
          : `Leitura vinculada a ${cleanEmail} e salva com segurança.`
      );
    } finally {
      setIsSubmittingQuiz(false);
    }
  }

  async function handleFinishBooking() {
    if (isSubmittingBooking) return;
    setIsSubmittingBooking(true);

    const cleanName = (patientName.trim() || displayPatientName || 'Paciente').trim();
    const cleanEmail = normalizeEmail(patientEmail || activePatientEmail) || 'não informado';
    const cleanCpf = patientCpf.trim();

    let createdRoomUrl = '';
    let roomCreationError = '';
    if (supabase) {
      try {
        const { data: roomData, error: roomError } = await supabase.functions.invoke('create-daily-room', {
          body: {
            patientName: cleanName,
            patientEmail: cleanEmail,
            appointmentDate: selectedDay,
            appointmentTime: selectedTime,
          },
        });
        if (!roomError && roomData?.roomUrl) {
          createdRoomUrl = roomData.roomUrl;
        } else {
          roomCreationError = roomError?.message || roomData?.error || 'Sala Daily.co não retornada';
        }
      } catch (err) {
        roomCreationError = err instanceof Error ? err.message : 'Falha ao chamar create-daily-room';
      }
    }

    const nextAppointment = {
      patient_name: cleanName,
      patient_email: cleanEmail,
      appointment_date: selectedDay,
      appointment_time: selectedTime,
      modality: 'Psicoterapia Individual Online',
      payment_method: paymentMethod,
      video_room_url: createdRoomUrl,
      status: 'Agendada',
    };
    const nextHistory = [
      {
        title: `Sessão Agendada (${selectedDay.split(' ')[0]} às ${selectedTime}) • ${cleanName}`,
        meta: `Valor: R$ 220,00 • Pagamento: ${paymentMethod}${cleanCpf ? ` • CPF: ${cleanCpf}` : ''} • Status: Registrada`,
      },
      ...sessionHistory,
    ];

    setLatestAppointment(nextAppointment);
    setSessionHistory(nextHistory);
    setBookingFinished(true);
    setBookingStep(4);
    setBookingSaveMsg('');

    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_APPOINTMENT_KEY, JSON.stringify(nextAppointment));
        window.localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(nextHistory));
      } catch {
        // Ignora falhas de armazenamento local
      }
    }

    try {
      if (!supabase) return;
      const { error } = await supabase.from('appointments').insert([
        {
          appointment_date: selectedDay,
          appointment_time: selectedTime,
          patient_name: cleanName,
          patient_email: cleanEmail,
          patient_cpf: cleanCpf || null,
          payment_method: paymentMethod,
          video_room_url: createdRoomUrl || null,
          status: 'registrado',
        },
      ]);

      if (selectedSlotId) {
        await supabase
          .from('available_slots')
          .update({ is_booked: true })
          .eq('id', selectedSlotId);
        await loadAvailableSlots();
      }

      if (error) {
        setBookingSaveMsg('Pré-agendamento atualizado na tela; não foi possível gravar no banco agora.');
      } else if (!createdRoomUrl) {
        setBookingSaveMsg(
          `Agendamento salvo no banco, mas a sala Daily.co não foi gerada (${roomCreationError}). Verifique a Edge Function e a DAILY_API_KEY.`
        );
      } else {
        setBookingSaveMsg('Pré-agendamento, horário bloqueado e sala exclusiva Daily.co salvos no Supabase.');
      }
    } finally {
      setIsSubmittingBooking(false);
    }
  }

  async function handleSignIn(e) {
    e.preventDefault();
    setAuthError('');
    if (!supabase) {
      setAuthError('Supabase não configurado neste ambiente.');
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({
      email: authEmail.trim(),
      password: authPassword,
    });
    if (error) {
      setAuthError('E-mail ou senha inválidos.');
    }
  }

  async function handleSignOut() {
    setActiveClinicianCallUrl('');
    setActiveClinicianCallLabel('');
    if (!supabase) return;
    await supabase.auth.signOut();
    setSavedNotes([]);
    setSavedAppointments([]);
    setPatientMessages([]);
    setSelectedPatientFilter('ALL');
  }

  async function handleSaveNote(e) {
    e.preventDefault();
    if (isSavingNote || !clinicalNote.trim()) return;
    if (!supabase || !session) {
      setNoteStatus('Faça login para salvar no Supabase.');
      return;
    }
    setIsSavingNote(true);
    try {
      const cleanRef =
        selectedPatientFilter !== 'ALL' && selectedPatientFilter !== 'registro-geral' && selectedPatientFilter !== 'sem-email'
          ? selectedPatientFilter
          : normalizeEmail(patientRef) || patientRef.trim() || 'Registro Geral';
      const { error } = await supabase.from('clinical_notes').insert([
        {
          user_id: session.user.id,
          patient_reference: cleanRef,
          content: clinicalNote.trim(),
        },
      ]);
      if (error) {
        setNoteStatus('Erro ao salvar anotação no Supabase.');
      } else {
        setClinicalNote('');
        setNoteStatus('Anotação salva no banco com sucesso.');
        loadClinicalData();
      }
    } finally {
      setIsSavingNote(false);
    }
  }

  const filteredAppointments = useMemo(() => {
    if (selectedPatientFilter === 'ALL') return savedAppointments;
    return savedAppointments.filter(
      (a) => (normalizeEmail(a.patient_email) || 'sem-email') === selectedPatientFilter
    );
  }, [savedAppointments, selectedPatientFilter]);

  const filteredNotes = useMemo(() => {
    if (selectedPatientFilter === 'ALL') return savedNotes;
    return savedNotes.filter((n) => {
      const cleanRef = normalizeEmail(n.patient_reference);
      if (cleanRef && cleanRef.includes('@')) return cleanRef === selectedPatientFilter;
      return (cleanRef || 'registro-geral') === selectedPatientFilter;
    });
  }, [savedNotes, selectedPatientFilter]);

  const filteredMessages = useMemo(() => {
    if (selectedPatientFilter === 'ALL') return patientMessages;
    return patientMessages.filter(
      (m) => (normalizeEmail(m.patient_email) || 'sem-email') === selectedPatientFilter
    );
  }, [patientMessages, selectedPatientFilter]);

  const activeTargetPatientObj = useMemo(() => {
    const key =
      selectedPatientFilter !== 'ALL' && selectedPatientFilter !== 'registro-geral' && selectedPatientFilter !== 'sem-email'
        ? selectedPatientFilter
        : clinicianReplyTargetKey;
    return groupedPatients.find((p) => p.key === key) || null;
  }, [selectedPatientFilter, clinicianReplyTargetKey, groupedPatients]);

  const hasPatientView = Boolean(latestAppointment || session?.user?.email);

  return (
    <div
      style={{ backgroundColor: PALETTE.creme, color: PALETTE.marinho, fontFamily: "'Inter', sans-serif" }}
      className="min-h-screen flex flex-col"
    >
      <header className="sticky top-0 z-20 bg-[#F3EEE7]/95 backdrop-blur border-b border-[#B8B0A7]/40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigateTo('inicio')}
            className="flex items-center gap-2.5 text-left"
          >
            <span style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl font-bold leading-none">
              oiro
            </span>
            <span className="h-4 w-px bg-[#B8B0A7]" />
            <span className="text-[11px] uppercase tracking-[0.22em] font-medium text-[#5A2632]">
              PSICOLOGIA
            </span>
          </button>

          <nav className="flex flex-wrap items-center gap-6 text-[12px] tracking-[0.6px] font-medium">
            {[
              { id: 'inicio', label: 'Início' },
              { id: 'terapia-online', label: 'Terapia Online' },
              { id: 'temas', label: 'Temas' },
              { id: 'questionario', label: 'Questionário' },
              { id: 'cursos', label: 'Cursos' },
              { id: 'sobre-ro', label: 'Sobre o Rô' },
            ].map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`pb-1 transition ${
                    active
                      ? 'font-semibold text-[#5A2632] border-b-2 border-[#5A2632]'
                      : 'text-[#17212B]/80 hover:text-[#17212B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigateTo('area-paciente')}
              className="text-[12px] tracking-[0.6px] font-semibold px-4 py-2 rounded-full border border-[#17212B]/30 bg-transparent hover:bg-[#17212B] hover:text-[#F3EEE7] transition"
            >
              ÁREA DO PACIENTE
            </button>
            <button
              type="button"
              onClick={() => navigateTo('agendar')}
              style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
              className="text-[12px] tracking-[0.6px] font-semibold px-5 py-2.5 rounded-full shadow-sm hover:opacity-90 transition"
            >
              AGENDAR CONSULTA
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {section === 'inicio' && (
          <>
            <section className="max-w-6xl mx-auto px-6 pt-14 pb-16 relative">
              <div className="grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <div
                    style={{ backgroundColor: PALETTE.roseSuave, color: PALETTE.vinho }}
                    className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold px-3.5 py-1.5 rounded-full mb-5"
                  >
                    <span>✦</span>
                    <span>Psicologia humana, direta e contemporânea</span>
                  </div>

                  <h1
                    style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: '-1.5px' }}
                    className="text-5xl sm:text-[60px] font-normal leading-none mt-3 mb-5"
                  >
                    Oi, sou o Rô. Psicólogo.
                  </h1>

                  <p
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: PALETTE.vinho }}
                    className="text-2xl sm:text-[28px] italic leading-snug mb-5"
                  >
                    Mas também a pessoa que conversa com você sobre aquilo que normalmente fica difícil de colocar em
                    palavras.
                  </p>

                  <p className="text-base leading-relaxed text-[#17212B]/80 max-w-xl mb-8">
                    Nem sempre é fácil entender o que está acontecendo com a gente. Às vezes ajuda ter um lugar seguro,
                    ético e sem julgamentos para conversar sobre suas relações, escolhas profissionais e a vida que você
                    quer construir.
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => navigateTo('agendar')}
                      style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                      className="text-[12px] tracking-[0.6px] font-semibold px-8 py-4 rounded-full shadow-md hover:opacity-90 transition"
                    >
                      AGENDAR CONSULTA ONLINE →
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('questionario')}
                      className="text-[12px] tracking-[0.6px] font-semibold px-8 py-4 rounded-full border border-[#B8B0A7]/40 bg-white hover:bg-[#FAF8F5] transition"
                    >
                      QUESTIONÁRIO GRATUITO
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div
                    style={{ backgroundColor: PALETTE.marinho, color: PALETTE.creme }}
                    className="rounded-2xl p-10 shadow-xl flex flex-col justify-between min-h-[394px]"
                  >
                    <div>
                      <p
                        style={{ color: PALETTE.rose }}
                        className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-5"
                      >
                        O Propósito Oiro
                      </p>
                      <blockquote
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-2xl sm:text-[28px] italic leading-relaxed"
                      >
                        &ldquo;A psicologia não precisa de fórmulas prontas ou rótulos distantes. Ela acontece na
                        conversa genuína e na investigação cuidadosa da nossa história.&rdquo;
                      </blockquote>
                    </div>

                    <div className="pt-6 mt-8 border-t border-[#F3EEE7]/15 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold">Psicólogo Ronald</p>
                        <p className="text-xs text-[#F3EEE7]/70">CRP 05/55133 • Atendimento Adulto</p>
                      </div>
                      <span className="w-9 h-9 rounded-full bg-[#F3EEE7]/10 flex items-center justify-center text-xs">
                        Rô
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="max-w-6xl mx-auto px-6 py-12">
              <div className="text-center max-w-xl mx-auto mb-10">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-2">
                  Os Três Pilares da Marca
                </p>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-normal leading-10 mb-2">
                  Onde focamos nossa atenção
                </h2>
                <p className="text-sm text-[#17212B]/75">
                  Acompanhamento voltado para as áreas mais recorrentes e transformadoras da vida adulta.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {PILLARS.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="rounded-2xl p-8 bg-white/70 border border-[#B8B0A7]/30 shadow-sm flex flex-col justify-between min-h-[314px]"
                  >
                    <div>
                      <div
                        style={{ backgroundColor: PALETTE.roseSuave }}
                        className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
                      >
                        <PillarIcon type={pillar.id} />
                      </div>
                      <h3
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-2xl font-normal leading-8 mb-3"
                      >
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#17212B]/80 mb-6">{pillar.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPillarId(pillar.id);
                        navigateTo('temas');
                      }}
                      style={{ color: PALETTE.vinho }}
                      className="text-xs uppercase tracking-wider font-semibold text-left hover:underline"
                    >
                      Explorar pilar →
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="max-w-6xl mx-auto px-6 pt-4 pb-16">
              <div
                style={{ backgroundColor: PALETTE.marinho, color: PALETTE.creme }}
                className="rounded-3xl p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
              >
                <div className="max-w-2xl">
                  <p style={{ color: PALETTE.rose }} className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-2">
                    Agendamento Simplificado
                  </p>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-normal leading-10 mt-4 mb-3">
                    Sua consulta em poucos cliques
                  </h2>
                  <p className="text-sm leading-relaxed text-[#F3EEE7]/85">
                    Escolha seu horário na agenda oficial do Psicólogo Ronald, conclua a triagem e entre na sala
                    exclusiva da videochamada direto pela área do paciente.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('agendar')}
                  style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                  className="text-[12px] tracking-[0.6px] font-semibold px-7 py-4 rounded-full whitespace-nowrap hover:opacity-90 transition"
                >
                  VER HORÁRIOS DISPONÍVEIS →
                </button>
              </div>
            </section>
          </>
        )}

        {section === 'terapia-online' && (
          <section className="max-w-4xl mx-auto px-6 py-14">
            <div className="text-center mb-10">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-2">
                Serviço Principal
              </p>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-5xl font-normal leading-none mt-4 mb-2">
                Psicoterapia Individual Online
              </h1>
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif", color: PALETTE.vinho }}
                className="text-xl italic"
              >
                Atendimento adulto conduzido pelo Psicólogo Ronald (CRP 05/55133).
              </p>
            </div>

            <div className="rounded-2xl p-12 mt-12 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-6">
              <p className="text-sm sm:text-base leading-relaxed text-[#17212B]/85">
                A terapia pode ser um espaço para olhar com mais cuidado para situações que se repetem, escolhas que
                parecem difíceis e sentimentos que nem sempre são simples de organizar. O trabalho começa pelo que está
                acontecendo na sua vida, no seu contexto e nas relações que você constrói.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#17212B]/85">
                Não existe uma fórmula pronta: o processo é construído em conjunto, com objetivos e caminhos revistos ao
                longo do acompanhamento. O atendimento é 100% online, permitindo que você participe de onde estiver, com
                total sigilo e segurança profissional.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl p-5 bg-[#F3EEE7]/50 border border-[#B8B0A7]/20">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#5A2632] mb-2">
                    Formato e Duração
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#17212B]/80">
                    Sessões individuais semanais ou quinzenais (50 minutos de duração), em sala exclusiva de vídeo
                    criptografada dentro da própria plataforma.
                  </p>
                </div>
                <div className="rounded-xl p-5 bg-[#F3EEE7]/50 border border-[#B8B0A7]/20">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#5A2632] mb-2">
                    Abordagem Científica
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#17212B]/80">
                    Fundamentada na Análise do Comportamento e na Terapia de Aceitação e Compromisso (ACT), focada na
                    promoção de flexibilidade psicológica.
                  </p>
                </div>
              </div>

              <div className="pt-4 text-center">
                <button
                  type="button"
                  onClick={() => navigateTo('agendar')}
                  style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                  className="text-[12px] tracking-[0.6px] font-semibold px-8 py-4 rounded-full shadow-md hover:opacity-90 transition"
                >
                  AGENDAR PRIMEIRA SESSÃO AUTOMATIZADA →
                </button>
              </div>
            </div>
          </section>
        )}

        {section === 'temas' && (
          <section className="max-w-5xl mx-auto px-6 py-14">
            <div className="text-center mb-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-2">
                Pilares Editoriais
              </p>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-5xl font-normal leading-none mt-4 mb-2">
                Explorando os Temas
              </h1>
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif", color: PALETTE.vinho }}
                className="text-xl italic mb-7"
              >
                Conflitos, transições e escolhas que moldam a nossa experiência cotidiana.
              </p>

              <div className="flex flex-wrap justify-center gap-6">
                {PILLARS.map((pillar) => {
                  const selected = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setSelectedPillarId(pillar.id)}
                      style={{
                        backgroundColor: selected ? PALETTE.vinho : 'rgba(255, 255, 255, 0.6)',
                        color: selected ? PALETTE.creme : PALETTE.marinho,
                      }}
                      className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.6px] font-semibold px-5 py-3 rounded-full border border-[#B8B0A7]/30 shadow-sm transition"
                    >
                      <PillarIcon type={pillar.id} />
                      <span>{pillar.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl p-12 mt-12 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-5">
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl font-normal leading-9">
                {activePillar.heading}
              </h2>
              {activePillar.details.map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-base leading-relaxed text-[#17212B]/85">
                  {paragraph}
                </p>
              ))}
              <div className="pt-5 border-t border-[#B8B0A7]/35 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs sm:text-sm text-[#17212B]/70">
                  Deseja investigar como esse tema se manifesta na sua rotina?
                </span>
                <button
                  type="button"
                  onClick={() => navigateTo('questionario')}
                  style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                  className="text-[12px] tracking-[0.6px] font-semibold px-6 py-3.5 rounded-full"
                >
                  FAZER O QUESTIONÁRIO GRATUITO
                </button>
              </div>
            </div>
          </section>
        )}

        {section === 'questionario' && (
          <section className="max-w-3xl mx-auto px-6 py-14">
            {!quizStarted ? (
              <div className="rounded-2xl p-10 sm:p-12 bg-white/90 border border-[#B8B0A7]/30 shadow-sm space-y-6">
                <div
                  style={{ backgroundColor: PALETTE.roseSuave, color: PALETTE.vinho }}
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold px-3.5 py-1.5 rounded-full"
                >
                  <span>✦</span>
                  <span>Ferramenta Autoral de Autorreflexão</span>
                </div>

                <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl sm:text-5xl font-normal">
                  Como você está?
                </h1>

                <p
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: PALETTE.vinho }}
                  className="text-xl italic leading-snug"
                >
                  Nem sempre é fácil perceber o que está acontecendo com a gente quando estamos no meio da situação.
                </p>

                <p className="text-sm sm:text-base leading-relaxed text-[#17212B]/80">
                  Responda algumas perguntas sobre seu momento atual em etapas curtas por tema. Ao final, você recebe
                  uma devolutiva para observar quais áreas podem estar pedindo atenção. Leva cerca de 3 a 5 minutos.
                </p>

                <div className="rounded-xl p-5 bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 space-y-1">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#17212B]">
                    Instruções de Preenchimento
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#17212B]/80">
                    Pense nas últimas 4 semanas. Não existem respostas certas ou erradas. Responda considerando o que tem
                    acontecido de verdade, e não o que gostaria que acontecesse.
                  </p>
                </div>

                <div className="pt-4 border-t border-[#B8B0A7]/35 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#17212B]/65">5 etapas temáticas • 20 itens</span>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizBlockIndex(0);
                      setQuizStarted(true);
                    }}
                    style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                    className="text-[12px] tracking-[0.6px] font-semibold px-7 py-4 rounded-full shadow-md hover:opacity-90 transition"
                  >
                    COMEÇAR O QUESTIONÁRIO →
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold">
                      Etapa {quizBlockIndex + 1} de {QUIZ_BLOCKS.length} • {activeQuizBlock.label}
                    </p>
                    <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-normal">
                      Como você está?
                    </h1>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizStarted(false);
                      setShowQuizResult(false);
                    }}
                    className="text-xs underline text-[#17212B]/75"
                  >
                    Voltar às instruções
                  </button>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {QUIZ_BLOCKS.map((blk, idx) => {
                    const isCurrent = idx === quizBlockIndex;
                    const isCompleted = blk.items.every((it) => Boolean(answers[it.id]));
                    return (
                      <button
                        key={blk.id}
                        type="button"
                        onClick={() => setQuizBlockIndex(idx)}
                        style={{
                          backgroundColor: isCurrent ? PALETTE.vinho : isCompleted ? PALETTE.marinho : 'rgba(255,255,255,0.6)',
                          color: isCurrent || isCompleted ? PALETTE.creme : PALETTE.marinho,
                        }}
                        className="py-2 px-2 rounded-full text-[11px] font-medium border border-[#B8B0A7]/30 truncate transition"
                      >
                        {idx + 1}. {blk.label}
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={handleQuizSubmit} className="space-y-6">
                  <div className="rounded-2xl p-8 sm:p-10 bg-white/90 border border-[#B8B0A7]/30 shadow-sm space-y-6">
                    <div className="flex items-center justify-between gap-2 border-b border-[#B8B0A7]/30 pb-4">
                      <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl font-normal">
                        {activeQuizBlock.label}
                      </h2>
                      <span className="text-xs text-[#17212B]/65">
                        {Object.keys(answers).length}/{allItems.length} respondidas no total
                      </span>
                    </div>

                    {activeQuizBlock.items.map((item) => (
                      <div key={item.id} className="space-y-3 pt-2">
                        <h3 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-normal leading-8">
                          {item.id}. &ldquo;{item.text}&rdquo;
                        </h3>
                        <div className="space-y-3">
                          {SCALE_OPTIONS.map((opt) => {
                            const active = answers[item.id] === opt.value;
                            return (
                              <button
                                key={opt.value}
                                type="button"
                                onClick={() => handleAnswerChange(item.id, opt.value)}
                                style={{
                                  backgroundColor: active ? PALETTE.vinho : 'rgba(243, 238, 231, 0.4)',
                                  color: active ? PALETTE.creme : PALETTE.marinho,
                                }}
                                className="w-full text-left px-4 py-4 rounded-xl border border-[#B8B0A7]/30 text-sm font-medium transition flex items-center justify-between"
                              >
                                <span>
                                  <strong>{opt.value}</strong> — {opt.label}
                                </span>
                                {active && <span className="text-xs">Selecionado</span>}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}

                    <div className="pt-4 border-t border-[#B8B0A7]/30 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        disabled={quizBlockIndex === 0}
                        onClick={() => setQuizBlockIndex((prev) => Math.max(0, prev - 1))}
                        className="text-xs uppercase tracking-wider font-semibold px-5 py-3 rounded-full border border-[#B8B0A7]/50 disabled:opacity-40"
                      >
                        ← Etapa Anterior
                      </button>

                      {quizBlockIndex < QUIZ_BLOCKS.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => setQuizBlockIndex((prev) => Math.min(QUIZ_BLOCKS.length - 1, prev + 1))}
                          style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                          className="text-xs uppercase tracking-wider font-semibold px-6 py-3 rounded-full"
                        >
                          Próxima Etapa →
                        </button>
                      ) : (
                        <span className="text-xs font-medium text-[#5A2632]">
                          Última etapa concluída — preencha seus dados abaixo para ver a devolutiva.
                        </span>
                      )}
                    </div>
                  </div>

                  {quizBlockIndex === QUIZ_BLOCKS.length - 1 && (
                    <div className="rounded-2xl p-8 bg-white/90 border border-[#B8B0A7]/30 shadow-sm space-y-4">
                      <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-normal">
                        Seus dados para vínculo
                      </h2>
                      <p className="text-xs text-[#17212B]/75">
                        Nome e e-mail vinculam esta leitura ao seu histórico caso você agende uma sessão.
                      </p>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          required
                          placeholder="Seu nome completo *"
                          value={quizRespondentName}
                          onChange={(e) => setQuizRespondentName(e.target.value)}
                          className="px-4 py-3 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                        />
                        <input
                          type="email"
                          required
                          placeholder="Seu e-mail *"
                          value={quizRespondentEmail}
                          onChange={(e) => setQuizRespondentEmail(e.target.value)}
                          className="px-4 py-3 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                        />
                      </div>
                      {quizFormError && <p className="text-xs font-medium text-[#5A2632]">{quizFormError}</p>}

                      <button
                        type="submit"
                        disabled={isSubmittingQuiz}
                        style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                        className="text-[12px] tracking-[0.6px] font-semibold px-7 py-4 rounded-full shadow-md disabled:opacity-60"
                      >
                        {isSubmittingQuiz ? 'Salvando Devolutiva...' : 'VER DEVOLUTIVA REFLEXIVA →'}
                      </button>
                    </div>
                  )}
                </form>

                {showQuizResult && (
                  <div
                    style={{ borderColor: PALETTE.vinho }}
                    className="rounded-2xl p-8 bg-white/95 border-2 shadow-sm space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold">
                        Leitura Psicoeducativa • {narrativeInsight.code}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {blockAverages.map((b) => (
                          <span
                            key={b.id}
                            className="text-[11px] px-2.5 py-1 rounded-full bg-[#F3EEE7] border border-[#B8B0A7]/40"
                          >
                            {b.label}: <strong>{b.avg}</strong>
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl font-normal">
                      {narrativeInsight.title}
                    </h3>

                    <div className="space-y-3 text-sm leading-relaxed text-[#17212B]/85">
                      <p>
                        <strong>Leitura do momento:</strong> {narrativeInsight.reading}
                      </p>
                      <p>
                        <strong>Pontos de atenção:</strong> {narrativeInsight.attention}
                      </p>
                      <p className="rounded-xl p-4 bg-[#F3EEE7]/70 border border-[#B8B0A7]/30">
                        <strong className="text-[#5A2632]">Convite à reflexão:</strong> {narrativeInsight.reflection}
                      </p>
                      <p>
                        <strong>Próximos passos:</strong> {narrativeInsight.nextStep}
                      </p>
                    </div>

                    <p className="text-xs text-[#17212B]/65">
                      Esta leitura tem caráter psicoeducativo e de auto-observação (não constitui diagnóstico ou teste
                      psicométrico).
                    </p>
                    {quizSaveMsg && <p className="text-xs font-medium text-[#5A2632]">{quizSaveMsg}</p>}
                    <button
                      type="button"
                      onClick={() => navigateTo('agendar')}
                      style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                      className="text-[12px] tracking-[0.6px] font-semibold px-6 py-3.5 rounded-full"
                    >
                      AGENDAR CONSULTA ONLINE →
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {section === 'cursos' && (
          <section className="max-w-5xl mx-auto px-6 py-14">
            <div className="text-center mb-10">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-2">
                Produtos Digitais
              </p>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-5xl font-normal leading-none mt-4 mb-2">
                Cursos e Workbooks
              </h1>
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif", color: PALETTE.vinho }}
                className="text-xl italic"
              >
                Materiais assíncronos para explorar temas específicos no seu ritmo.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-7">
              {COURSES.map((course) => (
                <div
                  key={course.id}
                  className="rounded-2xl p-8 bg-white/80 border border-[#B8B0A7]/30 shadow-sm flex flex-col justify-between gap-6"
                >
                  <div>
                    <span
                      style={{ backgroundColor: PALETTE.roseSuave, color: PALETTE.vinho }}
                      className="inline-block text-[10px] uppercase tracking-[0.18em] font-semibold px-3 py-1 rounded-full mb-4"
                    >
                      {course.tag}
                    </span>
                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl font-normal mb-3">
                      {course.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#17212B]/80 mb-6">{course.description}</p>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#17212B]/80">
                      {course.bullets.map((b, i) => (
                        <li key={i}>✓ {b}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-[#B8B0A7]/35 flex items-center justify-between gap-4">
                    <span style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-normal">
                      {course.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo('area-paciente')}
                      style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                      className="text-[12px] tracking-[0.6px] font-semibold px-5 py-3 rounded-full hover:opacity-90 transition"
                    >
                      COMPRAR E ACESSAR AGORA
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {section === 'sobre-ro' && (
          <section className="max-w-4xl mx-auto px-6 py-14">
            <div className="text-center mb-10">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-2">
                Quem Conduz a Prática
              </p>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-5xl font-normal leading-none mt-4 mb-2">
                Sobre o Psicólogo Ronald
              </h1>
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif", color: PALETTE.vinho }}
                className="text-xl italic"
              >
                CRP 05/55133 • Prática científica e sensibilidade clínica.
              </p>
            </div>

            <div className="rounded-2xl p-10 sm:p-12 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-5">
              <p className="text-sm sm:text-base leading-relaxed text-[#17212B]/85">
                Oi, sou o Rô (Ronald). Psicólogo. Gosto de pensar a Psicologia como um espaço de investigação e
                conversa — não para encaixar pessoas em explicações prontas, mas para compreender o que acontece em suas
                vidas e construir possibilidades reais.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#17212B]/85">
                Meu trabalho dialoga diretamente com a ciência psicológica baseada em evidências, com ênfase na Análise
                do Comportamento e na Terapia de Aceitação e Compromisso (ACT). Entendo que o ambiente terapêutico deve
                ser ético, seguro e acolhedor, onde a tecnologia atua para facilitar a comunicação e garantir sua
                privacidade.
              </p>

              <div className="rounded-xl p-6 bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 space-y-2">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[#17212B]">
                  Credenciais e Inscrição Profissional
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#17212B]/80">
                  <li>• Psicólogo Inscrito no Conselho Regional de Psicologia: <strong>CRP 05/55133</strong></li>
                  <li>• Cadastro Ativo na Plataforma e-Psi (Autorizado para Telepsicoterapia)</li>
                  <li>• Especialização em Terapias Comportamentais Contextuais (ACT e FAP)</li>
                  <li>• Atendimento exclusivo para adultos via ambiente online sigiloso</li>
                </ul>
              </div>

              <div className="pt-4 text-center">
                <button
                  type="button"
                  onClick={() => navigateTo('agendar')}
                  style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                  className="text-[12px] tracking-[0.6px] font-semibold px-8 py-4 rounded-full shadow-md hover:opacity-90 transition"
                >
                  AGENDAR HORÁRIO NA AGENDA →
                </button>
              </div>
            </div>
          </section>
        )}

        {section === 'area-paciente' && (
          <section className="max-w-5xl mx-auto px-6 py-14 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#B8B0A7]/40">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-1">
                  Área do Paciente
                </p>
                <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-normal">
                  {hasPatientView ? `Olá, ${displayPatientName || 'Paciente'}` : 'Acesso do Paciente'}
                </h1>
                <p className="text-xs text-[#17212B]/65">Psicólogo Responsável: Ronald (CRP 05/55133)</p>
              </div>
              {hasPatientView && (
                <button
                  type="button"
                  onClick={handlePatientSignOut}
                  className="text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-[#B8B0A7]/50 bg-white hover:bg-[#17212B] hover:text-[#F3EEE7] transition"
                >
                  Sair da Conta
                </button>
              )}
            </div>

            {!hasPatientView ? (
              <div className="grid md:grid-cols-2 gap-7">
                <form
                  onSubmit={handlePatientPasswordAuth}
                  className="rounded-2xl p-8 bg-white/85 border border-[#B8B0A7]/30 shadow-sm space-y-4"
                >
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPatientAuthMode('login');
                        setPatientAuthStatus('');
                      }}
                      style={{
                        backgroundColor: patientAuthMode === 'login' ? PALETTE.vinho : 'rgba(243,238,231,0.6)',
                        color: patientAuthMode === 'login' ? PALETTE.creme : PALETTE.marinho,
                      }}
                      className="text-[11px] uppercase tracking-[0.6px] font-semibold px-4 py-2 rounded-full border border-[#B8B0A7]/30"
                    >
                      ENTRAR
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPatientAuthMode('signup');
                        setPatientAuthStatus('');
                      }}
                      style={{
                        backgroundColor: patientAuthMode === 'signup' ? PALETTE.vinho : 'rgba(243,238,231,0.6)',
                        color: patientAuthMode === 'signup' ? PALETTE.creme : PALETTE.marinho,
                      }}
                      className="text-[11px] uppercase tracking-[0.6px] font-semibold px-4 py-2 rounded-full border border-[#B8B0A7]/30"
                    >
                      CRIAR CONTA
                    </button>
                  </div>

                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl font-normal">
                    {patientAuthMode === 'login' ? 'Entrar com e-mail e senha' : 'Criar conta de paciente'}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#17212B]/80">
                    {patientAuthMode === 'login'
                      ? 'Acesse suas consultas, sala de vídeo, chat e cursos com sua senha.'
                      : 'Cadastre seu nome, e-mail e senha para acompanhar suas sessões com praticidade.'}
                  </p>

                  {patientAuthMode === 'signup' && (
                    <input
                      type="text"
                      required
                      placeholder="Seu nome completo"
                      value={patientAuthName}
                      onChange={(e) => setPatientAuthName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                    />
                  )}

                  <input
                    type="email"
                    required
                    placeholder="Seu e-mail"
                    value={patientAuthEmail}
                    onChange={(e) => setPatientAuthEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                  />

                  <input
                    type="password"
                    required
                    minLength={6}
                    placeholder="Sua senha (mínimo 6 caracteres)"
                    value={patientAuthPassword}
                    onChange={(e) => setPatientAuthPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                  />

                  {patientAuthStatus && (
                    <p className="text-xs font-medium text-[#5A2632]">{patientAuthStatus}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmittingPatientAuth}
                    style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                    className="text-[12px] tracking-[0.6px] font-semibold px-6 py-3.5 rounded-full shadow-sm disabled:opacity-60"
                  >
                    {isSubmittingPatientAuth
                      ? 'Processando...'
                      : patientAuthMode === 'login'
                      ? 'ENTRAR NA ÁREA DO PACIENTE →'
                      : 'CADASTRAR E ACESSAR →'}
                  </button>
                </form>

                <div className="rounded-2xl p-8 bg-white/85 border border-[#B8B0A7]/30 shadow-sm flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#5A2632] font-semibold">
                      Primeiro Acesso
                    </p>
                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl font-normal">
                      Ainda não tem sessão agendada?
                    </h2>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#17212B]/80">
                      Você pode começar respondendo ao questionário de autorreflexão ou agendar diretamente uma
                      consulta online com o Psicólogo Ronald.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => navigateTo('agendar')}
                      style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                      className="text-[12px] tracking-[0.6px] font-semibold px-5 py-3 rounded-full"
                    >
                      AGENDAR PRIMEIRA CONSULTA →
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('questionario')}
                      className="text-[12px] tracking-[0.6px] font-semibold px-5 py-3 rounded-full border border-[#17212B]/25 bg-white"
                    >
                      FAZER QUESTIONÁRIO
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid lg:grid-cols-12 gap-7">
                <div className="lg:col-span-7 space-y-7">
                  <div
                    style={{ backgroundColor: PALETTE.marinho, color: PALETTE.creme }}
                    className="rounded-2xl p-7 shadow-xl space-y-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span style={{ color: PALETTE.rose }} className="text-[11px] uppercase tracking-[0.18em] font-semibold">
                        Próxima Consulta Agendada
                      </span>
                      <span className="text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-[#F3EEE7]/15">
                        {latestAppointment?.status || 'Ativa'}
                      </span>
                    </div>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-normal">
                      {latestAppointment?.appointment_date
                        ? `${latestAppointment.appointment_date.split(' ')[0]} `
                        : 'Sessão '}
                      {latestAppointment?.appointment_time && (
                        <span style={{ color: PALETTE.rose }}>às {latestAppointment.appointment_time}</span>
                      )}
                    </p>
                    <div className="text-xs text-[#F3EEE7]/80 space-y-1">
                      <p><strong>Paciente:</strong> {displayPatientName || 'Paciente'}</p>
                      {activePatientEmail && (
                        <p>
                          <strong>E-mail:</strong> {activePatientEmail}
                        </p>
                      )}
                      <p>
                        <strong>Modalidade:</strong>{' '}
                        {latestAppointment?.modality || 'Psicoterapia Individual Online'}
                      </p>
                      <p><strong>Profissional:</strong> Ronald (CRP 05/55133)</p>
                    </div>

                    {activePatientCallUrl ? (
                      <EmbeddedVideoPlayer
                        roomUrl={activePatientCallUrl}
                        title="Sala Privada Daily.co • Psicoterapia Online com Ronald"
                        onClose={() => setActivePatientCallUrl('')}
                      />
                    ) : latestAppointment?.video_room_url ? (
                      <button
                        type="button"
                        onClick={() => setActivePatientCallUrl(latestAppointment.video_room_url)}
                        style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                        className="inline-block text-[12px] tracking-[0.6px] font-semibold px-5 py-3 rounded-full"
                      >
                        ENTRAR NA VIDEOCHAMADA DA SESSÃO →
                      </button>
                    ) : (
                      <p className="text-xs text-[#F3EEE7]/80">
                        Sala do Daily.co ainda não gerada para este agendamento. Caso precise de apoio imediato para
                        acessar, envie uma mensagem no chat ao lado.
                      </p>
                    )}

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => navigateTo('agendar')}
                        className="text-[11px] uppercase tracking-wider px-4 py-2 rounded-full border border-[#F3EEE7]/30 hover:bg-[#F3EEE7]/10 transition"
                      >
                        + Agendar Nova Sessão
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl p-7 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-4">
                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-normal">
                      Histórico de Sessões &amp; Recibos
                    </h2>
                    {sessionHistory.length === 0 ? (
                      <p className="text-xs text-[#17212B]/70">
                        Nenhuma sessão registrada neste navegador ainda.
                      </p>
                    ) : (
                      sessionHistory.map((item, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl p-4 bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 flex items-center justify-between gap-4"
                        >
                          <div>
                            <p className="text-sm font-semibold">{item.title}</p>
                            <p className="text-xs text-[#17212B]/65">{item.meta}</p>
                          </div>
                          <span className="text-xs font-medium text-[#5A2632]">↓ Recibo IR</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-7">
                  <div className="rounded-2xl p-7 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#5A2632] font-semibold">
                          Chat de Apoio &amp; Contingência
                        </p>
                        <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-normal">
                          Conversa com o Psicólogo
                        </h2>
                      </div>
                      <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F3EEE7] border border-[#B8B0A7]/40 text-[#17212B]/70">
                        Ao vivo
                      </span>
                    </div>

                    <p className="text-[11px] text-[#17212B]/70">
                      Canal para avisos de horário, conexão ou imprevistos técnicos (não é canal de urgência).
                    </p>

                    <div className="max-h-64 overflow-y-auto space-y-2.5 p-3 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/20">
                      {patientMessages.length === 0 ? (
                        <p className="text-xs text-[#17212B]/65 py-4 text-center">
                          Nenhuma mensagem ainda. Escreva abaixo para falar com o Psicólogo Ronald.
                        </p>
                      ) : (
                        patientMessages.map((msg) => {
                          const isClinician = msg.sender_role === 'psychologist';
                          return (
                            <div
                              key={msg.id}
                              className={`flex flex-col max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs space-y-1 ${
                                isClinician
                                  ? 'mr-auto bg-[#17212B] text-[#F3EEE7]'
                                  : 'ml-auto bg-[#5A2632] text-[#F3EEE7]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-3 text-[10px] opacity-80">
                                <span className="font-semibold">
                                  {isClinician ? 'Psicólogo Ronald' : msg.patient_name || 'Você'}
                                </span>
                                <span>{formatMessageTime(msg.created_at)}</span>
                              </div>
                              <p className="leading-relaxed">{msg.content}</p>
                            </div>
                          );
                        })
                      )}
                    </div>

                    <form onSubmit={handleSendPatientMessage} className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Digite uma mensagem..."
                        value={newPatientMessage}
                        onChange={(e) => setNewPatientMessage(e.target.value)}
                        className="flex-1 px-4 py-2.5 rounded-full border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-xs"
                      />
                      <button
                        type="submit"
                        disabled={isSendingMessage}
                        style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                        className="text-xs uppercase tracking-wider font-semibold px-4 py-2.5 rounded-full disabled:opacity-60"
                      >
                        {isSendingMessage ? '...' : 'Enviar'}
                      </button>
                    </form>
                    {messageStatus && <p className="text-[11px] font-medium text-[#5A2632]">{messageStatus}</p>}
                  </div>

                  <div className="rounded-2xl p-7 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-4">
                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-normal">
                      Meus Cursos &amp; Workbooks
                    </h2>
                    {COURSES.map((course, idx) => (
                      <div key={course.id} className="rounded-xl p-4 bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 space-y-2">
                        <p className="text-sm font-semibold">{course.title}</p>
                        <div className="h-1.5 rounded-full bg-[#B8B0A7]/35 overflow-hidden">
                          <div
                            style={{ width: idx === 0 ? '65%' : '15%', backgroundColor: PALETTE.vinho }}
                            className="h-full rounded-full"
                          />
                        </div>
                        <div className="flex items-center justify-between text-xs text-[#17212B]/65">
                          <span>{idx === 0 ? '65% concluído' : '15% concluído'}</span>
                          <button
                            type="button"
                            onClick={() => navigateTo('cursos')}
                            className="font-semibold text-[#5A2632]"
                          >
                            Acessar
                          </button>
                        </div>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => navigateTo('cursos')}
                      className="w-full text-xs uppercase tracking-wider font-semibold py-3 rounded-full border border-[#17212B]/25 hover:bg-[#17212B] hover:text-[#F3EEE7] transition"
                    >
                      Explorar Mais Cursos
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {section === 'agendar' && (
          <section className="max-w-4xl mx-auto px-6 py-14">
            <div className="text-center mb-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-2">
                Agendamento 100% Automatizado
              </p>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-5xl font-normal leading-none mb-1">
                Agendar Consulta de Psicoterapia
              </h1>
              <p className="text-xs text-[#17212B]/70">Atendimento com o Psicólogo Ronald • CRP 05/55133</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-[11px] uppercase tracking-wider mb-6">
              {[
                { step: 1, label: '1. Data & Horário' },
                { step: 2, label: '2. Triagem & Contrato' },
                { step: 3, label: '3. Pagamento' },
                { step: 4, label: '4. Confirmação' },
              ].map((s) => (
                <div
                  key={s.step}
                  className={`pb-2.5 border-b-2 ${
                    bookingStep === s.step
                      ? 'border-[#5A2632] font-semibold text-[#5A2632]'
                      : 'border-[#B8B0A7]/40 text-[#17212B]/55'
                  }`}
                >
                  {s.label}
                </div>
              ))}
            </div>

            <div className="rounded-2xl p-8 sm:p-12 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-6">
              {bookingStep === 1 && (
                <>
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm font-semibold">Selecione um dia disponível:</p>
                      {isLoadingSlots && (
                        <span className="text-xs text-[#17212B]/60">Atualizando agenda...</span>
                      )}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {bookingDaysList.map((dayObj) => {
                        const active = dayObj.label === selectedDay;
                        return (
                          <button
                            key={dayObj.label}
                            type="button"
                            onClick={() => {
                              setSelectedDay(dayObj.label);
                              const firstSlot = dayObj.slots[0];
                              if (firstSlot) {
                                setSelectedTime(firstSlot.time);
                                setSelectedSlotId(firstSlot.id);
                              }
                            }}
                            style={{
                              backgroundColor: active ? PALETTE.vinho : 'rgba(243, 238, 231, 0.5)',
                              color: active ? PALETTE.creme : PALETTE.marinho,
                            }}
                            className="p-3.5 rounded-xl border border-[#B8B0A7]/30 text-xs font-medium text-center transition"
                          >
                            {dayObj.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold mb-3">Horários disponíveis em {selectedDay}:</p>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                      {(activeDayObj?.slots || []).map((slot) => {
                        const active = slot.time === selectedTime;
                        return (
                          <button
                            key={`${slot.id || 'fallback'}-${slot.time}`}
                            type="button"
                            onClick={() => {
                              setSelectedTime(slot.time);
                              setSelectedSlotId(slot.id);
                            }}
                            style={{
                              backgroundColor: active ? PALETTE.vinho : 'rgba(243, 238, 231, 0.5)',
                              color: active ? PALETTE.creme : PALETTE.marinho,
                            }}
                            className="py-2.5 rounded-xl border border-[#B8B0A7]/30 text-xs font-medium transition"
                          >
                            {slot.time}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#B8B0A7]/35 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#17212B]/75">
                      Sessão Individual • 50 minutos • <strong>R$ 220,00</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setBookingStep(2)}
                      style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                      className="text-[12px] tracking-[0.6px] font-semibold px-6 py-3.5 rounded-full shadow-sm"
                    >
                      AVANÇAR PARA TRIAGEM →
                    </button>
                  </div>
                </>
              )}

              {bookingStep === 2 && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold">Dados iniciais e concordância contratual</p>
                    {displayPatientName && activePatientEmail && (
                      <span className="text-[11px] px-3 py-1 rounded-full bg-[#F3EEE7] text-[#5A2632] font-medium">
                        Dados preenchidos do seu perfil ativo
                      </span>
                    )}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Seu nome completo"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="px-4 py-3 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                    />
                    <input
                      type="email"
                      placeholder="Seu e-mail"
                      value={patientEmail}
                      onChange={(e) => setPatientEmail(e.target.value)}
                      className="px-4 py-3 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                    />
                  </div>
                  <label className="flex items-start gap-2.5 text-xs text-[#17212B]/80">
                    <input
                      type="checkbox"
                      checked={contractAccepted}
                      onChange={(e) => setContractAccepted(e.target.checked)}
                      className="mt-0.5"
                    />
                    <span>
                      Declaro ciência da modalidade online (Resolução CFP nº 11/2018), do sigilo profissional e da
                      política de reagendamento/faltas.
                    </span>
                  </label>
                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setBookingStep(1)}
                      className="text-xs uppercase tracking-wider px-5 py-3 rounded-full border border-[#B8B0A7]/50"
                    >
                      ← Voltar
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookingStep(3)}
                      style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                      className="text-[12px] tracking-[0.6px] font-semibold px-6 py-3 rounded-full"
                    >
                      AVANÇAR PARA PAGAMENTO →
                    </button>
                  </div>
                </div>
              )}

              {bookingStep === 3 && (
                <div className="space-y-4">
                  <p className="text-sm font-semibold">Escolha a forma de pagamento (R$ 220,00)</p>
                  <div className="flex gap-3">
                    {['PIX', 'Cartão de Crédito'].map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        style={{
                          backgroundColor: paymentMethod === method ? PALETTE.vinho : 'rgba(243,238,231,0.5)',
                          color: paymentMethod === method ? PALETTE.creme : PALETTE.marinho,
                        }}
                        className="px-5 py-2.5 rounded-full border border-[#B8B0A7]/30 text-xs font-semibold"
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                  <div className="space-y-1.5 pt-2 max-w-sm">
                    <label className="block text-xs font-semibold text-[#17212B]/85">
                      CPF para recibo / cobrança (somente na compra)
                    </label>
                    <input
                      type="text"
                      placeholder="000.000.000-00"
                      value={patientCpf}
                      onChange={(e) => setPatientCpf(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                    />
                  </div>
                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setBookingStep(2)}
                      className="text-xs uppercase tracking-wider px-5 py-3 rounded-full border border-[#B8B0A7]/50"
                    >
                      ← Voltar
                    </button>
                    <button
                      type="button"
                      disabled={isSubmittingBooking}
                      onClick={handleFinishBooking}
                      style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                      className="text-[12px] tracking-[0.6px] font-semibold px-6 py-3 rounded-full disabled:opacity-60"
                    >
                      {isSubmittingBooking ? 'Gerando sala e registrando...' : 'CONCLUIR AGENDAMENTO →'}
                    </button>
                  </div>
                </div>
              )}

              {bookingStep === 4 && bookingFinished && (
                <div className="space-y-3">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold">
                    Agendamento Registrado
                  </p>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl font-normal">
                    Sessão reservada para {selectedDay} às {selectedTime}
                  </h2>
                  <p className="text-sm text-[#17212B]/80">
                    Paciente: <strong>{patientName.trim() || 'Paciente'}</strong> • Forma de pagamento:{' '}
                    <strong>{paymentMethod}</strong>.
                  </p>
                  {bookingSaveMsg && <p className="text-xs font-medium text-[#5A2632]">{bookingSaveMsg}</p>}
                  <button
                    type="button"
                    onClick={() => navigateTo('area-paciente')}
                    style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                    className="text-[12px] tracking-[0.6px] font-semibold px-6 py-3 rounded-full"
                  >
                    IR PARA ÁREA DO PACIENTE E SALA DE VÍDEO
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {section === 'painel-clinico' && (
          <section className="max-w-4xl mx-auto px-6 py-14 space-y-6">
            <div
              style={{ backgroundColor: PALETTE.marinho, color: PALETTE.creme }}
              className="rounded-2xl p-8 shadow-xl flex flex-wrap items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <p style={{ color: PALETTE.rose }} className="text-[11px] uppercase tracking-[0.2em] font-semibold">
                  Acesso Reservado ao Profissional
                </p>
                <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-normal">
                  Painel Clínico • Psicólogo Ronald (CRP 05/55133)
                </h1>
              </div>
              {session && (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-[#F3EEE7]/30"
                >
                  Sair
                </button>
              )}
            </div>

            {!session ? (
              <form
                onSubmit={handleSignIn}
                className="rounded-2xl p-8 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-4 max-w-md"
              >
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-normal">
                  Entrar no Painel Clínico
                </h2>
                <p className="text-xs text-[#17212B]/75">
                  Use o e-mail e a senha cadastrados na autenticação do Supabase.
                </p>
                <input
                  type="email"
                  required
                  placeholder="Seu e-mail"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                />
                <input
                  type="password"
                  required
                  placeholder="Sua senha"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                />
                {authError && <p className="text-xs text-[#5A2632] font-medium">{authError}</p>}
                <button
                  type="submit"
                  style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                  className="text-[12px] tracking-[0.6px] font-semibold px-6 py-3 rounded-full"
                >
                  ACESSAR PAINEL
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                {activeClinicianCallUrl && (
                  <EmbeddedVideoPlayer
                    roomUrl={activeClinicianCallUrl}
                    title={activeClinicianCallLabel || 'Sala Clínica Daily.co em Andamento'}
                    onClose={() => {
                      setActiveClinicianCallUrl('');
                      setActiveClinicianCallLabel('');
                    }}
                  />
                )}

                <div className="rounded-2xl p-6 sm:p-8 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-4">
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#5A2632] font-semibold">
                      Gestão de Agenda
                    </p>
                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-normal">
                      Liberar Horários para Agendamento &amp; Videochamada
                    </h2>
                  </div>

                  <form onSubmit={handleAddAvailableSlot} className="grid sm:grid-cols-3 gap-3 items-end">
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-[#17212B]/80">Data</label>
                      <input
                        type="date"
                        required
                        value={newSlotDateIso}
                        onChange={(e) => setNewSlotDateIso(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-[#17212B]/80">Horário</label>
                      <input
                        type="time"
                        required
                        value={newSlotTime}
                        onChange={(e) => setNewSlotTime(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSavingSlot}
                      style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                      className="text-xs uppercase tracking-wider font-semibold px-5 py-3 rounded-full disabled:opacity-60"
                    >
                      {isSavingSlot ? 'Liberando...' : '+ Liberar Horário'}
                    </button>
                  </form>

                  {slotAdminStatus && (
                    <p className="text-xs font-medium text-[#5A2632]">{slotAdminStatus}</p>
                  )}

                  {availableSlots.length === 0 ? (
                    <p className="text-xs text-[#17212B]/70">
                      Nenhum horário cadastrado ainda no Supabase (enquanto estiver vazio, o site exibe horários padrão de demonstração).
                    </p>
                  ) : (
                    <div className="grid sm:grid-cols-2 gap-2.5 pt-2">
                      {availableSlots.map((slot) => (
                        <div
                          key={slot.id}
                          className="rounded-xl p-3.5 bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 flex items-center justify-between gap-2 text-xs"
                        >
                          <div>
                            <p className="font-semibold">
                              {slot.slot_date} • {slot.slot_time}
                            </p>
                            <p className={slot.is_booked ? 'text-[#5A2632] font-medium' : 'text-[#17212B]/70'}>
                              {slot.is_booked ? 'Reservado / Bloqueado' : 'Disponível no site'}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleToggleSlotBooked(slot)}
                              className="px-2.5 py-1 rounded-full border border-[#B8B0A7]/50 bg-white hover:bg-[#17212B] hover:text-[#F3EEE7] transition"
                            >
                              {slot.is_booked ? 'Liberar' : 'Bloquear'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteSlot(slot.id)}
                              className="px-2.5 py-1 rounded-full border border-[#5A2632]/40 text-[#5A2632] hover:bg-[#5A2632] hover:text-[#F3EEE7] transition"
                            >
                              Excluir
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl p-6 sm:p-8 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-normal">
                        Pacientes Cadastrados
                      </h2>
                      <p className="text-xs text-[#17212B]/65">
                        Selecione um paciente pelo nome para filtrar registros, conversar no chat e salvar anotações.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedPatientFilter('ALL')}
                      className={`text-xs px-3.5 py-1.5 rounded-full border ${
                        selectedPatientFilter === 'ALL'
                          ? 'bg-[#5A2632] text-[#F3EEE7] border-[#5A2632]'
                          : 'bg-[#F3EEE7]/50 text-[#17212B] border-[#B8B0A7]/30'
                      }`}
                    >
                      Todos ({groupedPatients.length})
                    </button>
                  </div>

                  {groupedPatients.length === 0 ? (
                    <p className="text-xs text-[#17212B]/70">Nenhum paciente registrado ainda.</p>
                  ) : (
                    <div className="grid sm:grid-cols-2 gap-3">
                      {groupedPatients.map((p) => {
                        const active = selectedPatientFilter === p.key;
                        return (
                          <button
                            key={p.key}
                            type="button"
                            onClick={() => {
                              const nextFilter = active ? 'ALL' : p.key;
                              setSelectedPatientFilter(nextFilter);
                              if (!active && p.key.includes('@')) {
                                setClinicianReplyTargetKey(p.key);
                                setPatientRef(p.key);
                              }
                            }}
                            style={{
                              backgroundColor: active ? PALETTE.vinho : 'rgba(243,238,231,0.5)',
                              color: active ? PALETTE.creme : PALETTE.marinho,
                            }}
                            className="text-left p-4 rounded-xl border border-[#B8B0A7]/30 transition space-y-1"
                          >
                            <p className="text-sm font-semibold">{p.name}</p>
                            <p className="text-[11px] opacity-75">{p.label}</p>
                            <p className="text-[11px] opacity-80">
                              {p.appointments.length} agendamento(s) • {p.notes.length} anotação(ões) •{' '}
                              {p.messages.length} msg(s)
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl p-8 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-normal">
                        Chat de Contingência &amp; Contato
                      </h2>
                      <p className="text-xs text-[#17212B]/65">
                        {activeTargetPatientObj
                          ? `Conversa com ${activeTargetPatientObj.name} (${activeTargetPatientObj.label})`
                          : 'Escolha um paciente na lista para conversar.'}
                      </p>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F3EEE7] border border-[#B8B0A7]/40 text-[#17212B]/70">
                      Ao vivo
                    </span>
                  </div>

                  <div className="space-y-2.5 max-h-72 overflow-y-auto p-3.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/20">
                    {filteredMessages.length === 0 ? (
                      <p className="text-xs text-[#17212B]/65 py-4 text-center">
                        Nenhuma mensagem para este filtro.
                      </p>
                    ) : (
                      filteredMessages.map((msg) => {
                        const isClinician = msg.sender_role === 'psychologist';
                        return (
                          <div
                            key={msg.id}
                            className={`flex flex-col max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs space-y-1 ${
                              isClinician
                                ? 'ml-auto bg-[#5A2632] text-[#F3EEE7]'
                                : 'mr-auto bg-[#17212B] text-[#F3EEE7]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3 text-[10px] opacity-85">
                              <span className="font-semibold">
                                {isClinician
                                  ? `Você → ${msg.patient_name || msg.patient_email}`
                                  : `${msg.patient_name || 'Paciente'}`}
                              </span>
                              <span>{formatMessageTime(msg.created_at)}</span>
                            </div>
                            <p className="leading-relaxed">{msg.content}</p>
                          </div>
                        );
                      })
                    )}
                  </div>

                  <form onSubmit={handleSendClinicianReply} className="space-y-3 pt-1">
                    {selectablePatientsForClinician.length > 0 && (
                      <div className="space-y-1">
                        <label className="block text-xs font-medium text-[#17212B]/80">
                          Paciente para responder:
                        </label>
                        <select
                          value={
                            selectedPatientFilter !== 'ALL' &&
                            selectedPatientFilter !== 'registro-geral' &&
                            selectedPatientFilter !== 'sem-email'
                              ? selectedPatientFilter
                              : clinicianReplyTargetKey
                          }
                          onChange={(e) => {
                            const nextKey = e.target.value;
                            setClinicianReplyTargetKey(nextKey);
                            setSelectedPatientFilter(nextKey);
                            setPatientRef(nextKey);
                          }}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-xs font-medium"
                        >
                          {selectablePatientsForClinician.map((p) => (
                            <option key={p.key} value={p.key}>
                              {p.name} — {p.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className="flex items-center gap-2.5">
                      <input
                        type="text"
                        required
                        placeholder={
                          activeTargetPatientObj
                            ? `Responder para ${activeTargetPatientObj.name}...`
                            : 'Escreva sua resposta...'
                        }
                        value={clinicianReplyText}
                        onChange={(e) => setClinicianReplyText(e.target.value)}
                        className="flex-1 px-4 py-2.5 rounded-full border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-xs"
                      />
                      <button
                        type="submit"
                        disabled={isSendingClinicianReply || selectablePatientsForClinician.length === 0}
                        style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                        className="text-xs uppercase tracking-wider font-semibold px-5 py-2.5 rounded-full disabled:opacity-60"
                      >
                        {isSendingClinicianReply ? 'Enviando...' : 'Responder'}
                      </button>
                    </div>
                  </form>
                </div>

                <form
                  onSubmit={handleSaveNote}
                  className="rounded-2xl p-8 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-4"
                >
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-normal">
                    Nova Anotação Clínica
                  </h2>

                  {selectablePatientsForClinician.length > 0 ? (
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-[#17212B]/80">
                        Vincular ao paciente:
                      </label>
                      <select
                        value={
                          selectedPatientFilter !== 'ALL' &&
                          selectedPatientFilter !== 'registro-geral' &&
                          selectedPatientFilter !== 'sem-email'
                            ? selectedPatientFilter
                            : normalizeEmail(patientRef) || 'Registro Geral'
                        }
                        onChange={(e) => setPatientRef(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                      >
                        <option value="Registro Geral">Registro Geral</option>
                        {selectablePatientsForClinician.map((p) => (
                          <option key={p.key} value={p.key}>
                            {p.name} ({p.label})
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <input
                      type="text"
                      placeholder="Referência do registro (opcional)"
                      value={patientRef}
                      onChange={(e) => setPatientRef(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                    />
                  )}

                  <textarea
                    rows={4}
                    placeholder="Escreva a observação ou evolução clínica..."
                    value={clinicalNote}
                    onChange={(e) => setClinicalNote(e.target.value)}
                    className="w-full p-4 rounded-xl border border-[#B8B0A7]/40 bg-[#F3EEE7]/50 text-sm"
                  />
                  <button
                    type="submit"
                    disabled={isSavingNote}
                    style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                    className="text-[12px] tracking-[0.6px] font-semibold px-6 py-3 rounded-full disabled:opacity-60"
                  >
                    {isSavingNote ? 'Salvando...' : 'SALVAR NO SUPABASE'}
                  </button>
                  {noteStatus && <p className="text-sm font-medium text-[#5A2632]">{noteStatus}</p>}
                </form>

                <div className="rounded-2xl p-8 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-3">
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-normal">
                    Registros Salvos ({filteredNotes.length})
                  </h2>
                  {filteredNotes.length === 0 ? (
                    <p className="text-xs text-[#17212B]/70">Nenhuma anotação registrada para o filtro atual.</p>
                  ) : (
                    filteredNotes.map((n) => {
                      const matchedPatient = groupedPatients.find((p) => p.key === normalizeEmail(n.patient_reference));
                      return (
                        <div key={n.id} className="rounded-xl p-4 bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 space-y-1">
                          <p className="text-xs font-semibold text-[#5A2632]">
                            {matchedPatient ? `${matchedPatient.name} • ${matchedPatient.label}` : n.patient_reference || 'Registro Geral'}
                          </p>
                          <p className="text-sm text-[#17212B]/85">{n.content}</p>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="rounded-2xl p-8 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-3">
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-normal">
                    Pré-Agendamentos Recebidos ({filteredAppointments.length})
                  </h2>
                  {filteredAppointments.length === 0 ? (
                    <p className="text-xs text-[#17212B]/70">Nenhum pré-agendamento para o filtro atual.</p>
                  ) : (
                    filteredAppointments.map((a) => (
                      <div
                        key={a.id}
                        className="rounded-xl p-4 bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 text-xs flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <p className="font-semibold text-sm">
                            {a.appointment_date} às {a.appointment_time} — {a.patient_name}
                          </p>
                          <p className="text-[#17212B]/75">
                            E-mail: {a.patient_email}
                            {a.patient_cpf ? ` • CPF: ${a.patient_cpf}` : ''} • Pagamento: {a.payment_method} • Status:{' '}
                            {a.status}
                          </p>
                        </div>
                        {a.video_room_url ? (
                          <button
                            type="button"
                            onClick={() => {
                              setActiveClinicianCallUrl(a.video_room_url);
                              setActiveClinicianCallLabel(
                                `Sessão Daily.co com ${a.patient_name} (${a.appointment_date} às ${a.appointment_time})`
                              );
                            }}
                            style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                            className="text-[11px] uppercase tracking-wider font-semibold px-4 py-2 rounded-full"
                          >
                            Entrar na Sala
                          </button>
                        ) : (
                          <span className="text-[11px] text-[#5A2632] font-medium">Sala pendente</span>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </section>
        )}

        {section === 'privacidade' && (
          <section className="max-w-4xl mx-auto px-6 py-14">
            <div className="rounded-2xl p-10 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-4">
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-normal">
                Política de Privacidade (LGPD)
              </h1>
              <p className="text-sm leading-relaxed text-[#17212B]/85">
                Os dados e respostas informados nesta plataforma seguem os princípios da Lei Geral de Proteção de Dados
                (Lei nº 13.709/2018) e o sigilo profissional previsto para a atuação psicológica.
              </p>
            </div>
          </section>
        )}

        {section === 'termos' && (
          <section className="max-w-4xl mx-auto px-6 py-14">
            <div className="rounded-2xl p-10 bg-white/80 border border-[#B8B0A7]/30 shadow-sm space-y-4">
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-normal">
                Termos do Contrato Terapêutico
              </h1>
              <p className="text-sm leading-relaxed text-[#17212B]/85">
                O acompanhamento psicológico online ocorre em conformidade com a Resolução CFP nº 11/2018 e o Código de
                Ética Profissional do Psicólogo, com combinados de horário, sigilo e modalidade remota acordados entre
                profissional e cliente.
              </p>
            </div>
          </section>
        )}
      </main>

      <footer style={{ backgroundColor: PALETTE.marinho, color: PALETTE.creme }} className="pt-14 pb-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8 pb-10 border-b border-[#F3EEE7]/15">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl font-bold leading-none">
                oiro
              </span>
              <span className="h-4 w-px bg-[#F3EEE7]/30" />
              <span style={{ color: PALETTE.rose }} className="text-[10px] uppercase tracking-[0.22em] font-semibold">
                PSICOLOGIA
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#F3EEE7]/75">
              Um espaço para conversar sobre aquilo que normalmente fica difícil de colocar em palavras.
            </p>
          </div>

          <div>
            <p style={{ color: PALETTE.rose }} className="text-[11px] uppercase tracking-[0.18em] font-semibold mb-3">
              Navegação Rápida
            </p>
            <ul className="space-y-2 text-xs text-[#F3EEE7]/80">
              <li><button type="button" onClick={() => navigateTo('inicio')} className="hover:underline">Início</button></li>
              <li><button type="button" onClick={() => navigateTo('terapia-online')} className="hover:underline">Terapia Online</button></li>
              <li><button type="button" onClick={() => navigateTo('agendar')} className="hover:underline">Agendamento Automático</button></li>
              <li><button type="button" onClick={() => navigateTo('questionario')} className="hover:underline">Questionário Gratuito</button></li>
              <li><button type="button" onClick={() => navigateTo('cursos')} className="hover:underline">Cursos &amp; Workbooks</button></li>
            </ul>
          </div>

          <div>
            <p style={{ color: PALETTE.rose }} className="text-[11px] uppercase tracking-[0.18em] font-semibold mb-3">
              Atendimento Regulado
            </p>
            <ul className="space-y-2 text-xs text-[#F3EEE7]/80">
              <li>Psicoterapia Individual para Adultos</li>
              <li>Atendimento 100% Online (Brasil e Exterior)</li>
              <li>Resolução CFP nº 11/2018 (Telepsicoterapia)</li>
              <li>Conformidade de Dados LGPD (Lei 13.709/18)</li>
            </ul>
          </div>

          <div>
            <p style={{ color: PALETTE.rose }} className="text-[11px] uppercase tracking-[0.18em] font-semibold mb-3">
              Identificação Profissional
            </p>
            <p className="text-xs font-semibold">Psicólogo Ronald</p>
            <p className="text-xs text-[#F3EEE7]/75 mb-2">CRP 05/55133</p>
            <p className="text-xs leading-relaxed text-[#F3EEE7]/75">
              Serviços prestados estritamente em conformidade com o Código de Ética Profissional do Psicólogo (CFP).
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 pt-6 space-y-4 text-xs text-[#F3EEE7]/75">
          <div className="rounded-2xl px-4 py-3 bg-[#5A2632]/35 border border-[#C49A9A]/25 text-[#F3EEE7]/85">
            <strong>Atenção:</strong> Este site e o questionário não realizam atendimento de urgência ou emergência. Em
            caso de crise aguda ou risco de vida, ligue imediatamente para o <strong>CVV (188)</strong> ou procure o
            pronto-socorro mais próximo.
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p>© 2026 Oiro Psicologia • Psicólogo Ronald (CRP 05/55133). Todos os direitos reservados.</p>
            <div className="flex gap-5">
              <button type="button" onClick={() => navigateTo('privacidade')} className="hover:underline">
                Política de Privacidade
              </button>
              <button type="button" onClick={() => navigateTo('termos')} className="hover:underline">
                Termos do Contrato Terapêutico
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
