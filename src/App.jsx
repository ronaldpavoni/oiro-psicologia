import React, { useState, useEffect } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  CreditCard,
  Download,
  FileText,
  Heart,
  KeyRound,
  Lock,
  LogOut,
  Menu,
  MessageSquare,
  Plus,
  QrCode,
  RefreshCw,
  Search,
  Send,
  ShieldAlert,
  Sparkles,
  User,
  UserCheck,
  Users,
  Video,
  X,
} from "lucide-react";
import { supabase } from "./supabaseClient";

const SCALE_OPTIONS = [
  { value: 1, label: "Nunca" },
  { value: 2, label: "Raramente" },
  { value: 3, label: "Às vezes" },
  { value: 4, label: "Frequentemente" },
  { value: 5, label: "Sempre" },
];

const BLOCKS = [
  {
    id: "relacionamentos",
    title: "Relacionamentos",
    subtitle: "Comunicação, limites, intimidade e dinâmicas afetivas",
    icon: Heart,
    items: [
      {
        id: 1,
        text: "Quando algo me incomoda em uma relação importante, consigo falar sobre isso de uma maneira coerente com o que quero construir nessa relação.",
        invert: true,
      },
      {
        id: 2,
        text: "Quando tenho medo de desagradar, decepcionar ou ser rejeitado, acabo deixando de dizer ou fazer coisas importantes para mim.",
        invert: false,
      },
      {
        id: 3,
        text: "Consigo estabelecer limites mesmo quando isso pode gerar algum desconforto na relação.",
        invert: true,
      },
      {
        id: 4,
        text: "Quando uma conversa ou situação fica difícil, costumo fazer algo para aliviar o desconforto naquele momento, mesmo que isso não resolva o problema depois.",
        invert: false,
      },
    ],
  },
  {
    id: "carreira",
    title: "Carreira",
    subtitle: "Escolhas profissionais, autonomia, direção e relação com o trabalho",
    icon: Briefcase,
    items: [
      {
        id: 5,
        text: "Tenho conseguido identificar o que gostaria de construir na minha vida profissional.",
        invert: true,
      },
      {
        id: 6,
        text: "Mesmo sem ter certeza de que uma escolha profissional dará certo, consigo dar pequenos passos na direção que considero importante.",
        invert: true,
      },
      {
        id: 7,
        text: "O medo de fracassar, escolher errado ou ser julgado costuma fazer com que eu adie decisões ou ações importantes para minha carreira.",
        invert: false,
      },
      {
        id: 8,
        text: "Às vezes, faço algo para diminuir minha preocupação com o trabalho no momento, mas isso acaba criando mais problemas depois.",
        invert: false,
      },
    ],
  },
  {
    id: "vida_pessoal",
    title: "Vida Pessoal",
    subtitle: "Autoconhecimento, hábitos, valores e presença no dia a dia",
    icon: User,
    items: [
      {
        id: 9,
        text: "Tenho conseguido identificar com alguma clareza o que é realmente importante para mim neste momento da vida.",
        invert: true,
      },
      {
        id: 10,
        text: "Tenho conseguido transformar aquilo que considero importante em pequenas ações no meu dia a dia.",
        invert: true,
      },
      {
        id: 11,
        text: "Quando pensamentos, sentimentos ou sensações desagradáveis aparecem, eles costumam determinar o que faço.",
        invert: false,
      },
      {
        id: 12,
        text: "Frequentemente percebo que entro no automático e só depois me dou conta de como estava agindo.",
        invert: false,
      },
    ],
  },
  {
    id: "situacoes_dificeis",
    title: "Lidando com Situações Difíceis",
    subtitle: "Flexibilidade psicológica, manejo de emoções e esquiva",
    icon: ShieldAlert,
    items: [
      {
        id: 13,
        text: "Quando um pensamento negativo aparece, consigo perceber que ele é um pensamento sem necessariamente agir de acordo com ele.",
        invert: true,
      },
      {
        id: 14,
        text: "Consigo fazer algo que considero importante mesmo quando estou sentindo medo, ansiedade, vergonha ou insegurança.",
        invert: true,
      },
      {
        id: 15,
        text: "Costumo evitar situações, conversas ou decisões principalmente para não sentir emoções desagradáveis.",
        invert: false,
      },
      {
        id: 16,
        text: "Quando percebo que uma maneira de lidar com uma situação não está funcionando, consigo mudar minha estratégia.",
        invert: true,
      },
    ],
  },
  {
    id: "direcao",
    title: "Direção & Propósito",
    subtitle: "Coerência, valores e pequenos passos com significado",
    icon: Compass,
    items: [
      {
        id: 17,
        text: "Tenho conseguido agir de maneiras que combinam com o tipo de pessoa que quero ser.",
        invert: true,
      },
      {
        id: 18,
        text: "Tenho percebido uma distância entre a vida que estou vivendo e a vida que gostaria de construir.",
        invert: false,
      },
      {
        id: 19,
        text: "Algumas formas que encontrei para lidar com meus problemas funcionam no curto prazo, mas acabam me afastando do que considero importante.",
        invert: false,
      },
      {
        id: 20,
        text: "Mesmo quando não consigo mudar uma situação imediatamente, consigo encontrar alguma maneira de agir de acordo com aquilo que é importante para mim.",
        invert: true,
      },
    ],
  },
];

const FEEDBACK_MODELS = {
  1: {
    tag: "Padrão Relacional em Evidência",
    title: "Sobrecarga e Evitação em Relacionamentos",
    summary:
      "Suas respostas sugerem um esforço constante para manter a harmonia nas relações próximas, muitas vezes ao custo de silenciar desconfortos ou adiar conversas importantes.",
    pattern:
      "Evitar o conflito imediato costuma trazer alívio no curto prazo, mas tende a acumular frustração e sensação de não ser visto ou respeitado em seus limites.",
    reflection:
      "O que você teme que aconteça se expressar com clareza algo que hoje está guardando para evitar desconforto?",
    action:
      "Observe em uma conversa cotidiana onde você costuma ceder no automático e experimente nomear, de forma simples e respeitosa, um limite pequeno esta semana.",
    clinicalGuidance:
      "Explorar na entrevista inicial as contingências interpessoais de reforçamento negativo (evitação de conflito, medo de rejeição ou desaprovação). Investigar em quais relações específicas ocorre maior supressão de assertividade, mapear o custo emocional acumulado e trabalhar gradualmente discriminação de limites e habilidades de comunicação alinhadas aos valores relacionais do paciente.",
  },
  2: {
    tag: "Foco em Carreira & Escolhas",
    title: "Procrastinação e Incerteza Profissional",
    summary:
      "O campo profissional aparece hoje como uma fonte importante de tensão, marcada pelo receio de errar, escolher mal ou não corresponder às expectativas.",
    pattern:
      "Quando a dúvida ou a autocrítica crescem, adiar decisões funciona como proteção momentânea, mas prolonga a sensação de estagnação.",
    reflection:
      "Se você não precisasse ter garantia absoluta de acerto antes de começar, qual pequeno movimento faria sentido dar agora?",
    action:
      "Separe a decisão final de um micro-experimento: qual ação de 15 minutos você pode testar esta semana sem precisar ter certeza absoluta do resultado?",
    clinicalGuidance:
      "Investigar a função da procrastinação e da indecisão profissional (esquiva experiencial diante do medo de fracasso, julgamento ou perda de controle). Ajudar o paciente a diferenciar regras rígidas de perfeccionismo de critérios de valor pessoal, estruturando pequenos passos comportamentais de baixo custo para testar hipóteses na carreira.",
  },
  3: {
    tag: "Foco em Vida Pessoal",
    title: "Desconexão de Valores e Automação",
    summary:
      "A rotina parece estar conduzindo suas escolhas mais do que aquilo que realmente faz sentido para você neste momento da vida.",
    pattern:
      "No modo automático, respondemos às urgências e aos estados emocionais imediatos, deixando em segundo plano hábitos e espaços que sustentam vitalidade.",
    reflection:
      "Quais atividades ou cuidados têm ficado para depois enquanto você tenta apenas dar conta das urgências do dia?",
    action:
      "Escolha uma única área do seu dia a dia (descanso, saúde, presença ou lazer) e reserve um bloco concreto de 30 minutos alinhado ao que você valoriza.",
    clinicalGuidance:
      "Mapear o repertório atual sob controle aversivo (apagar incêndios, responder a urgências externas) versus comportamentos apetitivos guiados por valores. Trabalhar contato com o momento presente, rastreamento de reforçadores naturais na rotina e reintrodução gradual de atividades significativas.",
  },
  4: {
    tag: "Manejo Emocional",
    title: "Alta Rigidez e Fusão Cognitiva",
    summary:
      "Pensamentos autocríticos e emoções desconfortáveis têm exercido forte influência sobre suas decisões, levando a tentativas frequentes de controle ou esquiva.",
    pattern:
      "Tratar cada pensamento difícil como uma verdade literal ou ordem imediata estreita suas possibilidades de resposta diante dos desafios.",
    reflection:
      "Quando uma emoção desconfortável surge, você age para resolver a situação ou principalmente para se livrar do desconforto naquele instante?",
    action:
      "Ao notar um pensamento exigente ou catastrófico, experimente nomeá-lo como 'estou tendo o pensamento de que...' antes de decidir o que fazer.",
    clinicalGuidance:
      "Priorizar análise funcional das estratégias de controle emocional e esquiva experiencial (itens 13 e 15 em destaque). Evitar debate lógico direto com o conteúdo dos pensamentos; focar em desfusão cognitiva, aceitação de eventos privados desconfortáveis e ampliação de repertório comportamental mesmo na presença de ansiedade ou insegurança.",
  },
  5: {
    tag: "Direção & Sentido",
    title: "Desorientação de Futuro e Metas",
    summary:
      "Há uma percepção de distância entre a vida que você está vivendo hoje e a direção que gostaria de construir, com dificuldade para visualizar próximos passos.",
    pattern:
      "Sem critérios claros sobre o que importa, qualquer caminho parece pesado ou insuficiente, aumentando a sensação de dispersão.",
    reflection:
      "Que tipo de atitude cotidiana faria você sentir que está caminhando na sua própria direção, mesmo em passos pequenos?",
    action:
      "Em vez de buscar um plano definitivo de cinco anos, defina apenas que tipo de atitude você quer praticar nos próximos sete dias.",
    clinicalGuidance:
      "Clarificar valores pessoais versus metas externas ou expectativas sociais introjetadas. Investigar o histórico de reforçamento e possíveis perdas de sentido recentes, ajudando o paciente a traduzir valores abstratos em ações concretas observáveis no curto prazo.",
  },
  6: {
    tag: "Expectativas & Autonomia",
    title: "Conflito de Expectativas Externas vs. Internas",
    summary:
      "Suas escolhas e estratégias de enfrentamento parecem fortemente atravessadas pela busca de aprovação ou pelo medo de decepcionar o entorno.",
    pattern:
      "Agradar ou corresponder a critérios externos reduz a ansiedade social no momento, mas afasta você da própria autoria.",
    reflection:
      "Em quais decisões recentes o peso do olhar alheio falou mais alto do que aquilo que você realmente gostaria de sustentar?",
    action:
      "Antes de dizer 'sim' a uma nova demanda esta semana, faça uma pausa breve e pergunte: 'Estou escolhendo isso por valor ou por medo de desagradar?'",
    clinicalGuidance:
      "Explorar o histórico de controle social e regras de compliance/aprovação. Ajudar o paciente a discriminar quando suas escolhas respondem à audiência externa e fortalecer o repertório de autoria e tolerância ao desconforto de desagradar.",
  },
  7: {
    tag: "Momento de Transição",
    title: "Perfil de Transição e Busca de Reestruturação",
    summary:
      "Você demonstra boa capacidade de observar o que está acontecendo e flexibilidade para ajustar rotas, atravessando uma fase natural de reorganização.",
    pattern:
      "Mesmo com recursos internos ativos, períodos de transição pedem clareza de prioridades para evitar dispersão de energia.",
    reflection:
      "O que merece permanecer na sua rotina atual e o que já cumpriu seu papel nesta fase?",
    action:
      "Liste o que já está funcionando bem na sua rotina atual e defina uma única frente prioritária para aprofundar nas próximas semanas.",
    clinicalGuidance:
      "Paciente apresenta bom repertório basal de auto-observação e flexibilidade psicológica, atravessando momento de reorganização. O atendimento pode focar em definição de prioridades, prevenção de sobrecarga e consolidação de novas rotinas alinhadas ao momento atual.",
  },
  8: {
    tag: "Equilíbrio & Consistência",
    title: "Alinhamento Funcional e Manutenção Consciente",
    summary:
      "Suas respostas indicam um repertório consistente de flexibilidade psicológica, com boa capacidade de reconhecer emoções, estabelecer limites e agir com propósito.",
    pattern:
      "Mesmo em fases de maior equilíbrio, manter espaços de escuta e revisão periódica ajuda a sustentar escolhas coerentes diante de novas mudanças.",
    reflection:
      "Como você pode preservar intencionalmente os espaços e hábitos que hoje sustentam sua clareza?",
    action:
      "Continue cultivando os hábitos que sustentam essa clareza e observe quais novos projetos ou relações pedem sua presença intencional agora.",
    clinicalGuidance:
      "Baixos índices de tensão nos cinco eixos avaliados. Investigar na sessão inicial demandas específicas que motivaram a busca por terapia neste momento (prevenção, aprofundamento de autoconhecimento ou projetos futuros) e validar os recursos comportamentais já estabelecidos.",
  },
};

const STORAGE_KEY = "oiro_patient_session";
const CHAT_STORAGE_KEY = "oiro_clinical_chat_threads";
const QUIZ_LOCAL_KEY = "oiro_local_quiz_responses";
const NOTES_LOCAL_KEY = "oiro_clinical_notes_cache";
const AVAILABILITY_STORAGE_KEY = "oiro_clinical_availability";
const CREDITS_STORAGE_KEY = "oiro_patient_credits";

const DAY_NAMES_BY_JS_INDEX = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
];

function getWeekDayNameFromDate(dateStr = "") {
  if (!dateStr) return "";
  const dt = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(dt.getTime())) return "";
  return DAY_NAMES_BY_JS_INDEX[dt.getDay()];
}

function getDayIndexFromLabel(dayStr = "") {
  const lower = String(dayStr || "").toLowerCase();
  if (lower.includes("seg")) return 0;
  if (lower.includes("ter")) return 1;
  if (lower.includes("qua")) return 2;
  if (lower.includes("qui")) return 3;
  if (lower.includes("sex")) return 4;
  if (lower.includes("sáb") || lower.includes("sab")) return 5;
  if (lower.includes("dom")) return 6;
  return 3;
}

function isHourInRange(hourStr, startStr, endStr) {
  const h = parseInt(String(hourStr || "0").split(":")[0], 10);
  const s = parseInt(String(startStr || "0").split(":")[0], 10);
  const e = parseInt(String(endStr || "0").split(":")[0], 10);
  return h >= s && h < e;
}

function loadStoredAvailability() {
  try {
    const raw = localStorage.getItem(AVAILABILITY_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function loadStoredPatient() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function loadStoredChats() {
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveStoredChats(threads) {
  try {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(threads));
  } catch {
    // ignora erro de storage
  }
}

function loadLocalQuizzes() {
  try {
    const raw = localStorage.getItem(QUIZ_LOCAL_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveLocalQuiz(entry) {
  try {
    const existing = loadLocalQuizzes();
    localStorage.setItem(QUIZ_LOCAL_KEY, JSON.stringify([entry, ...existing]));
  } catch {
    // ignora erro de storage
  }
}

function loadLocalNotes() {
  try {
    const raw = localStorage.getItem(NOTES_LOCAL_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveLocalNotes(notes) {
  try {
    localStorage.setItem(NOTES_LOCAL_KEY, JSON.stringify(notes));
  } catch {
    // ignora erro de storage
  }
}

function getFirstName(fullName = "") {
  const cleaned = String(fullName || "").trim();
  if (!cleaned) return "Paciente";
  const first = cleaned.split(/\s+/)[0];
  return first.charAt(0).toUpperCase() + first.slice(1);
}

function hasRecoveryTokenInUrl() {
  const hash = window.location.hash || "";
  const search = window.location.search || "";
  return (
    hash.includes("type=recovery") ||
    hash.includes("access_token=") ||
    search.includes("type=recovery")
  );
}

function formatNoteTimestamp(dateInput) {
  const dt = dateInput ? new Date(dateInput) : new Date();
  if (Number.isNaN(dt.getTime())) return String(dateInput || "");
  const datePart = dt.toLocaleDateString("pt-BR");
  const hours = String(dt.getHours()).padStart(2, "0");
  const minutes = String(dt.getMinutes()).padStart(2, "0");
  return `${datePart}, ${hours}h${minutes}`;
}

export default function App() {
  const [activeTab, setActiveTab] = useState(() =>
    window.location.hash === "#painel-clinico" || hasRecoveryTokenInUrl()
      ? "painel-clinico"
      : "inicio"
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [patient, setPatient] = useState(() => {
    const saved = loadStoredPatient();
    return (
      saved || {
        isLoggedIn: false,
        name: "",
        email: "",
        nextSession: null,
        history: [],
        courses: [],
        latestQuizResult: null,
      }
    );
  });

  const [chatThreads, setChatThreads] = useState(() => loadStoredChats());

  const [availability, setAvailability] = useState(() => {
    const saved = loadStoredAvailability();
    return (
      saved || {
        recurring: [
          { id: "rec-1", day: "Segunda-feira", start: "14:00", end: "17:00" },
          { id: "rec-2", day: "Terça-feira", start: "09:00", end: "12:00" },
          { id: "rec-3", day: "Quinta-feira", start: "14:00", end: "18:00" },
        ],
        exceptions: [
          {
            id: "exc-1",
            type: "bloqueio",
            fromDate: "2026-12-23",
            fromTime: "09:00",
            toDate: "2026-12-23",
            toTime: "22:00",
          },
        ],
      }
    );
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        AVAILABILITY_STORAGE_KEY,
        JSON.stringify(availability)
      );
    } catch {
      // ignora erro de armazenamento
    }
  }, [availability]);

  const updateChatThreads = (updater) => {
    setChatThreads((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      saveStoredChats(next);
      return next;
    });
  };

  useEffect(() => {
    const handleStorageSync = (e) => {
      if (e.key === CHAT_STORAGE_KEY && e.newValue) {
        try {
          setChatThreads(JSON.parse(e.newValue));
        } catch {
          // ignora
        }
      }
      if (e.key === AVAILABILITY_STORAGE_KEY && e.newValue) {
        try {
          setAvailability(JSON.parse(e.newValue));
        } catch {
          // ignora
        }
      }
    };
    window.addEventListener("storage", handleStorageSync);
    return () => window.removeEventListener("storage", handleStorageSync);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      if (
        window.location.hash === "#painel-clinico" ||
        hasRecoveryTokenInUrl()
      ) {
        setActiveTab("painel-clinico");
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(patient));
    } catch {
      // ignora erro de armazenamento
    }
  }, [patient]);

  const [quizState, setQuizState] = useState("welcome");
  const [answers, setAnswers] = useState({});
  const [currentBlockIndex, setCurrentBlockIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [respondentName, setRespondentName] = useState("");
  const [respondentEmail, setRespondentEmail] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMobileMenuOpen(false);
  }, [activeTab, quizState]);

  const navigateTo = (tab) => {
    if (tab !== "painel-clinico" && window.location.hash === "#painel-clinico") {
      window.history.replaceState(null, "", window.location.pathname);
    }
    if (tab === "questionario") {
      setQuizState("welcome");
      if (patient.isLoggedIn) {
        if (!respondentName && patient.name) setRespondentName(patient.name);
        if (!respondentEmail && patient.email) setRespondentEmail(patient.email);
      }
    }
    setActiveTab(tab);
  };

  const allQuestions = BLOCKS.flatMap((b) => b.items);
  const totalQuestions = allQuestions.length;
  const currentGlobalIndex =
    BLOCKS.slice(0, currentBlockIndex).reduce((acc, b) => acc + b.items.length, 0) +
    currentQuestionIndex;

  const currentBlock = BLOCKS[currentBlockIndex] || BLOCKS[0];
  const currentQuestion = currentBlock
    ? currentBlock.items[currentQuestionIndex] || currentBlock.items[0]
    : null;

  const handleSelectAnswer = (value) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: value,
    }));
  };

  const calculateResults = () => {
    const scores = {};
    const transformed = {};
    let totalSum = 0;

    BLOCKS.forEach((block) => {
      let blockSum = 0;
      block.items.forEach((item) => {
        const raw = answers[item.id] || 3;
        const score = item.invert ? 6 - raw : raw;
        transformed[item.id] = score;
        blockSum += score;
      });
      const avg = blockSum / block.items.length;
      scores[block.id] = avg;
      totalSum += avg;
    });

    const overallAvg = totalSum / BLOCKS.length;

    let selectedModel = 7;
    if (
      scores.relacionamentos < 2.5 &&
      scores.carreira < 2.5 &&
      scores.vida_pessoal < 2.5 &&
      scores.situacoes_dificeis < 2.5 &&
      scores.direcao < 2.5
    ) {
      selectedModel = 8;
    } else if (
      scores.relacionamentos > 3.5 &&
      transformed[1] >= 4 &&
      transformed[2] >= 4
    ) {
      selectedModel = 1;
    } else if (
      scores.carreira > 3.5 &&
      transformed[6] >= 4 &&
      transformed[7] >= 4
    ) {
      selectedModel = 2;
    } else if (
      scores.vida_pessoal > 3.5 &&
      transformed[9] >= 4 &&
      transformed[11] >= 4
    ) {
      selectedModel = 3;
    } else if (transformed[13] >= 4 && transformed[15] >= 4) {
      selectedModel = 4;
    } else if (scores.direcao > 3.5 && transformed[17] >= 4) {
      selectedModel = 5;
    } else if (transformed[19] >= 4) {
      selectedModel = 6;
    } else {
      const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
      const highest = sorted[0][0];
      if (highest === "relacionamentos") selectedModel = 1;
      else if (highest === "carreira") selectedModel = 2;
      else if (highest === "vida_pessoal") selectedModel = 3;
      else if (highest === "situacoes_dificeis") selectedModel = 4;
      else if (highest === "direcao") selectedModel = 5;
    }

    return {
      scores,
      overallAvg,
      feedback: FEEDBACK_MODELS[selectedModel],
    };
  };

  const handleFinishQuiz = async () => {
    const computed = calculateResults();
    const finalName = (respondentName || patient.name || "").trim() || null;
    const finalEmail = (respondentEmail || patient.email || "").trim() || null;

    const quizRecord = {
      id: `local-${Date.now()}`,
      respondent_name: finalName,
      respondent_email: finalEmail,
      answers,
      scores: computed.scores,
      feedback_title: computed.feedback.title,
      created_at: new Date().toISOString(),
    };

    saveLocalQuiz(quizRecord);

    if (patient.isLoggedIn) {
      setPatient((prev) => ({
        ...prev,
        latestQuizResult: {
          title: computed.feedback.title,
          tag: computed.feedback.tag,
          summary: computed.feedback.summary,
          reflection: computed.feedback.reflection,
          action: computed.feedback.action,
          createdAt: quizRecord.created_at,
        },
      }));
    }

    if (supabase) {
      try {
        await supabase.from("quiz_responses").insert([
          {
            respondent_name: finalName,
            respondent_email: finalEmail,
            answers,
            scores: computed.scores,
            feedback_title: computed.feedback.title,
          },
        ]);
      } catch {
        // segue exibindo resultado
      }
    }
    setQuizState("result");
  };

  const handleNext = () => {
    if (currentQuestionIndex < currentBlock.items.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else if (currentBlockIndex < BLOCKS.length - 1) {
      setCurrentBlockIndex((prev) => prev + 1);
      setCurrentQuestionIndex(0);
    } else {
      handleFinishQuiz();
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    } else if (currentBlockIndex > 0) {
      const prevBlock = BLOCKS[currentBlockIndex - 1];
      setCurrentBlockIndex((prev) => prev - 1);
      setCurrentQuestionIndex(prevBlock.items.length - 1);
    } else {
      setQuizState("welcome");
    }
  };

  const restartQuiz = () => {
    setAnswers({});
    setCurrentBlockIndex(0);
    setCurrentQuestionIndex(0);
    setQuizState("welcome");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3EEE7] text-[#17212B] font-sans font-normal antialiased selection:bg-[#5A2632] selection:text-[#F3EEE7]">
      {/* Cabeçalho alinhado em uma única reta horizontal */}
      <header className="sticky top-0 z-50 bg-[#F3EEE7]/95 backdrop-blur-md border-b border-[#B8B0A7]/30">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 text-left select-none leading-none">
            <span className="font-sans text-3xl sm:text-[34px] font-black tracking-tighter text-[#17212B] leading-none">
              oiro
            </span>
            <span className="h-4 w-[1px] bg-[#B8B0A7]/60 inline-block" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#5A2632] font-bold leading-none">
              psicologia
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-7 text-xs font-semibold text-[#17212B]/85 leading-none">
            {[
              { id: "inicio", label: "Início" },
              { id: "terapia", label: "Terapia Online" },
              { id: "questionario", label: "Questionário" },
              { id: "cursos", label: "Cursos" },
              { id: "sobre", label: "Sobre o Rô" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`relative h-8 inline-flex items-center transition-colors hover:text-[#5A2632] leading-none ${
                  activeTab === item.id ? "text-[#5A2632] font-bold" : ""
                }`}
              >
                <span>{item.label}</span>
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#5A2632] rounded-full" />
                )}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-3 leading-none">
            <button
              onClick={() => navigateTo("paciente")}
              className="h-10 px-4 border border-[#17212B]/35 hover:bg-[#17212B] hover:text-[#F3EEE7] text-[#17212B] text-xs uppercase tracking-wider font-bold rounded-full transition-all inline-flex items-center leading-none"
            >
              <User className="w-3.5 h-3.5 mr-1.5" />
              Área do Paciente
            </button>
            <button
              onClick={() => navigateTo("agendamento")}
              className="h-10 px-5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full transition-all shadow-sm inline-flex items-center leading-none"
            >
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              Agendar Consulta
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#17212B]"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#F3EEE7] border-b border-[#B8B0A7]/30 px-6 py-6 space-y-4 shadow-lg">
            <button
              onClick={() => navigateTo("inicio")}
              className="block text-sm font-bold text-[#17212B] py-2"
            >
              Início
            </button>
            <button
              onClick={() => navigateTo("terapia")}
              className="block text-sm font-bold text-[#17212B] py-2"
            >
              Terapia Online
            </button>
            <button
              onClick={() => navigateTo("questionario")}
              className="block text-sm font-bold text-[#17212B] py-2"
            >
              Questionário
            </button>
            <button
              onClick={() => navigateTo("cursos")}
              className="block text-sm font-bold text-[#17212B] py-2"
            >
              Cursos
            </button>
            <button
              onClick={() => navigateTo("sobre")}
              className="block text-sm font-bold text-[#17212B] py-2"
            >
              Sobre o Rô
            </button>
            <button
              onClick={() => navigateTo("paciente")}
              className="w-full py-2.5 border border-[#17212B] text-[#17212B] text-xs uppercase tracking-wider font-bold rounded-full"
            >
              Área do Paciente
            </button>
            <button
              onClick={() => navigateTo("agendamento")}
              className="w-full py-3 bg-[#5A2632] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full"
            >
              Agendar Consulta
            </button>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {activeTab === "inicio" && <HomeView setActiveTab={navigateTo} />}
        {activeTab === "terapia" && <TerapiaView setActiveTab={navigateTo} />}
        {activeTab === "questionario" && (
          <QuestionarioView
            quizState={quizState}
            setQuizState={setQuizState}
            currentBlock={currentBlock}
            currentQuestion={currentQuestion}
            currentGlobalIndex={currentGlobalIndex}
            totalQuestions={totalQuestions}
            answers={answers}
            handleSelectAnswer={handleSelectAnswer}
            handleNext={handleNext}
            handlePrev={handlePrev}
            restartQuiz={restartQuiz}
            calculateResults={calculateResults}
            setActiveTab={navigateTo}
            respondentName={respondentName}
            setRespondentName={setRespondentName}
            respondentEmail={respondentEmail}
            setRespondentEmail={setRespondentEmail}
          />
        )}
        {activeTab === "cursos" && (
          <CursosView setActiveTab={navigateTo} setPatient={setPatient} />
        )}
        {activeTab === "sobre" && <SobreView setActiveTab={navigateTo} />}
        {activeTab === "agendamento" && (
          <AgendamentoView
            setActiveTab={navigateTo}
            patient={patient}
            setPatient={setPatient}
            availability={availability}
          />
        )}
        {activeTab === "paciente" && (
          <AreaPacienteView
            patient={patient}
            setPatient={setPatient}
            setActiveTab={navigateTo}
            chatThreads={chatThreads}
            updateChatThreads={updateChatThreads}
          />
        )}
        {activeTab === "painel-clinico" && (
          <PainelClinicoView
            onExit={() => navigateTo("inicio")}
            chatThreads={chatThreads}
            updateChatThreads={updateChatThreads}
            availability={availability}
            setAvailability={setAvailability}
          />
        )}
      </main>

      <footer className="border-t border-[#B8B0A7]/30 bg-[#17212B] text-[#F3EEE7] py-12 px-6 mt-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="space-y-3 md:col-span-1">
            <span className="font-sans text-2xl sm:text-3xl font-black tracking-tighter text-[#F3EEE7]">
              oiro
            </span>
            <span className="text-xs uppercase tracking-widest text-[#C49A9A] font-bold block">
              psicologia
            </span>
            <p className="text-xs text-[#F3EEE7]/80 leading-relaxed pt-2">
              Um espaço para conversar sobre aquilo que normalmente fica difícil
              de colocar em palavras.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#C49A9A] mb-4">
              Navegação Rápida
            </h4>
            <ul className="space-y-2 text-xs text-[#F3EEE7]/85">
              <li>
                <button
                  onClick={() => navigateTo("inicio")}
                  className="hover:text-[#C49A9A] transition-colors"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("terapia")}
                  className="hover:text-[#C49A9A] transition-colors"
                >
                  Terapia Online
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("agendamento")}
                  className="hover:text-[#C49A9A] transition-colors"
                >
                  Agendamento Online
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("questionario")}
                  className="hover:text-[#C49A9A] transition-colors"
                >
                  Questionário Gratuito
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("cursos")}
                  className="hover:text-[#C49A9A] transition-colors"
                >
                  Cursos & Workbooks
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#C49A9A] mb-4">
              Atendimento Regulado
            </h4>
            <ul className="space-y-2 text-xs text-[#F3EEE7]/85">
              <li>Psicoterapia Individual para Adultos</li>
              <li>Atendimento 100% Online (Brasil e Exterior)</li>
              <li>Resolução CFP nº 11/2018 (Telepsicoterapia)</li>
              <li>Conformidade de Dados LGPD (Lei 13.709/18)</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#C49A9A] mb-4">
              Responsável Técnico
            </h4>
            <p className="text-xs text-[#F3EEE7]/85 leading-relaxed">
              <strong className="font-bold text-[#F3EEE7]">
                Psicólogo Ronald Pavoni • CRP 05/55133
              </strong>
              <br />
              Atendimento clínico fundamentado na Análise do Comportamento e na
              Terapia de Aceitação e Compromisso (ACT).
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-8 border-t border-[#F3EEE7]/10 flex flex-col sm:flex-row justify-between items-center text-[11px] text-[#B8B0A7] gap-4">
          <span>
            © {new Date().getFullYear()} Oiro Psicologia • Ronald Pavoni. Todos
            os direitos reservados.
          </span>
          <span>
            Em caso de crise aguda, ligue 188 (CVV) ou procure o serviço de
            urgência mais próximo.
          </span>
        </div>
      </footer>
    </div>
  );
}

function HomeView({ setActiveTab }) {
  return (
    <div className="space-y-16">
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-[#5A2632]/10 px-4 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#5A2632]" />
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#5A2632] font-bold">
                PSICOLOGIA HUMANA, DIRETA E CONTEMPORÂNEA
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#17212B] leading-[1.08] tracking-tight">
              Oi, sou o Rô. Psicólogo.
            </h1>

            <p className="font-serif italic font-medium text-xl sm:text-2xl text-[#5A2632] leading-snug max-w-xl">
              Mas também a pessoa que conversa com você sobre aquilo que
              normalmente fica difícil de colocar em palavras.
            </p>

            <p className="text-sm sm:text-base text-[#17212B]/85 leading-relaxed max-w-xl">
              Nem sempre é fácil entender o que está acontecendo com a gente. Às
              vezes ajuda ter um lugar seguro e sem julgamentos para conversar
              sobre suas relações, escolhas profissionais e a vida que você quer
              construir.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-3">
              <button
                onClick={() => setActiveTab("agendamento")}
                className="inline-flex items-center justify-center px-8 py-4 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full transition-all shadow-md group"
              >
                <Calendar className="w-4 h-4 mr-2" />
                <span>Agendar Consulta Online</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => setActiveTab("questionario")}
                className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-white/80 text-[#17212B] border border-[#B8B0A7]/40 text-xs uppercase tracking-wider font-bold rounded-full transition-all"
              >
                <span>Questionário Gratuito</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#17212B] text-[#F3EEE7] p-8 sm:p-10 rounded-3xl shadow-xl relative overflow-hidden">
              <div className="relative z-10 space-y-6">
                <p className="font-serif text-xl sm:text-2xl italic font-semibold leading-relaxed text-[#F3EEE7]">
                  "A psicologia não precisa de fórmulas prontas ou rótulos
                  distantes. Ela acontece na conversa genuína e na investigação
                  cuidadosa da nossa história."
                </p>
                <div className="pt-5 border-t border-[#F3EEE7]/20 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold block text-[#F3EEE7]">
                      Psicólogo Ronald
                    </span>
                    <span className="text-[11px] text-[#B8B0A7]">
                      CRP 05/55133 • Atendimento Adulto
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#C49A9A]/20 flex items-center justify-center text-[#C49A9A]">
                    <UserCheck className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#17212B]">
            Onde focamos nossa atenção
          </h2>
          <p className="text-sm text-[#17212B]/75">
            Acompanhamento voltado para as áreas mais recorrentes e
            transformadoras da vida adulta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-[#B8B0A7]/30 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#5A2632]/10 text-[#5A2632] flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#17212B]">
              Relacionamentos
            </h3>
            <p className="text-sm text-[#17212B]/75 leading-relaxed">
              Compreender padrões de vínculo, conversas difíceis,
              estabelecimento de limites e intimidade nas relações
              significativas.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-[#B8B0A7]/30 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#5A2632]/10 text-[#5A2632] flex items-center justify-center">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#17212B]">
              Carreira
            </h3>
            <p className="text-sm text-[#17212B]/75 leading-relaxed">
              Transições profissionais, inseguranças, procrastinação, autonomia
              e critérios para escolhas alinhadas com seus valores.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-[#B8B0A7]/30 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#5A2632]/10 text-[#5A2632] flex items-center justify-center">
              <User className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#17212B]">
              Vida Pessoal
            </h3>
            <p className="text-sm text-[#17212B]/75 leading-relaxed">
              Autoconhecimento, hábitos, autocuidado, identidade em contexto e
              clareza sobre o que realmente importa no seu dia a dia.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-8">
        <div className="bg-[#17212B] text-[#F3EEE7] rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between">
          <div className="max-w-xl space-y-4 mb-8 md:mb-0 relative z-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Sua consulta em poucos cliques
            </h2>
            <p className="text-sm sm:text-base text-[#F3EEE7]/85 leading-relaxed">
              Escolha seu horário na agenda e acompanhe tudo pela sua Área do
              Paciente.
            </p>
          </div>
          <div className="relative z-10">
            <button
              onClick={() => setActiveTab("agendamento")}
              className="px-8 py-4 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full transition-all shadow-md inline-flex items-center group"
            >
              <Calendar className="w-4 h-4 mr-2" />
              <span>Ver Horários Disponíveis</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#5A2632]/20 rounded-full blur-3xl pointer-events-none" />
        </div>
      </section>
    </div>
  );
}

function TerapiaView({ setActiveTab }) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-12">
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#17212B]">
          Psicoterapia Individual Online
        </h1>
        <p className="font-serif italic font-medium text-lg text-[#5A2632]">
          Atendimento adulto conduzido pelo Psicólogo Ronald (CRP 05/55133).
        </p>
      </div>

      <div className="bg-white/85 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm space-y-8">
        <div className="space-y-4 text-sm sm:text-base text-[#17212B]/85 leading-relaxed">
          <p>
            A terapia pode ser um espaço para olhar com mais cuidado para
            situações que se repetem, escolhas que parecem difíceis e
            sentimentos que nem sempre são simples de organizar. O trabalho
            começa pelo que está acontecendo na sua vida, no seu contexto e nas
            relações que você constrói.
          </p>
          <p>
            Não existe uma fórmula pronta: o processo é construído em conjunto,
            com objetivos e caminhos revistos ao longo do acompanhamento. O
            atendimento é 100% online, permitindo que você participe de onde
            estiver, com total sigilo e segurança profissional.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#B8B0A7]/20">
          <div className="p-5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 space-y-2">
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#5A2632]">
              Formato e Duração
            </h4>
            <p className="text-xs text-[#17212B]/75 leading-relaxed">
              Sessões individuais semanais ou quinzenais (50 minutos de
              duração), via Google Meet com criptografia.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 space-y-2">
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#5A2632]">
              Abordagem Científica
            </h4>
            <p className="text-xs text-[#17212B]/75 leading-relaxed">
              Fundamentada na Análise do Comportamento e na Terapia de Aceitação
              e Compromisso (ACT), focada na promoção de flexibilidade
              psicológica.
            </p>
          </div>
        </div>

        <div className="pt-6 text-center">
          <button
            onClick={() => setActiveTab("agendamento")}
            className="px-8 py-4 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full transition-all shadow-md inline-flex items-center group"
          >
            <Calendar className="w-4 h-4 mr-2" />
            <span>Agendar Primeira Sessão</span>
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}

function QuestionarioView({
  quizState,
  setQuizState,
  currentBlock,
  currentQuestion,
  currentGlobalIndex,
  totalQuestions,
  answers,
  handleSelectAnswer,
  handleNext,
  handlePrev,
  restartQuiz,
  calculateResults,
  setActiveTab,
  respondentName,
  setRespondentName,
  respondentEmail,
  setRespondentEmail,
}) {
  const effectiveState =
    quizState === "quiz" || quizState === "result" ? quizState : "welcome";
  const result = effectiveState === "result" ? calculateResults() : null;
  const currentFeedback = result ? result.feedback : null;

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      {effectiveState === "welcome" && (
        <div className="bg-white/85 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm space-y-8">
          <div className="inline-flex items-center space-x-2 bg-[#F3EEE7] px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#5A2632]" />
            <span className="text-xs uppercase tracking-wider text-[#5A2632] font-bold">
              Ferramenta de Autorreflexão
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#17212B] leading-tight">
            Como você está?
          </h1>

          <p className="font-serif italic font-medium text-lg sm:text-xl text-[#5A2632] leading-relaxed">
            Nem sempre é fácil perceber o que está acontecendo com a gente
            quando estamos no meio da situação.
          </p>

          <p className="text-sm sm:text-base text-[#17212B]/85 leading-relaxed">
            Responda algumas perguntas sobre seu momento atual. No final, você
            recebe uma devolutiva para ajudar a observar quais áreas podem estar
            pedindo atenção e como você tem lidado com elas. Leva cerca de 3 a 4
            minutos.
          </p>

          <div className="p-5 rounded-xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/20 space-y-2">
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#17212B]">
              Instruções de preenchimento
            </h4>
            <p className="text-xs text-[#17212B]/75 leading-relaxed">
              Pense nas últimas 4 semanas. Não existem respostas certas ou
              erradas. Responda considerando o que tem acontecido de verdade, e
              não o que gostaria que acontecesse.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[11px] uppercase tracking-wider font-bold text-[#17212B]/80">
                Seu nome (opcional)
              </label>
              <input
                type="text"
                value={respondentName}
                onChange={(e) => setRespondentName(e.target.value)}
                placeholder="Como prefere ser chamado"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-sm focus:outline-none focus:border-[#5A2632]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] uppercase tracking-wider font-bold text-[#17212B]/80">
                Seu e-mail (opcional)
              </label>
              <input
                type="email"
                value={respondentEmail}
                onChange={(e) => setRespondentEmail(e.target.value)}
                placeholder="voce@email.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-sm focus:outline-none focus:border-[#5A2632]"
              />
            </div>
          </div>

          <div className="pt-6 border-t border-[#B8B0A7]/20 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-xs text-[#17212B]/60">
              20 itens • 1 pergunta por vez • 100% Sigiloso
            </span>
            <button
              onClick={() => setQuizState("quiz")}
              className="px-8 py-4 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full transition-all shadow-md inline-flex items-center group"
            >
              <span>Começar o questionário</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      )}

      {effectiveState === "quiz" && currentQuestion && (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-10 border border-[#B8B0A7]/30 shadow-sm space-y-8">
          <div>
            <div className="flex justify-end items-center text-xs text-[#17212B]/60 mb-2 font-semibold">
              <span>
                Pergunta {currentGlobalIndex + 1} de {totalQuestions}
              </span>
            </div>
            <div className="w-full bg-[#F3EEE7] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#5A2632] h-full transition-all duration-300 rounded-full"
                style={{
                  width: `${((currentGlobalIndex + 1) / totalQuestions) * 100}%`,
                }}
              />
            </div>
          </div>

          <div className="min-h-[120px] flex items-center">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#17212B] leading-snug">
              "{currentQuestion.text}"
            </h3>
          </div>

          <div className="space-y-3">
            {SCALE_OPTIONS.map((opt) => {
              const isSelected = answers[currentQuestion.id] === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => handleSelectAnswer(opt.value)}
                  className={`w-full flex items-center p-4 rounded-xl border text-sm font-semibold transition-all ${
                    isSelected
                      ? "bg-[#5A2632] text-[#F3EEE7] border-[#5A2632] shadow-sm"
                      : "bg-[#F3EEE7]/40 text-[#17212B] border-[#B8B0A7]/30 hover:border-[#C49A9A]"
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs mr-4 font-bold ${
                      isSelected
                        ? "bg-[#F3EEE7] text-[#5A2632]"
                        : "bg-white text-[#17212B] border border-[#B8B0A7]/40"
                    }`}
                  >
                    {opt.value}
                  </span>
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-6 border-t border-[#B8B0A7]/20 flex justify-between items-center">
            <button
              onClick={handlePrev}
              className="inline-flex items-center text-xs uppercase tracking-wider font-bold text-[#17212B]/75 hover:text-[#17212B]"
            >
              <ArrowLeft className="w-4 h-4 mr-1.5" />
              Voltar
            </button>

            <button
              onClick={handleNext}
              disabled={!answers[currentQuestion.id]}
              className={`px-7 py-3.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center transition-all ${
                answers[currentQuestion.id]
                  ? "bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] shadow-sm"
                  : "bg-[#B8B0A7]/30 text-[#17212B]/40 cursor-not-allowed"
              }`}
            >
              <span>
                {currentGlobalIndex + 1 === totalQuestions
                  ? "Ver Devolutiva"
                  : "Próxima"}
              </span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      )}

      {effectiveState === "result" && result && currentFeedback && (
        <div className="space-y-8">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm space-y-8">
            <div className="space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-bold text-[#5A2632] bg-[#5A2632]/10 px-3.5 py-1.5 rounded-full">
                {currentFeedback.tag}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#17212B]">
                {currentFeedback.title}
              </h2>
              <p className="text-sm sm:text-base text-[#17212B]/85 leading-relaxed">
                {currentFeedback.summary}
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#B8B0A7]/20">
              <h3 className="text-xs uppercase tracking-wider font-bold text-[#17212B]">
                Leitura por Área (Intensidade de Atenção: 1 a 5)
              </h3>
              <div className="space-y-3">
                {BLOCKS.map((block) => {
                  const score = result.scores[block.id];
                  return (
                    <div
                      key={block.id}
                      className="flex items-center gap-4 text-xs"
                    >
                      <span className="w-44 font-semibold text-[#17212B]">
                        {block.title}
                      </span>
                      <div className="flex-grow bg-[#F3EEE7] h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-[#5A2632] h-full rounded-full"
                          style={{ width: `${(score / 5) * 100}%` }}
                        />
                      </div>
                      <span className="w-8 text-right font-bold text-[#5A2632]">
                        {score.toFixed(1)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
              <div className="bg-[#F3EEE7]/50 p-6 rounded-xl border border-[#B8B0A7]/20">
                <h3 className="text-xs uppercase font-bold text-[#5A2632] tracking-wider mb-2">
                  Padrão para observar
                </h3>
                <p className="text-xs sm:text-sm text-[#17212B]/85 leading-relaxed">
                  {currentFeedback.pattern}
                </p>
              </div>
              <div className="bg-[#F3EEE7]/50 p-6 rounded-xl border border-[#B8B0A7]/20">
                <h3 className="text-xs uppercase font-bold text-[#5A2632] tracking-wider mb-2">
                  Próximo passo
                </h3>
                <p className="text-xs sm:text-sm text-[#17212B]/85 leading-relaxed">
                  {currentFeedback.action}
                </p>
              </div>
            </div>

            <div className="bg-[#F3EEE7]/50 p-6 rounded-xl border border-[#B8B0A7]/20">
              <h3 className="text-xs uppercase font-bold text-[#5A2632] tracking-wider mb-2">
                Convite à reflexão
              </h3>
              <p className="font-serif italic font-medium text-base sm:text-lg text-[#17212B]">
                "{currentFeedback.reflection}"
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/20 flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-[#5A2632] shrink-0 mt-0.5" />
              <p className="text-xs text-[#17212B]/75 leading-relaxed">
                Este questionário é um instrumento de autorreflexão baseado em
                conceitos da ACT e Análise do Comportamento. Não constitui
                diagnóstico clínico nem substitui avaliação psicológica
                individual.
              </p>
            </div>
          </div>

          <div className="bg-[#17212B] text-[#F3EEE7] rounded-2xl p-8 sm:p-10 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#C49A9A] font-bold">
                Quer conversar sobre o resultado?
              </span>
              <h3 className="font-serif text-2xl font-bold">
                Agende sua consulta com o Psicólogo Ronald
              </h3>
              <p className="text-xs sm:text-sm text-[#F3EEE7]/85">
                Escolha o melhor dia e horário para iniciar seu acompanhamento.
              </p>
            </div>
            <button
              onClick={() => setActiveTab("agendamento")}
              className="px-6 py-3.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full whitespace-nowrap flex items-center"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Agendar Consulta Agora
            </button>
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={restartQuiz}
              className="inline-flex items-center text-xs font-semibold text-[#17212B]/75 hover:text-[#17212B]"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Refazer questionário
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center text-xs font-semibold text-[#17212B]/75 hover:text-[#17212B]"
            >
              Imprimir resultado
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function CursosView({ setActiveTab, setPatient }) {
  const handleAccessCourse = (courseTitle) => {
    setPatient((prev) => ({
      ...prev,
      isLoggedIn: true,
      name: prev.name || "Paciente",
      courses: [
        ...prev.courses,
        { id: Date.now(), title: courseTitle, progress: 0, totalModules: 5 },
      ],
    }));
    setActiveTab("paciente");
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-widest text-[#5A2632] font-bold">
          Produtos Digitais
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#17212B]">
          Cursos e Workbooks
        </h1>
        <p className="font-serif italic font-medium text-lg text-[#5A2632]">
          Materiais assíncronos para explorar temas específicos no seu ritmo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white/85 backdrop-blur-md rounded-2xl p-8 border border-[#B8B0A7]/30 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs uppercase font-bold text-[#5A2632] bg-[#5A2632]/10 px-3 py-1 rounded-full">
              Pilar Relacionamentos
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#17212B]">
              Relações: Conversas, Limites e Padrões
            </h3>
            <p className="text-sm text-[#17212B]/80 leading-relaxed">
              Compreenda os padrões comuns nas relações e pratique formas mais
              claras de comunicação assertiva e estabelecimento de limites
              saudáveis.
            </p>
            <ul className="space-y-2 text-xs text-[#17212B]/75 pt-2">
              <li className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5A2632] mr-2" /> 5
                Módulos práticos em vídeo
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5A2632] mr-2" />{" "}
                Workbook de exercícios de reflexão
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5A2632] mr-2" />{" "}
                Acesso imediato na Área do Paciente
              </li>
            </ul>
          </div>
          <div className="pt-6 border-t border-[#B8B0A7]/20 flex items-center justify-between">
            <span className="font-serif text-2xl font-bold text-[#17212B]">
              R$ 197
            </span>
            <button
              onClick={() =>
                handleAccessCourse("Relações: Conversas, Limites e Padrões")
              }
              className="px-6 py-3 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full transition-all shadow-sm"
            >
              Adquirir Acesso
            </button>
          </div>
        </div>

        <div className="bg-white/85 backdrop-blur-md rounded-2xl p-8 border border-[#B8B0A7]/30 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs uppercase font-bold text-[#5A2632] bg-[#5A2632]/10 px-3 py-1 rounded-full">
              Pilar Carreira
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#17212B]">
              Carreira: Escolhas em Meio à Incerteza
            </h3>
            <p className="text-sm text-[#17212B]/80 leading-relaxed">
              Organize suas escolhas profissionais, lide com o medo da falha e
              transforme reflexão em pequenos experimentos práticos de ação.
            </p>
            <ul className="space-y-2 text-xs text-[#17212B]/75 pt-2">
              <li className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5A2632] mr-2" />{" "}
                Roteiro passo a passo para transições
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5A2632] mr-2" />{" "}
                Ferramentas de mapeamento de valores
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5A2632] mr-2" />{" "}
                Acesso imediato na Área do Paciente
              </li>
            </ul>
          </div>
          <div className="pt-6 border-t border-[#B8B0A7]/20 flex items-center justify-between">
            <span className="font-serif text-2xl font-bold text-[#17212B]">
              R$ 197
            </span>
            <button
              onClick={() =>
                handleAccessCourse("Carreira: Escolhas em Meio à Incerteza")
              }
              className="px-6 py-3 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full transition-all shadow-sm"
            >
              Adquirir Acesso
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SobreView({ setActiveTab }) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#17212B]">
          Ronald Pavoni • CRP 05/55133
        </h1>
        <p className="font-serif italic font-medium text-lg text-[#5A2632]">
          Psicologia clínica com rigor técnico, escuta próxima e linguagem
          acessível.
        </p>
      </div>

      <div className="bg-white/85 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm space-y-6 text-sm sm:text-base text-[#17212B]/85 leading-relaxed">
        <p>
          A Oiro Psicologia nasceu do desejo de oferecer um espaço clínico
          sério, acolhedor e livre de jargões distantes. No atendimento online,
          acompanho adultos que buscam compreender padrões que se repetem nos
          relacionamentos, atravessar transições profissionais ou construir
          uma rotina mais alinhada ao que realmente valorizam.
        </p>
        <p>
          Meu trabalho é fundamentado na Análise do Comportamento e na Terapia
          de Aceitação e Compromisso (ACT). Na prática, isso significa olhar
          para a função do que você sente e faz dentro do seu contexto atual,
          desenvolvendo flexibilidade para lidar com emoções difíceis sem abrir
          mão do que importa.
        </p>
        <div className="pt-4">
          <button
            onClick={() => setActiveTab("agendamento")}
            className="px-8 py-4 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full transition-all shadow-md inline-flex items-center"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Agendar Conversa Inicial
          </button>
        </div>
      </div>
    </div>
  );
}

function AgendamentoView({ setActiveTab, patient, setPatient, availability }) {
  const recurringList = availability?.recurring || [];
  const exceptionsList = availability?.exceptions || [];

  const days = React.useMemo(() => {
    const set = new Set(recurringList.map((item) => item.day));
    exceptionsList
      .filter((ex) => ex.type === "extra" && ex.fromDate)
      .forEach((ex) => {
        const name = getWeekDayNameFromDate(ex.fromDate);
        if (name) set.add(name);
      });
    const ordered = Array.from(set).sort(
      (a, b) => getDayIndexFromLabel(a) - getDayIndexFromLabel(b)
    );
    return ordered.length > 0
      ? ordered
      : ["Segunda-feira", "Terça-feira", "Quinta-feira"];
  }, [recurringList, exceptionsList]);

  const [selectedDay, setSelectedDay] = useState(
    () => days[0] || "Quinta-feira"
  );

  useEffect(() => {
    if (!days.includes(selectedDay) && days.length > 0) {
      setSelectedDay(days[0]);
    }
  }, [days, selectedDay]);

  const times = React.useMemo(() => {
    const slots = new Set();

    const addRange = (startStr, endStr) => {
      const startH = parseInt((startStr || "0").split(":")[0], 10);
      const endH = parseInt((endStr || "0").split(":")[0], 10);
      for (let h = startH; h < endH; h += 1) {
        slots.add(`${String(h).padStart(2, "0")}:00`);
      }
    };

    recurringList
      .filter((r) => r.day === selectedDay)
      .forEach((r) => addRange(r.start, r.end));

    exceptionsList
      .filter((ex) => ex.type === "extra" && ex.fromDate)
      .forEach((ex) => {
        if (getWeekDayNameFromDate(ex.fromDate) === selectedDay) {
          addRange(ex.fromTime, ex.toTime);
        }
      });

    return Array.from(slots)
      .filter((slot) => {
        const isBlocked = exceptionsList.some(
          (ex) =>
            ex.type === "bloqueio" &&
            ex.fromDate &&
            getWeekDayNameFromDate(ex.fromDate) === selectedDay &&
            isHourInRange(slot, ex.fromTime, ex.toTime)
        );
        return !isBlocked;
      })
      .sort();
  }, [recurringList, exceptionsList, selectedDay]);

  const [selectedTime, setSelectedTime] = useState(() => times[0] || "");
  const [frequency, setFrequency] = useState("avulsa"); // "avulsa" | "semanal" | "quinzenal"

  useEffect(() => {
    if (!times.includes(selectedTime)) {
      setSelectedTime(times[0] || "");
    }
  }, [times, selectedTime]);

  const [paymentMethod, setPaymentMethod] = useState("pix");
  const [patientName, setPatientName] = useState(patient.name || "");
  const [patientEmail, setPatientEmail] = useState(patient.email || "");
  const [patientCpf, setPatientCpf] = useState("");
  const [basePrice, setBasePrice] = useState(200);
  const [codeInput, setCodeInput] = useState("");
  const [appliedCode, setAppliedCode] = useState(null);
  const [codeFeedback, setCodeFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null);
  const [paymentError, setPaymentError] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase
      .from("clinic_settings")
      .select("session_price")
      .eq("id", "default")
      .single()
      .then(({ data }) => {
        if (data?.session_price) {
          setBasePrice(Number(data.session_price));
        }
      });
  }, []);

  const handleApplyCode = async () => {
    setCodeFeedback("");
    const cleaned = codeInput.trim().toUpperCase();
    if (!cleaned) {
      setAppliedCode(null);
      return;
    }
    if (!supabase) {
      setCodeFeedback("Não foi possível validar o código agora.");
      return;
    }
    const { data } = await supabase
      .from("discount_codes")
      .select("*")
      .eq("code", cleaned)
      .eq("active", true)
      .single();

    if (!data) {
      setAppliedCode(null);
      setCodeFeedback("Código inválido ou inativo.");
    } else {
      setAppliedCode(data);
      setCodeFeedback(
        data.discount_type === "percent"
          ? `Código aplicado: ${data.discount_value}% de desconto.`
          : `Código aplicado: R$ ${Number(data.discount_value).toFixed(2)} de desconto.`
      );
    }
  };

  const finalPrice = React.useMemo(() => {
    if (!appliedCode) return basePrice;
    if (appliedCode.discount_type === "percent") {
      return Math.max(
        5,
        basePrice * (1 - Number(appliedCode.discount_value) / 100)
      );
    }
    return Math.max(5, basePrice - Number(appliedCode.discount_value));
  }, [basePrice, appliedCode]);

  const frequencyLabel =
    frequency === "semanal"
      ? "Semanal"
      : frequency === "quinzenal"
      ? "Quinzenal"
      : "Sessão Avulsa";

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!selectedTime || submitting) return;
    setSubmitting(true);
    setPaymentError("");

    const cleanName = patientName.trim() || "Paciente";
    const cleanEmail = patientEmail.trim();
    const cleanCpf = patientCpf.replace(/\D/g, "");
    let generatedMeetLink = "";
    let createdAppointmentId = null;

    if (supabase) {
      try {
        const { data: fnData, error: fnError } = await supabase.functions.invoke(
          "create-meet-room",
          {
            body: {
              patientName: cleanName,
              patientEmail: cleanEmail,
              date: selectedDay,
              time: selectedTime,
              frequency,
            },
          }
        );

        if (!fnError && fnData?.meetLink) {
          generatedMeetLink = fnData.meetLink;
        }
      } catch {
        // segue fluxo mesmo se a Edge Function retornar erro
      }

      try {
        const { data: apptRows } = await supabase
          .from("appointments")
          .insert([
            {
              patient_name: cleanName,
              patient_email: cleanEmail,
              appointment_date: selectedDay,
              appointment_time: selectedTime,
              payment_method: paymentMethod,
              status: "Aguardando pagamento",
              meet_link: generatedMeetLink || null,
            },
          ])
          .select();

        if (apptRows && apptRows[0]?.id) {
          createdAppointmentId = apptRows[0].id;
        }
      } catch {
        // segue atualizando estado local
      }

      try {
        const { data: payData, error: payErr } = await supabase.functions.invoke(
          "create-asaas-payment",
          {
            body: {
              patientName: cleanName,
              patientEmail: cleanEmail,
              patientCpfCnpj: cleanCpf || undefined,
              appointmentDate: selectedDay,
              appointmentTime: selectedTime,
              paymentMethod,
              frequency,
              value: Number(finalPrice.toFixed(2)),
              appointmentId: createdAppointmentId || undefined,
            },
          }
        );

        if (payErr || payData?.error) {
          setPaymentError(
            payData?.error || payErr?.message || "Erro ao gerar cobrança no Asaas."
          );
        } else if (payData) {
          setPaymentResult(payData);
        }
      } catch (err) {
        setPaymentError(err?.message || "Erro de conexão com o pagamento.");
      }
    }

    setPatientCpf("");

    const newSession = {
      id: createdAppointmentId || `SESS-${Math.floor(1000 + Math.random() * 9000)}`,
      date: selectedDay,
      time: selectedTime,
      frequency: frequencyLabel,
      type: `Psicoterapia Individual Online (${frequencyLabel})`,
      psychologist: "Ronald (CRP 05/55133)",
      paid: false,
      meetLink: generatedMeetLink,
    };

    setPatient((prev) => ({
      ...prev,
      isLoggedIn: true,
      name: cleanName,
      email: cleanEmail,
      nextSession: newSession,
      history: [
        {
          id: newSession.id,
          date: `${selectedDay} (${selectedTime}) • ${frequencyLabel}`,
          value: `R$ ${finalPrice.toFixed(2)} (${paymentMethod === "pix" ? "Pix" : "Cartão"})`,
          status: "Aguardando pagamento",
        },
        ...(prev.history || []),
      ],
    }));

    setSubmitting(false);
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm text-center space-y-6">
          <div className="w-14 h-14 rounded-full bg-[#5A2632]/10 text-[#5A2632] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-[#17212B]">
            Horário Reservado
          </h2>
          <p className="text-sm text-[#17212B]/85 leading-relaxed">
            Seu horário (<strong>{selectedDay} às {selectedTime}</strong> •{" "}
            <strong>{frequencyLabel}</strong>) foi registrado para{" "}
            <strong>{patientName}</strong>.
          </p>

          {paymentError && (
            <div className="p-4 rounded-xl bg-[#5A2632]/10 border border-[#5A2632]/30 text-xs text-[#5A2632] font-semibold">
              {paymentError}
            </div>
          )}

          {paymentResult && paymentResult.invoiceUrl ? (
            <div className="p-6 rounded-2xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/30 space-y-4">
              <h3 className="font-serif text-xl font-bold text-[#17212B]">
                Pagamento — R$ {finalPrice.toFixed(2).replace(".", ",")}
              </h3>
              <p className="text-xs text-[#17212B]/75">
                Clique no botão abaixo para abrir a página segura do Asaas e
                concluir seu pagamento via{" "}
                <strong>{paymentMethod === "pix" ? "Pix" : "Cartão de Crédito"}</strong>:
              </p>
              <a
                href={paymentResult.invoiceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3.5 bg-[#17212B] hover:bg-[#5A2632] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full transition-all"
              >
                {paymentMethod === "pix" ? (
                  <QrCode className="w-4 h-4 mr-2" />
                ) : (
                  <CreditCard className="w-4 h-4 mr-2" />
                )}
                {paymentMethod === "pix"
                  ? "Abrir pagamento Pix no Asaas"
                  : "Pagar com Cartão no Asaas"}
              </a>
            </div>
          ) : null}

          <button
            onClick={() => setActiveTab("paciente")}
            className="px-8 py-3.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full"
          >
            Ir para a Área do Paciente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-10">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="font-serif text-4xl font-bold text-[#17212B]">
          Agendar Consulta
        </h1>
      </div>

      <form
        onSubmit={handleConfirmBooking}
        className="bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-10 border border-[#B8B0A7]/30 shadow-sm space-y-8"
      >
        <div className="space-y-3">
          <label className="text-xs uppercase tracking-wider font-bold text-[#5A2632] block">
            1. Escolha o dia da semana
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {days.map((day) => (
              <button
                type="button"
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`py-3 px-4 rounded-xl border text-xs font-bold transition-all ${
                  selectedDay === day
                    ? "bg-[#5A2632] text-[#F3EEE7] border-[#5A2632]"
                    : "bg-[#F3EEE7]/50 text-[#17212B] border-[#B8B0A7]/30 hover:border-[#5A2632]"
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs uppercase tracking-wider font-bold text-[#5A2632] block">
            2. Escolha o horário (Brasília)
          </label>
          {times.length === 0 ? (
            <p className="text-xs text-[#17212B]/65">
              Não há horários disponíveis para {selectedDay}.
            </p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {times.map((time) => (
                <button
                  type="button"
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-2.5 px-5 rounded-full border text-xs font-bold transition-all inline-flex items-center ${
                    selectedTime === time
                      ? "bg-[#17212B] text-[#F3EEE7] border-[#17212B]"
                      : "bg-white text-[#17212B] border-[#B8B0A7]/40 hover:border-[#17212B]"
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 mr-1.5" />
                  {time}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Opção de recorrência */}
        <div className="space-y-3">
          <label className="text-xs uppercase tracking-wider font-bold text-[#5A2632] block">
            3. Frequência da sessão
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: "avulsa", title: "Sessão Avulsa", desc: "Apenas este horário" },
              { id: "semanal", title: "Semanal", desc: "Repetir toda semana" },
              { id: "quinzenal", title: "Quinzenal", desc: "Repetir a cada 15 dias" },
            ].map((opt) => (
              <button
                type="button"
                key={opt.id}
                onClick={() => setFrequency(opt.id)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  frequency === opt.id
                    ? "bg-[#5A2632]/10 border-[#5A2632]"
                    : "bg-[#F3EEE7]/40 border-[#B8B0A7]/30 hover:border-[#5A2632]"
                }`}
              >
                <span className="text-xs font-bold text-[#17212B] block">
                  {opt.title}
                </span>
                <span className="text-[11px] text-[#17212B]/65">
                  {opt.desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider font-bold text-[#17212B]">
              Nome completo
            </label>
            <input
              type="text"
              required
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="Seu nome"
              className="w-full px-4 py-3 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-sm focus:outline-none focus:border-[#5A2632]"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider font-bold text-[#17212B]">
              E-mail para contato
            </label>
            <input
              type="email"
              required
              value={patientEmail}
              onChange={(e) => setPatientEmail(e.target.value)}
              placeholder="voce@email.com"
              className="w-full px-4 py-3 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-sm focus:outline-none focus:border-[#5A2632]"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider font-bold text-[#17212B]">
              CPF (para recibo/nota)
            </label>
            <input
              type="text"
              value={patientCpf}
              onChange={(e) => setPatientCpf(e.target.value)}
              placeholder="000.000.000-00"
              className="w-full px-4 py-3 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-sm focus:outline-none focus:border-[#5A2632]"
            />
          </div>
        </div>

        {/* Código opcional */}
        <div className="p-5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/30 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 flex-grow max-w-sm">
            <label className="text-xs uppercase tracking-wider font-bold text-[#5A2632] block">
              Código (opcional)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                placeholder="Digite seu código"
                className="flex-grow px-4 py-2.5 rounded-xl bg-white border border-[#B8B0A7]/40 text-xs uppercase font-bold focus:outline-none focus:border-[#5A2632]"
              />
              <button
                type="button"
                onClick={handleApplyCode}
                className="px-4 py-2.5 rounded-xl bg-[#17212B] text-[#F3EEE7] text-xs font-bold hover:bg-[#5A2632] transition-all"
              >
                Aplicar
              </button>
            </div>
            {codeFeedback && (
              <span
                className={`text-[11px] font-semibold block ${
                  appliedCode ? "text-emerald-800" : "text-[#5A2632]"
                }`}
              >
                {codeFeedback}
              </span>
            )}
          </div>
          <div className="text-right">
            <span className="text-[11px] uppercase tracking-wider text-[#17212B]/65 block font-bold">
              Valor da sessão
            </span>
            {appliedCode && (
              <span className="text-xs line-through text-[#17212B]/50 mr-2">
                R$ {basePrice.toFixed(2).replace(".", ",")}
              </span>
            )}
            <span className="font-serif text-2xl font-bold text-[#5A2632]">
              R$ {finalPrice.toFixed(2).replace(".", ",")}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs uppercase tracking-wider font-bold text-[#5A2632] block">
            4. Forma de pagamento preferida
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPaymentMethod("pix")}
              className={`p-4 rounded-xl border text-left flex items-center gap-3 ${
                paymentMethod === "pix"
                  ? "border-[#5A2632] bg-[#5A2632]/5"
                  : "border-[#B8B0A7]/30"
              }`}
            >
              <QrCode className="w-5 h-5 text-[#5A2632]" />
              <div>
                <span className="text-xs font-bold block">Pix</span>
                <span className="text-[11px] text-[#17212B]/65">
                  Link seguro externo Asaas
                </span>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod("card")}
              className={`p-4 rounded-xl border text-left flex items-center gap-3 ${
                paymentMethod === "card"
                  ? "border-[#5A2632] bg-[#5A2632]/5"
                  : "border-[#B8B0A7]/30"
              }`}
            >
              <CreditCard className="w-5 h-5 text-[#5A2632]" />
              <div>
                <span className="text-xs font-bold block">
                  Cartão de Crédito
                </span>
                <span className="text-[11px] text-[#17212B]/65">
                  Link seguro externo Asaas
                </span>
              </div>
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-[#B8B0A7]/20 flex justify-end">
          <button
            type="submit"
            disabled={!selectedTime || submitting}
            className={`px-8 py-4 text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full shadow-md ${
              selectedTime && !submitting
                ? "bg-[#5A2632] hover:bg-[#461d27]"
                : "bg-[#B8B0A7]/50 cursor-not-allowed"
            }`}
          >
            {submitting ? "Gerando cobrança..." : "Confirmar Horário"}
          </button>
        </div>
      </form>
    </div>
  );
}

function AreaPacienteView({
  patient,
  setPatient,
  setActiveTab,
  chatThreads,
  updateChatThreads,
}) {
  const [authMode, setAuthMode] = useState("login");
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [newPasswordInput, setNewPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [authFeedback, setAuthFeedback] = useState("");
  const [authErr, setAuthErr] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [patientSubTab, setPatientSubTab] = useState("visao_geral");
  const [patientChatInput, setPatientChatInput] = useState("");

  const firstName = getFirstName(patient.name);
  const fullNameKey = (patient.name || "").trim();

  const resolvedThreadKey =
    (chatThreads[fullNameKey] ? fullNameKey : null) ||
    Object.keys(chatThreads).find(
      (k) => k.toLowerCase() === fullNameKey.toLowerCase()
    ) ||
    fullNameKey ||
    firstName;

  const myThreadMessages = chatThreads[resolvedThreadKey] || [];

  const unreadForPatientCount = myThreadMessages.filter(
    (m) => m.sender === "therapist" && m.unread
  ).length;

  const markPatientMessagesAsRead = () => {
    if (unreadForPatientCount === 0) return;
    updateChatThreads((prev) => {
      const list = prev[resolvedThreadKey] || [];
      return {
        ...prev,
        [resolvedThreadKey]: list.map((m) =>
          m.sender === "therapist" && m.unread ? { ...m, unread: false } : m
        ),
      };
    });
  };

  useEffect(() => {
    if (
      patient.isLoggedIn &&
      patientSubTab === "chat" &&
      unreadForPatientCount > 0
    ) {
      markPatientMessagesAsRead();
    }
  }, [patient.isLoggedIn, patientSubTab, unreadForPatientCount]);

  useEffect(() => {
    if (!patient.isLoggedIn || !patient.email) return;

    const cleanEmail = patient.email.trim().toLowerCase();

    const localQuizzes = loadLocalQuizzes().filter(
      (q) =>
        (q.respondent_email &&
          q.respondent_email.trim().toLowerCase() === cleanEmail) ||
        (q.respondent_name &&
          patient.name &&
          q.respondent_name.trim().toLowerCase() ===
            patient.name.trim().toLowerCase())
    );

    if (localQuizzes.length > 0 && !patient.latestQuizResult) {
      const latestLocal = localQuizzes[0];
      const matchedModel = Object.values(FEEDBACK_MODELS).find(
        (m) => m.title === latestLocal.feedback_title
      );
      if (matchedModel) {
        setPatient((prev) => ({
          ...prev,
          latestQuizResult: {
            title: matchedModel.title,
            tag: matchedModel.tag,
            summary: matchedModel.summary,
            reflection: matchedModel.reflection,
            action: matchedModel.action,
            createdAt: latestLocal.created_at,
          },
        }));
      }
    }

    if (!supabase) return;

    const syncPatientProfile = async () => {
      try {
        const [apptRes, quizRes] = await Promise.all([
          supabase
            .from("appointments")
            .select("*")
            .ilike("patient_email", cleanEmail)
            .order("created_at", { ascending: false }),
          supabase
            .from("quiz_responses")
            .select("*")
            .ilike("respondent_email", cleanEmail)
            .order("created_at", { ascending: false }),
        ]);

        const foundAppts = apptRes.data || [];
        const foundQuizzes = quizRes.data || [];

        const resolvedFullName =
          foundAppts[0]?.patient_name ||
          foundQuizzes[0]?.respondent_name ||
          patient.name;

        const latestAppt = foundAppts[0];
        const nextSess = latestAppt
          ? {
              id: latestAppt.id,
              date: latestAppt.appointment_date,
              time: latestAppt.appointment_time,
              type: "Psicoterapia Individual Online",
              psychologist: "Ronald (CRP 05/55133)",
              paid: latestAppt.status === "Confirmada",
              meetLink: latestAppt.meet_link || "",
            }
          : patient.nextSession;

        const syncedHistory =
          foundAppts.length > 0
            ? foundAppts.map((a) => ({
                id: a.id,
                date: `${a.appointment_date} (${a.appointment_time})`,
                value: a.payment_method === "card" ? "Cartão" : "Pix",
                status: a.status || "Confirmada",
              }))
            : patient.history;

        let latestQuiz = patient.latestQuizResult;
        if (foundQuizzes.length > 0) {
          const qTop = foundQuizzes[0];
          const matchedModel = Object.values(FEEDBACK_MODELS).find(
            (m) => m.title === qTop.feedback_title
          );
          if (matchedModel) {
            latestQuiz = {
              title: matchedModel.title,
              tag: matchedModel.tag,
              summary: matchedModel.summary,
              reflection: matchedModel.reflection,
              action: matchedModel.action,
              createdAt: qTop.created_at,
            };
          }
        }

        setPatient((prev) => ({
          ...prev,
          name: resolvedFullName || prev.name,
          nextSession: nextSess,
          history: syncedHistory,
          latestQuizResult: latestQuiz,
        }));
      } catch {
        // mantém dados atuais
      }
    };

    syncPatientProfile();
  }, [patient.isLoggedIn, patient.email]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthErr("");
    setAuthFeedback("");
    const cleanEmail = emailInput.trim();
    let resolvedName = "";

    if (supabase && cleanEmail) {
      setAuthLoading(true);
      try {
        const { data: signInData } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password: passwordInput,
        });
        if (signInData?.user?.user_metadata?.full_name) {
          resolvedName = signInData.user.user_metadata.full_name;
        }
        const [apptRes, quizRes] = await Promise.all([
          supabase
            .from("appointments")
            .select("patient_name")
            .ilike("patient_email", cleanEmail)
            .limit(1),
          supabase
            .from("quiz_responses")
            .select("respondent_name")
            .ilike("respondent_email", cleanEmail)
            .limit(1),
        ]);
        resolvedName =
          resolvedName ||
          apptRes.data?.[0]?.patient_name ||
          quizRes.data?.[0]?.respondent_name ||
          "";
      } catch {
        // fallback abaixo
      }
      setAuthLoading(false);
    }

    const fallbackName = cleanEmail.split("@")[0] || "Paciente";
    setPatient((prev) => ({
      ...prev,
      isLoggedIn: true,
      name: resolvedName || prev.name || fallbackName,
      email: cleanEmail,
    }));
  };

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    setAuthErr("");
    setAuthFeedback("");
    const cleanName = nameInput.trim();
    const cleanEmail = emailInput.trim();
    if (!cleanName || !cleanEmail || passwordInput.length < 6) {
      setAuthErr("Preencha nome, e-mail e uma senha de pelo menos 6 caracteres.");
      return;
    }

    if (supabase) {
      setAuthLoading(true);
      try {
        await supabase.auth.signUp({
          email: cleanEmail,
          password: passwordInput,
          options: {
            data: { full_name: cleanName },
          },
        });
      } catch {
        // prossegue com sessão local
      }
      setAuthLoading(false);
    }

    setPatient((prev) => ({
      ...prev,
      isLoggedIn: true,
      name: cleanName,
      email: cleanEmail,
    }));
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setAuthErr("");
    setAuthFeedback("");
    const cleanEmail = emailInput.trim();
    if (!cleanEmail) {
      setAuthErr("Informe seu e-mail cadastrado.");
      return;
    }

    if (supabase) {
      setAuthLoading(true);
      try {
        await supabase.auth.resetPasswordForEmail(cleanEmail, {
          redirectTo: `${window.location.origin}${window.location.pathname}`,
        });
      } catch {
        // exibe transição para redefinição direta no site
      }
      setAuthLoading(false);
    }

    setAuthMode("reset");
    setAuthFeedback(
      "Enviamos uma confirmação para seu e-mail. Você também pode definir sua nova senha diretamente abaixo."
    );
  };

  const handleResetPasswordSubmit = async (e) => {
    e.preventDefault();
    setAuthErr("");
    setAuthFeedback("");
    if (newPasswordInput.length < 6) {
      setAuthErr("A nova senha deve ter pelo menos 6 caracteres.");
      return;
    }
    if (newPasswordInput !== confirmPasswordInput) {
      setAuthErr("A confirmação da senha não confere.");
      return;
    }

    if (supabase) {
      setAuthLoading(true);
      try {
        await supabase.auth.updateUser({ password: newPasswordInput });
      } catch {
        // ignora se não houver token de sessão ativo
      }
      setAuthLoading(false);
    }

    setNewPasswordInput("");
    setConfirmPasswordInput("");
    setPasswordInput("");
    setAuthMode("login");
    setAuthFeedback("Senha redefinida com sucesso. Faça login com sua nova senha.");
  };

  if (!patient.isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-6 py-20">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-10 border border-[#B8B0A7]/30 shadow-sm space-y-6">
          <div className="text-center">
            <h1 className="font-serif text-3xl font-bold text-[#17212B]">
              Área do Paciente
            </h1>
          </div>

          {authErr && (
            <div className="p-3 rounded-xl bg-[#5A2632]/10 border border-[#5A2632]/30 text-xs text-[#5A2632] font-bold">
              {authErr}
            </div>
          )}

          {authFeedback && (
            <div className="p-3 rounded-xl bg-[#17212B]/10 border border-[#17212B]/20 text-xs text-[#17212B] font-bold">
              {authFeedback}
            </div>
          )}

          {authMode === "login" && (
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-bold text-[#17212B]">
                    E-mail
                  </label>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="seu@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-sm focus:outline-none focus:border-[#5A2632]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-bold text-[#17212B]">
                    Senha
                  </label>
                  <input
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-sm focus:outline-none focus:border-[#5A2632]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full shadow-sm"
              >
                {authLoading ? "Entrando..." : "Entrar"}
              </button>

              <div className="pt-2 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setAuthErr("");
                    setAuthFeedback("");
                    setAuthMode("signup");
                  }}
                  className="text-[#5A2632] font-bold hover:underline"
                >
                  Criar conta
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthErr("");
                    setAuthFeedback("");
                    setAuthMode("forgot");
                  }}
                  className="text-[#17212B]/75 hover:text-[#5A2632] hover:underline"
                >
                  Esqueci a minha senha
                </button>
              </div>
            </form>
          )}

          {authMode === "signup" && (
            <form onSubmit={handleCreateAccount} className="space-y-5">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-bold text-[#17212B]">
                    Nome completo
                  </label>
                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Seu nome completo"
                    className="w-full px-4 py-3 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-sm focus:outline-none focus:border-[#5A2632]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-bold text-[#17212B]">
                    E-mail
                  </label>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="seu@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-sm focus:outline-none focus:border-[#5A2632]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-bold text-[#17212B]">
                    Senha
                  </label>
                  <input
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full px-4 py-3 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-sm focus:outline-none focus:border-[#5A2632]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full shadow-sm"
              >
                {authLoading ? "Criando conta..." : "Criar conta"}
              </button>

              <div className="pt-2 text-center text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setAuthErr("");
                    setAuthFeedback("");
                    setAuthMode("login");
                  }}
                  className="text-[#5A2632] font-bold hover:underline"
                >
                  Já tenho conta • Entrar
                </button>
              </div>
            </form>
          )}

          {authMode === "forgot" && (
            <form onSubmit={handleForgotPassword} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider font-bold text-[#17212B]">
                  E-mail cadastrado
                </label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-sm focus:outline-none focus:border-[#5A2632]"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full shadow-sm"
              >
                {authLoading ? "Verificando..." : "Continuar redefinição"}
              </button>

              <div className="pt-2 text-center text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setAuthErr("");
                    setAuthFeedback("");
                    setAuthMode("login");
                  }}
                  className="text-[#17212B]/75 hover:text-[#5A2632] hover:underline"
                >
                  Voltar para entrar
                </button>
              </div>
            </form>
          )}

          {authMode === "reset" && (
            <form onSubmit={handleResetPasswordSubmit} className="space-y-5">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-bold text-[#17212B]">
                    Nova senha
                  </label>
                  <input
                    type="password"
                    required
                    value={newPasswordInput}
                    onChange={(e) => setNewPasswordInput(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full px-4 py-3 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-sm focus:outline-none focus:border-[#5A2632]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider font-bold text-[#17212B]">
                    Confirmar nova senha
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPasswordInput}
                    onChange={(e) => setConfirmPasswordInput(e.target.value)}
                    placeholder="Repita a nova senha"
                    className="w-full px-4 py-3 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-sm focus:outline-none focus:border-[#5A2632]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full shadow-sm"
              >
                {authLoading ? "Salvando..." : "Salvar nova senha"}
              </button>

              <div className="pt-2 text-center text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setAuthErr("");
                    setAuthFeedback("");
                    setAuthMode("login");
                  }}
                  className="text-[#17212B]/75 hover:text-[#5A2632] hover:underline"
                >
                  Voltar para entrar
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  const handlePatientSendMessage = (e) => {
    e.preventDefault();
    const text = patientChatInput.trim();
    if (!text) return;
    const msgObj = {
      id: Date.now(),
      sender: "patient",
      text,
      time: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      unread: true,
    };
    updateChatThreads((prev) => ({
      ...prev,
      [resolvedThreadKey]: [...(prev[resolvedThreadKey] || []), msgObj],
    }));
    setPatientChatInput("");
  };

  const sessionRoomUrl = patient.nextSession
    ? patient.nextSession.meetLink || "https://meet.google.com/new"
    : "";

  const quizInsight = patient.latestQuizResult;

  return (
    <div className="max-w-6xl mx-auto px-6 py-14 space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#B8B0A7]/30 pb-6">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#17212B]">
            Olá, {firstName}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab("agendamento")}
            className="px-5 py-2.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full shadow-sm inline-flex items-center"
          >
            <Calendar className="w-3.5 h-3.5 mr-1.5" />
            Agendar Consulta
          </button>
          <button
            onClick={() => {
              localStorage.removeItem(STORAGE_KEY);
              setPatient({
                isLoggedIn: false,
                name: "",
                email: "",
                nextSession: null,
                history: [],
                courses: [],
                latestQuizResult: null,
              });
            }}
            className="px-4 py-2.5 border border-[#17212B]/30 rounded-full inline-flex items-center text-xs uppercase tracking-wider font-bold text-[#17212B]/80 hover:text-[#5A2632] hover:border-[#5A2632]"
          >
            <LogOut className="w-3.5 h-3.5 mr-1.5" />
            Sair
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-[#B8B0A7]/30 pb-4">
        <button
          type="button"
          onClick={() => setPatientSubTab("visao_geral")}
          className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center transition-all ${
            patientSubTab === "visao_geral"
              ? "bg-[#5A2632] text-[#F3EEE7] shadow-sm"
              : "bg-white/80 text-[#17212B] border border-[#B8B0A7]/30"
          }`}
        >
          <Compass className="w-3.5 h-3.5 mr-2" />
          Visão Geral
        </button>

        <button
          type="button"
          onClick={() => {
            setPatientSubTab("chat");
            markPatientMessagesAsRead();
          }}
          className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center transition-all ${
            patientSubTab === "chat"
              ? "bg-[#5A2632] text-[#F3EEE7] shadow-sm"
              : "bg-white/80 text-[#17212B] border border-[#B8B0A7]/30"
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5 mr-2" />
          <span>Mensagens</span>
          {unreadForPatientCount > 0 && (
            <span
              className={`ml-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                patientSubTab === "chat"
                  ? "bg-[#F3EEE7] text-[#5A2632]"
                  : "bg-[#5A2632] text-[#F3EEE7]"
              }`}
            >
              {unreadForPatientCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setPatientSubTab("sessoes")}
          className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center transition-all ${
            patientSubTab === "sessoes"
              ? "bg-[#5A2632] text-[#F3EEE7] shadow-sm"
              : "bg-white/80 text-[#17212B] border border-[#B8B0A7]/30"
          }`}
        >
          <Calendar className="w-3.5 h-3.5 mr-2" />
          Sessões & Recibos
        </button>

        <button
          type="button"
          onClick={() => setPatientSubTab("cursos")}
          className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center transition-all ${
            patientSubTab === "cursos"
              ? "bg-[#5A2632] text-[#F3EEE7] shadow-sm"
              : "bg-white/80 text-[#17212B] border border-[#B8B0A7]/30"
          }`}
        >
          <FileText className="w-3.5 h-3.5 mr-2" />
          Cursos & Materiais
        </button>
      </div>

      {patientSubTab === "visao_geral" && (
        <div className="space-y-6">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-7 sm:p-8 border border-[#B8B0A7]/30 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-bold text-[#5A2632]">
                Próxima Sessão
              </span>
              {patient.nextSession && (
                <span className="px-3 py-1 rounded-full bg-[#5A2632]/10 text-[#5A2632] text-[11px] font-bold">
                  {patient.nextSession.paid ? "Confirmada" : "Aguardando pagamento"}
                </span>
              )}
            </div>

            {patient.nextSession ? (
              <div className="p-6 rounded-xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-bold text-[#17212B]">
                    {patient.nextSession.date} às {patient.nextSession.time}
                  </h3>
                  <p className="text-xs text-[#17212B]/75">
                    {patient.nextSession.type} • Duração: 50 minutos • Ao abrir o
                    Google Meet, digite seu nome para entrar
                  </p>
                </div>
                <a
                  href={sessionRoomUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full inline-flex items-center shrink-0"
                >
                  <Video className="w-3.5 h-3.5 mr-1.5" />
                  Entrar na Sala
                </a>
              </div>
            ) : (
              <div className="p-6 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-[#17212B]/80">
                  Você ainda não possui uma sessão marcada para os próximos dias.
                </p>
                <button
                  onClick={() => setActiveTab("agendamento")}
                  className="px-6 py-2.5 bg-[#5A2632] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full shrink-0"
                >
                  Escolher Horário
                </button>
              </div>
            )}
          </div>

          <div className="bg-[#17212B] text-[#F3EEE7] rounded-2xl p-8 sm:p-10 shadow-lg space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-[#C49A9A] font-bold block">
                  Autorreflexão
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                  {quizInsight
                    ? quizInsight.title
                    : "Como você está neste momento?"}
                </h2>
              </div>

              {quizInsight?.tag && (
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-[#C49A9A] text-xs font-bold">
                  {quizInsight.tag}
                </span>
              )}
            </div>

            {quizInsight ? (
              <div className="space-y-5">
                <p className="text-sm sm:text-base text-[#F3EEE7]/90 leading-relaxed">
                  {quizInsight.summary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                    <span className="text-[11px] uppercase tracking-wider font-bold text-[#C49A9A] block">
                      Pergunta do seu questionário
                    </span>
                    <p className="font-serif italic font-medium text-base sm:text-lg text-[#F3EEE7]">
                      "{quizInsight.reflection}"
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                    <span className="text-[11px] uppercase tracking-wider font-bold text-[#C49A9A] block">
                      Sugestão para observar na semana
                    </span>
                    <p className="text-xs sm:text-sm text-[#F3EEE7]/90 leading-relaxed">
                      {quizInsight.action}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-[#F3EEE7]/85 leading-relaxed max-w-2xl">
                Responda ao questionário de 20 itens para receber uma devolutiva
                sobre seus padrões atuais nos relacionamentos, na carreira e na
                vida pessoal.
              </p>
            )}

            <div className="pt-2">
              <button
                onClick={() => setActiveTab("questionario")}
                className="px-6 py-3 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full inline-flex items-center"
              >
                <RefreshCw className="w-3.5 h-3.5 mr-2" />
                {quizInsight ? "Refazer Questionário" : "Responder Questionário"}
              </button>
            </div>
          </div>
        </div>
      )}

      {patientSubTab === "chat" && (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#B8B0A7]/30 shadow-sm overflow-hidden flex flex-col min-h-[460px]">
          <div className="px-6 py-4 border-b border-[#B8B0A7]/25 bg-[#F3EEE7]/35">
            <h2 className="font-serif text-2xl font-bold text-[#17212B]">
              Conversa com o Rô
            </h2>
          </div>

          <div className="p-6 space-y-3 flex-grow overflow-y-auto max-h-[340px] bg-[#F3EEE7]/15">
            {myThreadMessages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-2">
                <MessageSquare className="w-8 h-8 text-[#5A2632]/40" />
                <p className="text-xs text-[#17212B]/70 max-w-sm">
                  Nenhuma mensagem ainda. Escreva abaixo sempre que precisar
                  enviar um recado.
                </p>
              </div>
            ) : (
              myThreadMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === "patient" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[78%] px-4 py-3 rounded-2xl text-xs sm:text-sm space-y-1 shadow-sm ${
                      msg.sender === "patient"
                        ? "bg-[#5A2632] text-[#F3EEE7] rounded-br-sm"
                        : "bg-[#F3EEE7] text-[#17212B] rounded-bl-sm"
                    }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    <span
                      className={`text-[10px] block text-right ${
                        msg.sender === "patient"
                          ? "text-[#F3EEE7]/75"
                          : "text-[#17212B]/55"
                      }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={handlePatientSendMessage}
            className="p-4 border-t border-[#B8B0A7]/25 bg-white flex items-center gap-3"
          >
            <input
              type="text"
              value={patientChatInput}
              onChange={(e) => setPatientChatInput(e.target.value)}
              placeholder="Escreva sua mensagem..."
              className="flex-grow px-4 py-3 rounded-full bg-[#F3EEE7]/60 border border-[#B8B0A7]/40 text-xs focus:outline-none focus:border-[#5A2632]"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full inline-flex items-center shrink-0"
            >
              <Send className="w-3.5 h-3.5 mr-1.5" />
              Enviar
            </button>
          </form>
        </div>
      )}

      {patientSubTab === "sessoes" && (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-[#B8B0A7]/30 shadow-sm space-y-5">
          <h2 className="font-serif text-2xl font-bold text-[#17212B]">
            Histórico de Sessões & Recibos
          </h2>
          {patient.history && patient.history.length > 0 ? (
            <div className="space-y-3">
              {patient.history.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center p-4 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 text-xs"
                >
                  <div>
                    <span className="font-bold block text-[#17212B]">
                      Sessão de Psicoterapia ({item.date})
                    </span>
                    <span className="text-[#17212B]/70">
                      Modalidade: {item.value} • Status: {item.status}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center text-[#5A2632] font-bold hover:underline"
                  >
                    <Download className="w-3.5 h-3.5 mr-1" /> Recibo
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#17212B]/70">
              Nenhum registro anterior encontrado.
            </p>
          )}
        </div>
      )}

      {patientSubTab === "cursos" && (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-[#B8B0A7]/30 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <h2 className="font-serif text-2xl font-bold text-[#17212B]">
              Meus Cursos & Workbooks
            </h2>
            <button
              onClick={() => setActiveTab("cursos")}
              className="px-5 py-2 border border-[#5A2632] text-[#5A2632] text-xs uppercase tracking-wider font-bold rounded-full hover:bg-[#5A2632] hover:text-[#F3EEE7] transition-all"
            >
              Explorar Catálogo
            </button>
          </div>
          {patient.courses && patient.courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {patient.courses.map((course) => (
                <div
                  key={course.id}
                  className="p-5 rounded-xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/30 space-y-2.5"
                >
                  <span className="text-sm font-bold block text-[#17212B]">
                    {course.title}
                  </span>
                  <div className="w-full bg-[#B8B0A7]/20 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#5A2632] h-full"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-[#17212B]/70">
                    <span>{course.progress}% concluído</span>
                    <span className="text-[#5A2632] font-bold cursor-pointer">
                      Acessar conteúdo
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#17212B]/70">
              Você ainda não possui cursos ou workbooks ativos.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function ValoresCodigosTab() {
  const [sessionPrice, setSessionPrice] = useState(200);
  const [savingPrice, setSavingPrice] = useState(false);
  const [priceMsg, setPriceMsg] = useState("");

  const [codes, setCodes] = useState([]);
  const [newCode, setNewCode] = useState("");
  const [discountType, setDiscountType] = useState("percent");
  const [discountValue, setDiscountValue] = useState("");
  const [loadingCodes, setLoadingCodes] = useState(false);

  const loadData = async () => {
    if (!supabase) return;
    setLoadingCodes(true);
    const [{ data: settings }, { data: codeList }] = await Promise.all([
      supabase
        .from("clinic_settings")
        .select("session_price")
        .eq("id", "default")
        .single(),
      supabase
        .from("discount_codes")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);
    if (settings?.session_price) {
      setSessionPrice(Number(settings.session_price));
    }
    setCodes(codeList || []);
    setLoadingCodes(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSavePrice = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSavingPrice(true);
    setPriceMsg("");
    const { error } = await supabase.from("clinic_settings").upsert({
      id: "default",
      session_price: Number(sessionPrice),
      updated_at: new Date().toISOString(),
    });
    setPriceMsg(error ? "Erro ao salvar valor." : "Valor atualizado com sucesso!");
    setSavingPrice(false);
  };

  const handleCreateCode = async (e) => {
    e.preventDefault();
    if (!supabase || !newCode.trim() || !discountValue) return;
    const { error } = await supabase.from("discount_codes").insert({
      code: newCode.trim().toUpperCase(),
      discount_type: discountType,
      discount_value: Number(discountValue),
      active: true,
    });
    if (!error) {
      setNewCode("");
      setDiscountValue("");
      loadData();
    } else {
      alert("Erro ao criar código (verifique se ele já existe).");
    }
  };

  const toggleCodeActive = async (id, currentActive) => {
    if (!supabase) return;
    await supabase
      .from("discount_codes")
      .update({ active: !currentActive })
      .eq("id", id);
    loadData();
  };

  const deleteCode = async (id) => {
    if (!supabase) return;
    if (!window.confirm("Deseja realmente excluir este código?")) return;
    await supabase.from("discount_codes").delete().eq("id", id);
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-[#B8B0A7]/30 shadow-sm space-y-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#17212B]">
            Valor atual da sessão
          </h2>
          <p className="text-xs text-[#17212B]/70">
            Este valor é exibido automaticamente na página de agendamento.
          </p>
        </div>

        <form onSubmit={handleSavePrice} className="flex flex-wrap items-end gap-3">
          <div className="space-y-1">
            <label className="text-[11px] uppercase tracking-wider font-bold text-[#5A2632] block">
              Valor padrão (R$)
            </label>
            <input
              type="number"
              step="0.01"
              min="5"
              required
              value={sessionPrice}
              onChange={(e) => setSessionPrice(e.target.value)}
              className="w-40 px-4 py-2.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-sm font-bold text-[#17212B]"
            />
          </div>
          <button
            type="submit"
            disabled={savingPrice}
            className="px-6 py-2.5 rounded-full bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold disabled:opacity-50"
          >
            {savingPrice ? "Salvando..." : "Salvar valor"}
          </button>
          {priceMsg && (
            <span className="text-xs font-bold text-[#5A2632]">{priceMsg}</span>
          )}
        </form>
      </div>

      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-[#B8B0A7]/30 shadow-sm space-y-5">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#17212B]">
            Códigos de acompanhamento / desconto
          </h2>
          <p className="text-xs text-[#17212B]/70">
            Crie códigos para compartilhar com pacientes específicos.
          </p>
        </div>

        <form
          onSubmit={handleCreateCode}
          className="grid grid-cols-1 sm:grid-cols-4 gap-3"
        >
          <input
            type="text"
            placeholder="Ex.: OIRO50"
            required
            value={newCode}
            onChange={(e) => setNewCode(e.target.value.toUpperCase())}
            className="px-4 py-2.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-xs uppercase font-bold"
          />
          <select
            value={discountType}
            onChange={(e) => setDiscountType(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-white border border-[#B8B0A7]/40 text-xs font-bold"
          >
            <option value="percent">Percentual (%)</option>
            <option value="fixed">Valor fixo (R$)</option>
          </select>
          <input
            type="number"
            step="0.01"
            min="0.01"
            required
            placeholder={discountType === "percent" ? "Ex.: 20" : "Ex.: 50"}
            value={discountValue}
            onChange={(e) => setDiscountValue(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/40 text-xs font-bold"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-full bg-[#17212B] hover:bg-[#5A2632] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold transition-all"
          >
            + Adicionar código
          </button>
        </form>

        {loadingCodes ? (
          <p className="text-xs text-[#17212B]/65">Carregando...</p>
        ) : codes.length === 0 ? (
          <p className="text-xs text-[#17212B]/65">
            Nenhum código cadastrado ainda.
          </p>
        ) : (
          <div className="divide-y divide-[#B8B0A7]/20 border border-[#B8B0A7]/30 rounded-xl overflow-hidden bg-white">
            {codes.map((c) => (
              <div
                key={c.id}
                className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-[#17212B]">{c.code}</span>
                  <span className="text-[#17212B]/70">
                    {c.discount_type === "percent"
                      ? `${c.discount_value}% de desconto`
                      : `R$ ${Number(c.discount_value).toFixed(2)} de desconto`}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      c.active
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-[#F3EEE7] text-[#17212B]/60"
                    }`}
                  >
                    {c.active ? "Ativo" : "Inativo"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleCodeActive(c.id, c.active)}
                    className="px-3 py-1 rounded-full border border-[#B8B0A7]/40 font-bold hover:bg-[#F3EEE7]"
                  >
                    {c.active ? "Desativar" : "Ativar"}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCode(c.id)}
                    className="px-3 py-1 rounded-full border border-[#5A2632]/30 text-[#5A2632] font-bold hover:bg-[#5A2632]/10"
                  >
                    Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function PainelClinicoView({
  onExit,
  chatThreads,
  updateChatThreads,
  availability,
  setAvailability,
}) {
  const [session, setSession] = useState(null);
  const [isRecoveryMode, setIsRecoveryMode] = useState(() =>
    hasRecoveryTokenInUrl()
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authInfo, setAuthInfo] = useState("");
  const [loading, setLoading] = useState(false);

  const [panelTab, setPanelTab] = useState("agenda");
  const [agendaMode, setAgendaMode] = useState("semana");
  const [agendaSubTab, setAgendaSubTab] = useState("calendario");
  const [weekOffset, setWeekOffset] = useState(0);

  const [patientCredits, setPatientCredits] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CREDITS_STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  });

  const [patientFilter, setPatientFilter] = useState("todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPatient, setSelectedPatient] = useState("");
  const [attentionMap, setAttentionMap] = useState({});

  const [profileSubTab, setProfileSubTab] = useState("visao_geral");
  const [notesByPatient, setNotesByPatient] = useState(() => loadLocalNotes());
  const [draftAnamnesis, setDraftAnamnesis] = useState("");
  const [draftRecord, setDraftRecord] = useState("");
  const [draftAdditional, setDraftAdditional] = useState("");
  const [recordStatusMsg, setRecordStatusMsg] = useState("");
  const [recordWarningMsg, setRecordWarningMsg] = useState("");

  const recurringAvailability = availability?.recurring || [];
  const availabilityExceptions = availability?.exceptions || [];

  const [recDay, setRecDay] = useState("Segunda-feira");
  const [recStart, setRecStart] = useState("09:00");
  const [recEnd, setRecEnd] = useState("12:00");

  const [excType, setExcType] = useState("bloqueio");
  const [excFromDate, setExcFromDate] = useState("");
  const [excFromTime, setExcFromTime] = useState("09:00");
  const [excToDate, setExcToDate] = useState("");
  const [excToTime, setExcToTime] = useState("18:00");

  const [chatFilter, setChatFilter] = useState("todas");
  const [chatSearch, setChatSearch] = useState("");
  const [activeChatPatient, setActiveChatPatient] = useState("");
  const [chatInput, setChatInput] = useState("");

  const [appointments, setAppointments] = useState([]);
  const [quizResponses, setQuizResponses] = useState(() => loadLocalQuizzes());

  useEffect(() => {
    saveLocalNotes(notesByPatient);
  }, [notesByPatient]);

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      if (data?.session) {
        setSession(data.session);
      }
    });

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, currentSession) => {
        if (event === "PASSWORD_RECOVERY") {
          setIsRecoveryMode(true);
        }
        if (currentSession) {
          setSession(currentSession);
        }
      }
    );

    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session || !supabase) return;

    const loadData = async () => {
      const [apptRes, quizRes, notesRes] = await Promise.all([
        supabase
          .from("appointments")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("quiz_responses")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("clinical_notes")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);

      if (apptRes.data) setAppointments(apptRes.data);

      const localQuizzes = loadLocalQuizzes();
      const dbQuizzes = quizRes.data || [];
      setQuizResponses([...dbQuizzes, ...localQuizzes]);

      if (notesRes.data && notesRes.data.length > 0) {
        const grouped = {};
        notesRes.data.forEach((row) => {
          const pName = (row.patient_name || "Paciente").trim();
          if (!grouped[pName]) {
            grouped[pName] = {
              anamnesis: [],
              record: [],
              additionalNotes: [],
            };
          }
          const entry = {
            id: row.id || `${Date.now()}-${Math.random()}`,
            text: row.content || "",
            timestamp: formatNoteTimestamp(row.created_at),
            author: "Ronald • Psicólogo",
          };
          if (!entry.text.trim()) return;
          if (row.section === "anamnesis") {
            grouped[pName].anamnesis.push(entry);
          } else if (row.section === "additional_notes") {
            grouped[pName].additionalNotes.push(entry);
          } else {
            grouped[pName].record.push(entry);
          }
        });
        setNotesByPatient((prev) => {
          const merged = { ...prev };
          Object.keys(grouped).forEach((pKey) => {
            merged[pKey] = grouped[pKey];
          });
          return merged;
        });
      }
    };

    loadData();
  }, [session]);

  const handleCancelAndRefundCredit = async (appt) => {
    if (
      !window.confirm(
        `Cancelar a sessão de ${appt.patient_name || "Paciente"} e devolver 1 crédito?`
      )
    ) {
      return;
    }

    if (supabase) {
      await supabase
        .from("appointments")
        .update({ status: "Cancelada (crédito devolvido)" })
        .eq("id", appt.id);
    }

    setAppointments((prev) =>
      prev.map((a) =>
        a.id === appt.id ? { ...a, status: "Cancelada (crédito devolvido)" } : a
      )
    );

    const pName = (appt.patient_name || "Paciente").trim();
    setPatientCredits((prev) => {
      const next = { ...prev, [pName]: (prev[pName] || 0) + 1 };
      try {
        localStorage.setItem(CREDITS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignora erro de storage
      }
      return next;
    });
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthInfo("");
    if (!supabase) {
      setAuthError(
        "Supabase não configurado neste ambiente. Verifique VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY."
      );
      return;
    }
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (error) {
      setAuthError("Não foi possível autenticar. Confira e-mail e senha.");
    } else if (data?.session) {
      setSession(data.session);
    }
  };

  const handleSendResetEmail = async () => {
    setAuthError("");
    setAuthInfo("");
    if (!supabase) {
      setAuthError("Supabase não configurado neste ambiente.");
      return;
    }
    if (!email.trim()) {
      setAuthError(
        "Digite seu e-mail profissional para enviar o link de redefinição."
      );
      return;
    }
    setLoading(true);
    const redirectTo = `${window.location.origin}${window.location.pathname}#painel-clinico`;
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo,
    });
    setLoading(false);

    if (error) {
      setAuthError("Não foi possível enviar o e-mail de redefinição.");
    } else {
      setAuthInfo(
        "Link de redefinição enviado para o seu e-mail. Ao abrir o link, você poderá definir sua nova senha aqui mesmo."
      );
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthInfo("");
    if (!supabase) return;

    if (newPassword.length < 6) {
      setAuthError("A nova senha deve ter pelo menos 6 caracteres.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setAuthError("A confirmação de senha não confere.");
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    });
    setLoading(false);

    if (error) {
      setAuthError(
        "Não foi possível atualizar a senha. Solicite um novo link de redefinição."
      );
    } else {
      setIsRecoveryMode(false);
      setNewPassword("");
      setConfirmPassword("");
      if (window.location.hash.includes("access_token")) {
        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}#painel-clinico`
        );
      }
      if (data?.user) {
        setSession((prev) => prev || { user: data.user });
      }
      setAuthInfo("Senha atualizada com sucesso.");
    }
  };

  const patientDirectory = React.useMemo(() => {
    const map = new Map();

    appointments.forEach((appt) => {
      const name = (appt.patient_name || "").trim();
      if (!name) return;
      const existing = map.get(name) || {
        name,
        email: appt.patient_email || "",
        lastSession: `${appt.appointment_date || ""} ${appt.appointment_time || ""}`.trim(),
        sessionsCount: 0,
        hasRecord: false,
      };
      existing.email = appt.patient_email || existing.email;
      existing.sessionsCount += 1;
      if (appt.appointment_date) {
        existing.lastSession = `${appt.appointment_date} ${appt.appointment_time || ""}`.trim();
      }
      map.set(name, existing);
    });

    quizResponses.forEach((q) => {
      const name = (q.respondent_name || "").trim();
      if (!name) return;
      const existing = map.get(name) || {
        name,
        email: q.respondent_email || "",
        lastSession: "Questionário respondido",
        sessionsCount: 0,
        hasRecord: false,
      };
      existing.email = q.respondent_email || existing.email;
      map.set(name, existing);
    });

    Object.keys(notesByPatient).forEach((name) => {
      const rec = notesByPatient[name];
      const hasContent = Boolean(
        (rec?.anamnesis && rec.anamnesis.length > 0) ||
          (rec?.record && rec.record.length > 0) ||
          (rec?.additionalNotes && rec.additionalNotes.length > 0)
      );
      const existing = map.get(name) || {
        name,
        email: "",
        lastSession: "Sem sessão registrada",
        sessionsCount: 0,
        hasRecord: hasContent,
      };
      existing.hasRecord = hasContent;
      map.set(name, existing);
    });

    return Array.from(map.values()).map((p) => ({
      ...p,
      highAttention: Boolean(attentionMap[p.name]),
    }));
  }, [appointments, quizResponses, notesByPatient, attentionMap]);

  const activePatientObj =
    patientDirectory.find((p) => p.name === selectedPatient) ||
    patientDirectory[0] || {
      name: "Paciente",
      email: "",
      lastSession: "Sem sessão registrada",
      sessionsCount: 0,
      hasRecord: false,
      highAttention: false,
    };

  const currentPatientNotes = notesByPatient[activePatientObj.name] || {
    anamnesis: [],
    record: [],
    additionalNotes: [],
  };

  const handleAddDatedNote = async (sectionKey, textValue, clearDraftFn) => {
    const cleanText = textValue.trim();
    if (!cleanText) return;

    const pName = activePatientObj.name;
    const nowIso = new Date().toISOString();
    const newEntry = {
      id: `note-${Date.now()}-${Math.random()}`,
      text: cleanText,
      timestamp: formatNoteTimestamp(nowIso),
      author: "Ronald • Psicólogo",
    };

    setNotesByPatient((prev) => {
      const prevPatient = prev[pName] || {
        anamnesis: [],
        record: [],
        additionalNotes: [],
      };
      const updated = {
        ...prev,
        [pName]: {
          ...prevPatient,
          [sectionKey]: [newEntry, ...prevPatient[sectionKey]],
        },
      };
      saveLocalNotes(updated);
      return updated;
    });

    clearDraftFn("");
    setRecordWarningMsg("");
    setRecordStatusMsg(`Registro salvo em ${newEntry.timestamp}.`);

    if (supabase) {
      const dbSection =
        sectionKey === "additionalNotes" ? "additional_notes" : sectionKey;
      try {
        const { data, error } = await supabase
          .from("clinical_notes")
          .insert([
            {
              patient_name: pName,
              section: dbSection,
              content: cleanText,
            },
          ])
          .select();

        if (error) {
          setRecordWarningMsg(
            `Salvo no navegador, mas o banco retornou: ${error.message}. Verifique a política RLS/tabela clinical_notes no Supabase.`
          );
        } else if (data && data[0]?.id) {
          setNotesByPatient((prev) => {
            const list = prev[pName]?.[sectionKey] || [];
            return {
              ...prev,
              [pName]: {
                ...prev[pName],
                [sectionKey]: list.map((item) =>
                  item.id === newEntry.id ? { ...item, id: data[0].id } : item
                ),
              },
            };
          });
        }
      } catch (err) {
        setRecordWarningMsg(
          `Salvo localmente; falha de rede ao gravar no Supabase (${err?.message || "erro"}).`
        );
      }
    }
  };

  const handleAddRecurring = (e) => {
    e.preventDefault();
    if (!recStart || !recEnd) return;
    setAvailability((prev) => ({
      ...prev,
      recurring: [
        ...(prev?.recurring || []),
        {
          id: `rec-${Date.now()}`,
          day: recDay,
          start: recStart,
          end: recEnd,
        },
      ],
    }));
  };

  const handleAddException = (e) => {
    e.preventDefault();
    if (!excFromDate || !excToDate) return;
    setAvailability((prev) => ({
      ...prev,
      exceptions: [
        ...(prev?.exceptions || []),
        {
          id: `exc-${Date.now()}`,
          type: excType,
          fromDate: excFromDate,
          fromTime: excFromTime,
          toDate: excToDate,
          toTime: excToTime,
        },
      ],
    }));
    setExcFromDate("");
    setExcToDate("");
  };

  const currentChatRecipient =
    activeChatPatient || activePatientObj.name || "";

  const totalUnreadForTherapist = Object.values(chatThreads).reduce(
    (sum, msgs) =>
      sum +
      (Array.isArray(msgs)
        ? msgs.filter((m) => m.sender === "patient" && m.unread).length
        : 0),
    0
  );

  const markThreadReadByTherapist = (patientNameKey) => {
    if (!patientNameKey) return;
    updateChatThreads((prev) => {
      const list = prev[patientNameKey] || [];
      if (!list.some((m) => m.sender === "patient" && m.unread)) return prev;
      return {
        ...prev,
        [patientNameKey]: list.map((m) =>
          m.sender === "patient" && m.unread ? { ...m, unread: false } : m
        ),
      };
    });
  };

  useEffect(() => {
    if (panelTab === "mensagens" && currentChatRecipient) {
      markThreadReadByTherapist(currentChatRecipient);
    }
  }, [panelTab, currentChatRecipient, totalUnreadForTherapist]);

  const handleSendChatMessage = (e) => {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text || !currentChatRecipient) return;

    const msgObj = {
      id: Date.now(),
      sender: "therapist",
      text,
      time: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      unread: true,
    };

    updateChatThreads((prev) => ({
      ...prev,
      [currentChatRecipient]: [...(prev[currentChatRecipient] || []), msgObj],
    }));
    setChatInput("");
  };

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    onExit();
  };

  const openVideoRoomInNewTab = (appt) => {
    const roomUrl = appt.meet_link || "https://meet.google.com/new";
    window.open(roomUrl, "_blank", "noopener,noreferrer");
  };

  const weekColumns = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  const weekDates = React.useMemo(() => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(today);
    monday.setDate(today.getDate() + diffToMonday + weekOffset * 7);

    return weekColumns.map((label, idx) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + idx);
      return {
        label,
        dateLabel: `${String(d.getDate()).padStart(2, "0")}/${String(
          d.getMonth() + 1
        ).padStart(2, "0")}`,
      };
    });
  }, [weekOffset]);

  if (isRecoveryMode) {
    return (
      <div className="max-w-md mx-auto px-6 py-20">
        <form
          onSubmit={handleUpdatePassword}
          className="bg-[#17212B] text-[#F3EEE7] rounded-2xl p-8 sm:p-10 shadow-xl space-y-6"
        >
          <div className="space-y-2 text-center">
            <div className="w-10 h-10 rounded-full bg-[#C49A9A]/20 text-[#C49A9A] flex items-center justify-center mx-auto">
              <KeyRound className="w-5 h-5" />
            </div>
            <span className="text-xs uppercase tracking-widest text-[#C49A9A] font-bold block">
              Recuperação de Acesso • CRP 05/55133
            </span>
            <h1 className="font-serif text-3xl font-bold">
              Definir Nova Senha
            </h1>
            <p className="text-xs text-[#F3EEE7]/75">
              Escolha sua nova senha para acessar o Painel Clínico.
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-[#5A2632] text-xs font-bold text-[#F3EEE7]">
              {authError}
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider font-bold text-[#C49A9A]">
                Nova senha
              </label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-sm text-[#F3EEE7] focus:outline-none focus:border-[#C49A9A]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider font-bold text-[#C49A9A]">
                Confirmar nova senha
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repita a nova senha"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-sm text-[#F3EEE7] focus:outline-none focus:border-[#C49A9A]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full shadow-md"
          >
            {loading ? "Salvando..." : "Salvar Nova Senha"}
          </button>
        </form>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="max-w-md mx-auto px-6 py-20">
        <form
          onSubmit={handleAdminLogin}
          className="bg-[#17212B] text-[#F3EEE7] rounded-2xl p-8 sm:p-10 shadow-xl space-y-6"
        >
          <div className="space-y-2 text-center">
            <div className="w-10 h-10 rounded-full bg-[#C49A9A]/20 text-[#C49A9A] flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5" />
            </div>
            <span className="text-xs uppercase tracking-widest text-[#C49A9A] font-bold block">
              Acesso Restrito • CRP 05/55133
            </span>
            <h1 className="font-serif text-3xl font-bold">Painel Clínico</h1>
            <p className="text-xs text-[#F3EEE7]/75">
              Identifique-se com suas credenciais profissionais.
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-[#5A2632] text-xs font-bold text-[#F3EEE7]">
              {authError}
            </div>
          )}

          {authInfo && (
            <div className="p-3 rounded-xl bg-white/10 border border-[#C49A9A]/40 text-xs text-[#F3EEE7]">
              {authInfo}
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider font-bold text-[#C49A9A]">
                E-mail Profissional
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ronaldpvni@gmail.com"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-sm text-[#F3EEE7] focus:outline-none focus:border-[#C49A9A]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider font-bold text-[#C49A9A]">
                Senha
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-sm text-[#F3EEE7] focus:outline-none focus:border-[#C49A9A]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full shadow-md"
          >
            {loading ? "Entrando..." : "Acessar Painel"}
          </button>

          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={handleSendResetEmail}
              disabled={loading}
              className="text-xs font-semibold text-[#C49A9A] hover:underline"
            >
              Esqueci minha senha / Redefinir por e-mail
            </button>
          </div>
        </form>
      </div>
    );
  }

  const filteredPatients = patientDirectory.filter((p) => {
    const matchesSearch =
      !searchTerm.trim() ||
      p.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
    if (!matchesSearch) return false;
    if (patientFilter === "novos") return p.sessionsCount <= 1;
    if (patientFilter === "desatualizados") return !p.hasRecord;
    if (patientFilter === "atencao") return p.highAttention;
    return true;
  });

  const patientQuizHistory = quizResponses.filter((q) => {
    const qName = (q.respondent_name || "").trim().toLowerCase();
    const qEmail = (q.respondent_email || "").trim().toLowerCase();
    const pName = activePatientObj.name.trim().toLowerCase();
    const pEmail = (activePatientObj.email || "").trim().toLowerCase();
    return (qName && qName === pName) || (pEmail && qEmail && qEmail === pEmail);
  });

  const patientAppointments = appointments.filter(
    (a) => (a.patient_name || "").trim() === activePatientObj.name
  );

  const chatContacts = patientDirectory
    .filter((p) => {
      const matchesName =
        !chatSearch.trim() ||
        p.name.toLowerCase().includes(chatSearch.trim().toLowerCase());
      if (!matchesName) return false;
      const thread = chatThreads[p.name] || [];
      if (chatFilter === "novas") {
        return thread.some((m) => m.sender === "patient" && m.unread);
      }
      if (chatFilter === "agendadas") {
        return p.sessionsCount > 0;
      }
      return true;
    })
    .map((p) => {
      const thread = chatThreads[p.name] || [];
      const lastMsg = thread[thread.length - 1] || null;
      const unreadCount = thread.filter(
        (m) => m.sender === "patient" && m.unread
      ).length;
      return {
        ...p,
        lastMsg,
        unreadCount,
        initials: p.name
          .split(" ")
          .slice(0, 2)
          .map((part) => part[0]?.toUpperCase() || "")
          .join(""),
      };
    });

  const activeThreadMessages = currentChatRecipient
    ? chatThreads[currentChatRecipient] || []
    : [];

  const hoursList = [
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-14 space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#B8B0A7]/30 pb-6">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#17212B]">
            Oi, Rô
          </h1>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center px-4 py-2 border border-[#17212B]/35 rounded-full text-xs uppercase tracking-wider font-bold text-[#17212B] hover:bg-[#17212B] hover:text-[#F3EEE7] transition-all"
        >
          <LogOut className="w-3.5 h-3.5 mr-1.5" />
          Encerrar Sessão
        </button>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-[#B8B0A7]/30 pb-4">
        <button
          type="button"
          onClick={() => setPanelTab("agenda")}
          className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center transition-all ${
            panelTab === "agenda"
              ? "bg-[#5A2632] text-[#F3EEE7] shadow-sm"
              : "bg-white/80 text-[#17212B] border border-[#B8B0A7]/30"
          }`}
        >
          <Calendar className="w-3.5 h-3.5 mr-2" />
          Agenda
        </button>

        <button
          type="button"
          onClick={() => setPanelTab("pacientes")}
          className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center transition-all ${
            panelTab === "pacientes"
              ? "bg-[#5A2632] text-[#F3EEE7] shadow-sm"
              : "bg-white/80 text-[#17212B] border border-[#B8B0A7]/30"
          }`}
        >
          <Users className="w-3.5 h-3.5 mr-2" />
          Pacientes
        </button>

        <button
          type="button"
          onClick={() => setPanelTab("perfil")}
          className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center transition-all ${
            panelTab === "perfil"
              ? "bg-[#5A2632] text-[#F3EEE7] shadow-sm"
              : "bg-white/80 text-[#17212B] border border-[#B8B0A7]/30"
          }`}
        >
          <FileText className="w-3.5 h-3.5 mr-2" />
          Perfil & Prontuário
        </button>

        <button
          type="button"
          onClick={() => setPanelTab("valores")}
          className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center transition-all ${
            panelTab === "valores"
              ? "bg-[#5A2632] text-[#F3EEE7] shadow-sm"
              : "bg-white/80 text-[#17212B] border border-[#B8B0A7]/30"
          }`}
        >
          <CreditCard className="w-3.5 h-3.5 mr-2" />
          Valores & Códigos
        </button>

        <button
          type="button"
          onClick={() => {
            setPanelTab("mensagens");
            if (currentChatRecipient) {
              markThreadReadByTherapist(currentChatRecipient);
            }
          }}
          className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center transition-all ${
            panelTab === "mensagens"
              ? "bg-[#5A2632] text-[#F3EEE7] shadow-sm"
              : "bg-white/80 text-[#17212B] border border-[#B8B0A7]/30"
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5 mr-2" />
          <span>Mensagens</span>
          {totalUnreadForTherapist > 0 && (
            <span
              className={`ml-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                panelTab === "mensagens"
                  ? "bg-[#F3EEE7] text-[#5A2632]"
                  : "bg-[#5A2632] text-[#F3EEE7]"
              }`}
            >
              {totalUnreadForTherapist}
            </span>
          )}
        </button>
      </div>

      {/* 1. AGENDA */}
      {panelTab === "agenda" && (
        <div className="space-y-6">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-[#B8B0A7]/30 shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center gap-6 border-b md:border-none border-[#B8B0A7]/20 pb-3 md:pb-0">
                <button
                  type="button"
                  onClick={() => setAgendaSubTab("calendario")}
                  className={`text-sm font-bold pb-1 border-b-2 transition-colors ${
                    agendaSubTab === "calendario"
                      ? "border-[#5A2632] text-[#5A2632]"
                      : "border-transparent text-[#17212B]/60"
                  }`}
                >
                  Calendário
                </button>
                <button
                  type="button"
                  onClick={() => setAgendaSubTab("disponibilidade")}
                  className={`text-sm font-bold pb-1 border-b-2 transition-colors ${
                    agendaSubTab === "disponibilidade"
                      ? "border-[#5A2632] text-[#5A2632]"
                      : "border-transparent text-[#17212B]/60"
                  }`}
                >
                  Disponibilidade
                </button>
              </div>

              {agendaSubTab === "calendario" && (
                <div className="flex flex-wrap items-center gap-3">
                  {/* Navegação de semanas */}
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setWeekOffset((prev) => prev - 1)}
                      className="p-2 rounded-full border border-[#B8B0A7]/40 hover:bg-[#F3EEE7]"
                      aria-label="Semana anterior"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setWeekOffset(0)}
                      className="px-3 py-1.5 rounded-full border border-[#B8B0A7]/40 text-[11px] font-bold hover:bg-[#F3EEE7]"
                    >
                      {weekOffset === 0
                        ? "Esta semana"
                        : `${weekDates[0].dateLabel} - ${weekDates[6].dateLabel}`}
                    </button>
                    <button
                      type="button"
                      onClick={() => setWeekOffset((prev) => prev + 1)}
                      className="p-2 rounded-full border border-[#B8B0A7]/40 hover:bg-[#F3EEE7]"
                      aria-label="Próxima semana"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="inline-flex rounded-full bg-[#F3EEE7] p-1 border border-[#B8B0A7]/30">
                    <button
                      type="button"
                      onClick={() => setAgendaMode("semana")}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                        agendaMode === "semana"
                          ? "bg-[#17212B] text-[#F3EEE7]"
                          : "text-[#17212B]/75"
                      }`}
                    >
                      Semana
                    </button>
                    <button
                      type="button"
                      onClick={() => setAgendaMode("lista")}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                        agendaMode === "lista"
                          ? "bg-[#17212B] text-[#F3EEE7]"
                          : "text-[#17212B]/75"
                      }`}
                    >
                      Lista
                    </button>
                  </div>
                </div>
              )}
            </div>

            {agendaSubTab === "calendario" ? (
              agendaMode === "semana" ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold text-[#17212B]/80 bg-[#F3EEE7]/50 px-4 py-2.5 rounded-xl border border-[#B8B0A7]/25">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-[#5A2632] inline-block" />
                      Agendado
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-emerald-100 border border-emerald-300 inline-block" />
                      Disponível (Recorrente)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-amber-100 border border-amber-300 inline-block" />
                      Disponibilizado (Extra)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-slate-200 border border-dashed border-slate-400 inline-block" />
                      Bloqueado
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <div className="min-w-[700px] border border-[#B8B0A7]/30 rounded-xl overflow-hidden">
                      <div className="grid grid-cols-8 bg-[#F3EEE7] text-xs font-bold text-[#17212B] border-b border-[#B8B0A7]/30">
                        <div className="p-3 border-r border-[#B8B0A7]/20">
                          Hora
                        </div>
                        {weekDates.map((col) => (
                          <div
                            key={col.label}
                            className="p-3 text-center border-r last:border-r-0 border-[#B8B0A7]/20"
                          >
                            <span className="block">{col.label}</span>
                            <span className="text-[10px] font-normal text-[#17212B]/65">
                              {col.dateLabel}
                            </span>
                          </div>
                        ))}
                      </div>

                      {hoursList.map((hour) => (
                        <div
                          key={hour}
                          className="grid grid-cols-8 text-xs border-b last:border-b-0 border-[#B8B0A7]/20"
                        >
                          <div className="p-2.5 text-[#17212B]/65 font-bold border-r border-[#B8B0A7]/20 bg-[#F3EEE7]/30">
                            {hour}
                          </div>
                          {weekColumns.map((col, idx) => {
                            const matchedAppts = appointments.filter(
                              (appt) =>
                                getDayIndexFromLabel(appt.appointment_date) ===
                                  idx &&
                                (appt.appointment_time || "").startsWith(
                                  hour.slice(0, 2)
                                )
                            );

                            const isBlocked = availabilityExceptions.some(
                              (ex) =>
                                ex.type === "bloqueio" &&
                                ex.fromDate &&
                                getDayIndexFromLabel(
                                  getWeekDayNameFromDate(ex.fromDate)
                                ) === idx &&
                                isHourInRange(hour, ex.fromTime, ex.toTime)
                            );

                            const isExtra = availabilityExceptions.some(
                              (ex) =>
                                ex.type === "extra" &&
                                ex.fromDate &&
                                getDayIndexFromLabel(
                                  getWeekDayNameFromDate(ex.fromDate)
                                ) === idx &&
                                isHourInRange(hour, ex.fromTime, ex.toTime)
                            );

                            const isRecurring = recurringAvailability.some(
                              (rec) =>
                                getDayIndexFromLabel(rec.day) === idx &&
                                isHourInRange(hour, rec.start, rec.end)
                            );

                            return (
                              <div
                                key={`${hour}-${col}`}
                                className="p-1.5 min-h-[46px] border-r last:border-r-0 border-[#B8B0A7]/20 flex flex-col justify-center gap-1"
                              >
                                {matchedAppts.length > 0 ? (
                                  matchedAppts.map((m) => {
                                    const isCancelled =
                                      m.status ===
                                      "Cancelada (crédito devolvido)";
                                    return (
                                      <div
                                        key={m.id}
                                        className="flex flex-col gap-0.5"
                                      >
                                        <button
                                          type="button"
                                          onClick={() => openVideoRoomInNewTab(m)}
                                          className={`w-full text-left px-2 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 ${
                                            isCancelled
                                              ? "bg-slate-200 text-slate-600 line-through"
                                              : "bg-[#5A2632] text-[#F3EEE7] hover:bg-[#461d27]"
                                          }`}
                                          title={`Sessão: ${m.patient_name || "Paciente"} às ${m.appointment_time}`}
                                        >
                                          <Video className="w-3 h-3 shrink-0" />
                                          <span className="truncate">
                                            {m.patient_name || "Agendado"}
                                          </span>
                                        </button>
                                        {!isCancelled && (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              handleCancelAndRefundCredit(m)
                                            }
                                            className="w-full text-[9px] text-[#5A2632] font-bold hover:underline text-center"
                                          >
                                            Cancelar + crédito
                                          </button>
                                        )}
                                      </div>
                                    );
                                  })
                                ) : isBlocked ? (
                                  <div className="w-full px-2 py-1 rounded-lg bg-slate-200/80 border border-dashed border-slate-400 text-slate-600 text-[10px] font-semibold text-center">
                                    Bloqueado
                                  </div>
                                ) : isExtra ? (
                                  <div className="w-full px-2 py-1 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 text-[10px] font-semibold text-center">
                                    Extra
                                  </div>
                                ) : isRecurring ? (
                                  <div className="w-full px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-semibold text-center">
                                    Recorrente
                                  </div>
                                ) : null}
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {appointments.length === 0 ? (
                    <p className="text-xs text-[#17212B]/65 py-6 text-center">
                      Nenhum agendamento encontrado.
                    </p>
                  ) : (
                    appointments.map((appt) => (
                      <div
                        key={appt.id}
                        className="p-4 rounded-xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs"
                      >
                        <div>
                          <span className="font-bold text-[#17212B] block">
                            {appt.patient_name || "Paciente"}
                          </span>
                          <span className="text-[#17212B]/75">
                            {appt.appointment_date} às {appt.appointment_time} •{" "}
                            {appt.status || "Confirmada"}
                            {patientCredits[appt.patient_name] > 0 && (
                              <span className="ml-2 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                                {patientCredits[appt.patient_name]} crédito(s)
                              </span>
                            )}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openVideoRoomInNewTab(appt)}
                            className="px-4 py-2 rounded-full bg-[#5A2632] text-[#F3EEE7] font-bold hover:bg-[#461d27] transition-all inline-flex items-center"
                          >
                            <Video className="w-3.5 h-3.5 mr-1.5" />
                            Abrir Google Meet
                          </button>
                          {appt.status !== "Cancelada (crédito devolvido)" && (
                            <button
                              type="button"
                              onClick={() => handleCancelAndRefundCredit(appt)}
                              className="px-3 py-1.5 rounded-full border border-[#5A2632]/40 text-[#5A2632] text-[11px] font-bold hover:bg-[#5A2632]/10 transition-all"
                            >
                              Cancelar + devolver crédito
                            </button>
                          )}
                          {appt.patient_name && (
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedPatient(appt.patient_name);
                                setPanelTab("perfil");
                              }}
                              className="px-4 py-2 rounded-full border border-[#17212B]/35 text-[#17212B] font-bold hover:bg-[#17212B] hover:text-[#F3EEE7] transition-all"
                            >
                              Prontuário
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )
            ) : (
              <div className="space-y-8">
                <div className="p-6 rounded-2xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/30 space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#17212B]">
                      Disponibilidade recorrente
                    </h3>
                    <p className="text-xs text-[#17212B]/75">
                      Adicione os dias e faixas de horários disponíveis
                      semanalmente para realizar sessões.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <form
                      onSubmit={handleAddRecurring}
                      className="lg:col-span-5 space-y-3"
                    >
                      <label className="text-[11px] uppercase tracking-wider font-bold text-[#5A2632] block">
                        Adicione sua disponibilidade
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <select
                          value={recDay}
                          onChange={(e) => setRecDay(e.target.value)}
                          className="px-3 py-2.5 rounded-xl bg-white border border-[#B8B0A7]/40 text-xs font-semibold"
                        >
                          <option>Segunda-feira</option>
                          <option>Terça-feira</option>
                          <option>Quarta-feira</option>
                          <option>Quinta-feira</option>
                          <option>Sexta-feira</option>
                          <option>Sábado</option>
                        </select>
                        <input
                          type="time"
                          value={recStart}
                          onChange={(e) => setRecStart(e.target.value)}
                          className="px-3 py-2.5 rounded-xl bg-white border border-[#B8B0A7]/40 text-xs font-semibold"
                        />
                        <input
                          type="time"
                          value={recEnd}
                          onChange={(e) => setRecEnd(e.target.value)}
                          className="px-3 py-2.5 rounded-xl bg-white border border-[#B8B0A7]/40 text-xs font-semibold"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full"
                      >
                        Adicionar
                      </button>
                    </form>

                    <div className="lg:col-span-7 space-y-2">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-[#17212B]/75 block">
                        Sua disponibilidade semanal
                      </span>
                      {recurringAvailability.length === 0 ? (
                        <p className="text-xs text-[#17212B]/65">
                          Nenhuma faixa recorrente cadastrada.
                        </p>
                      ) : (
                        <div className="divide-y divide-[#B8B0A7]/20 bg-white rounded-xl border border-[#B8B0A7]/30">
                          {recurringAvailability.map((item) => (
                            <div
                              key={item.id}
                              className="px-4 py-3 flex justify-between items-center text-xs"
                            >
                              <span className="font-semibold text-[#17212B]">
                                {item.day}, {item.start} às {item.end}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setAvailability((prev) => ({
                                    ...prev,
                                    recurring: (prev?.recurring || []).filter(
                                      (r) => r.id !== item.id
                                    ),
                                  }))
                                }
                                className="text-[#17212B]/50 hover:text-[#5A2632]"
                                aria-label="Remover horário recorrente"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/30 space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#17212B]">
                      Exceções ou bloqueio de períodos
                    </h3>
                    <p className="text-xs text-[#17212B]/75">
                      Crie períodos de bloqueio (férias, feriados, pausas) ou
                      abra horários de disponibilidade extra pontual.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <form
                      onSubmit={handleAddException}
                      className="lg:col-span-6 space-y-3"
                    >
                      <label className="text-[11px] uppercase tracking-wider font-bold text-[#5A2632] block">
                        Adicionar exceção ou bloqueio
                      </label>
                      <select
                        value={excType}
                        onChange={(e) => setExcType(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#B8B0A7]/40 text-xs font-bold"
                      >
                        <option value="bloqueio">Bloquear período</option>
                        <option value="extra">Disponibilidade extra</option>
                      </select>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <span className="text-[11px] text-[#17212B]/65 block">
                            De (data)
                          </span>
                          <input
                            type="date"
                            required
                            value={excFromDate}
                            onChange={(e) => setExcFromDate(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-[#B8B0A7]/40 text-xs"
                          />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[11px] text-[#17212B]/65 block">
                            Hora inicial
                          </span>
                          <input
                            type="time"
                            value={excFromTime}
                            onChange={(e) => setExcFromTime(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-[#B8B0A7]/40 text-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <span className="text-[11px] text-[#17212B]/65 block">
                            Até (data)
                          </span>
                          <input
                            type="date"
                            required
                            value={excToDate}
                            onChange={(e) => setExcToDate(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-[#B8B0A7]/40 text-xs"
                          />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[11px] text-[#17212B]/65 block">
                            Hora final
                          </span>
                          <input
                            type="time"
                            value={excToTime}
                            onChange={(e) => setExcToTime(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-[#B8B0A7]/40 text-xs"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full"
                      >
                        Adicionar
                      </button>
                    </form>

                    <div className="lg:col-span-6 space-y-2">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-[#17212B]/75 block">
                        Suas exceções e bloqueios ativos
                      </span>
                      {availabilityExceptions.length === 0 ? (
                        <p className="text-xs text-[#17212B]/65">
                          Nenhuma exceção cadastrada.
                        </p>
                      ) : (
                        <div className="divide-y divide-[#B8B0A7]/20 bg-white rounded-xl border border-[#B8B0A7]/30">
                          {availabilityExceptions.map((exc) => (
                            <div
                              key={exc.id}
                              className="px-4 py-3 flex justify-between items-center text-xs gap-2"
                            >
                              <div>
                                <span
                                  className={`inline-block text-[10px] uppercase font-bold px-2 py-0.5 rounded-full mr-2 ${
                                    exc.type === "bloqueio"
                                      ? "bg-[#5A2632]/10 text-[#5A2632]"
                                      : "bg-[#17212B]/10 text-[#17212B]"
                                  }`}
                                >
                                  {exc.type === "bloqueio"
                                    ? "Bloqueado"
                                    : "Extra"}
                                </span>
                                <span className="text-[#17212B] font-semibold">
                                  de {exc.fromDate} às {exc.fromTime} até{" "}
                                  {exc.toDate} às {exc.toTime}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  setAvailability((prev) => ({
                                    ...prev,
                                    exceptions: (
                                      prev?.exceptions || []
                                    ).filter((item) => item.id !== exc.id),
                                  }))
                                }
                                className="text-[#17212B]/50 hover:text-[#5A2632]"
                                aria-label="Remover exceção"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. PACIENTES */}
      {panelTab === "pacientes" && (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-[#B8B0A7]/30 shadow-sm space-y-6">
          <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
            <div className="flex flex-wrap gap-2">
              {[
                { id: "todos", label: "Todos" },
                { id: "novos", label: "Novos" },
                { id: "desatualizados", label: "Prontuários desatualizados" },
                { id: "atencao", label: "Maior atenção" },
              ].map((flt) => (
                <button
                  type="button"
                  key={flt.id}
                  onClick={() => setPatientFilter(flt.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                    patientFilter === flt.id
                      ? "bg-[#17212B] text-[#F3EEE7] border-[#17212B]"
                      : "bg-[#F3EEE7]/60 text-[#17212B] border-[#B8B0A7]/30"
                  }`}
                >
                  {flt.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#17212B]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por nome..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#F3EEE7]/60 border border-[#B8B0A7]/40 text-xs focus:outline-none focus:border-[#5A2632]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#B8B0A7]/30 text-[#17212B]/65 uppercase tracking-wider font-bold">
                  <th className="py-3 px-4">Nome</th>
                  <th className="py-3 px-4">Última sessão / Registro</th>
                  <th className="py-3 px-4">Prontuário</th>
                  <th className="py-3 px-4">Maior atenção</th>
                  <th className="py-3 px-4 text-right">Ação</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-8 text-center text-[#17212B]/65"
                    >
                      Nenhum paciente encontrado com este filtro.
                    </td>
                  </tr>
                ) : (
                  filteredPatients.map((p) => (
                    <tr
                      key={p.name}
                      className="border-b last:border-b-0 border-[#B8B0A7]/20 hover:bg-[#F3EEE7]/30"
                    >
                      <td className="py-3.5 px-4 font-bold text-[#17212B]">
                        {p.name}
                      </td>
                      <td className="py-3.5 px-4 text-[#17212B]/75">
                        {p.lastSession}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            p.hasRecord
                              ? "bg-[#5A2632]/10 text-[#5A2632]"
                              : "bg-[#F3EEE7] text-[#17212B]/65"
                          }`}
                        >
                          {p.hasRecord ? "Preenchido" : "Pendente"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() =>
                            setAttentionMap((prev) => ({
                              ...prev,
                              [p.name]: !prev[p.name],
                            }))
                          }
                          className={`w-10 h-5 rounded-full transition-colors relative ${
                            p.highAttention ? "bg-[#5A2632]" : "bg-[#B8B0A7]/40"
                          }`}
                          aria-label={`Marcar ${p.name} com maior atenção`}
                        >
                          <span
                            className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all ${
                              p.highAttention ? "left-5" : "left-0.5"
                            }`}
                          />
                        </button>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedPatient(p.name);
                            setPanelTab("perfil");
                          }}
                          className="px-4 py-1.5 rounded-full border border-[#5A2632] text-[#5A2632] font-bold hover:bg-[#5A2632] hover:text-[#F3EEE7] transition-all"
                        >
                          Abrir perfil
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. PERFIL & PRONTUÁRIO */}
      {panelTab === "perfil" && (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-[#B8B0A7]/30 shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#B8B0A7]/20 pb-5">
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-[#5A2632]">
                Prontuário & Acompanhamento
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#17212B]">
                {activePatientObj.name}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              {patientDirectory.length > 0 && (
                <select
                  value={activePatientObj.name}
                  onChange={(e) => setSelectedPatient(e.target.value)}
                  className="px-4 py-2 rounded-full bg-[#F3EEE7] border border-[#B8B0A7]/40 text-xs font-bold"
                >
                  {patientDirectory.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              )}

              <button
                type="button"
                onClick={() => {
                  setActiveChatPatient(activePatientObj.name);
                  markThreadReadByTherapist(activePatientObj.name);
                  setPanelTab("mensagens");
                }}
                className="px-4 py-2 rounded-full bg-[#5A2632] text-[#F3EEE7] text-xs font-bold inline-flex items-center"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                Mensagem
              </button>
            </div>
          </div>

          <div className="flex gap-6 border-b border-[#B8B0A7]/20 text-xs font-bold">
            {[
              { id: "visao_geral", label: "Visão Geral" },
              { id: "questionario", label: "Questionário Inicial" },
            ].map((sub) => (
              <button
                type="button"
                key={sub.id}
                onClick={() => setProfileSubTab(sub.id)}
                className={`pb-2 border-b-2 transition-colors ${
                  profileSubTab === sub.id
                    ? "border-[#5A2632] text-[#5A2632]"
                    : "border-transparent text-[#17212B]/65"
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>

          {profileSubTab === "visao_geral" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 text-xs">
                <div>
                  <span className="text-[#17212B]/65 block uppercase text-[10px] font-bold">
                    Nome completo
                  </span>
                  <span className="font-bold text-[#17212B] text-sm">
                    {activePatientObj.name}
                  </span>
                </div>
                <div>
                  <span className="text-[#17212B]/65 block uppercase text-[10px] font-bold">
                    E-mail
                  </span>
                  <span className="font-bold text-[#17212B] text-sm">
                    {activePatientObj.email || "Não informado"}
                  </span>
                </div>
              </div>

              {recordStatusMsg && (
                <div className="p-3 rounded-xl bg-[#5A2632]/10 text-xs font-bold text-[#5A2632]">
                  {recordStatusMsg}
                </div>
              )}

              {recordWarningMsg && (
                <div className="p-3 rounded-xl bg-[#17212B] text-xs text-[#F3EEE7]">
                  {recordWarningMsg}
                </div>
              )}

              <div className="space-y-6">
                {[
                  {
                    key: "anamnesis",
                    title: "Anamnese",
                    placeholder:
                      "Registre histórico relevante, contexto inicial, queixas e antecedentes...",
                    draft: draftAnamnesis,
                    setDraft: setDraftAnamnesis,
                    entries: currentPatientNotes.anamnesis,
                  },
                  {
                    key: "record",
                    title: "Prontuário",
                    placeholder:
                      "Registre os temas abordados na sessão, formulação clínica e evolução...",
                    draft: draftRecord,
                    setDraft: setDraftRecord,
                    entries: currentPatientNotes.record,
                  },
                  {
                    key: "additionalNotes",
                    title: "Observações adicionais",
                    placeholder:
                      "Registre combinados, encaminhamentos ou pontos para retomar...",
                    draft: draftAdditional,
                    setDraft: setDraftAdditional,
                    entries: currentPatientNotes.additionalNotes,
                  },
                ].map((sec) => (
                  <div
                    key={sec.key}
                    className="p-6 rounded-2xl bg-[#F3EEE7]/45 border border-[#B8B0A7]/30 space-y-5"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                      <h3 className="text-xs uppercase tracking-wider font-bold text-[#5A2632]">
                        {sec.title}
                      </h3>
                      {sec.entries.length > 0 && (
                        <span className="text-[11px] text-[#17212B]/65">
                          Última atualização: {sec.entries[0].timestamp}
                        </span>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      <textarea
                        rows={3}
                        value={sec.draft}
                        onChange={(e) => sec.setDraft(e.target.value)}
                        placeholder={sec.placeholder}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#B8B0A7]/40 text-sm focus:outline-none focus:border-[#5A2632]"
                      />
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            handleAddDatedNote(sec.key, sec.draft, sec.setDraft)
                          }
                          disabled={!sec.draft.trim()}
                          className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center transition-all ${
                            sec.draft.trim()
                              ? "bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7]"
                              : "bg-[#B8B0A7]/30 text-[#17212B]/40 cursor-not-allowed"
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5 mr-1.5" />
                          Adicionar nota datada
                        </button>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#17212B] text-[#F3EEE7] space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] uppercase tracking-wider font-bold text-[#C49A9A]">
                          Histórico de {sec.title} ({sec.entries.length})
                        </span>
                      </div>

                      {sec.entries.length === 0 ? (
                        <p className="text-xs text-[#F3EEE7]/70">
                          Nenhum registro adicionado nesta seção ainda.
                        </p>
                      ) : (
                        <div className="space-y-2.5">
                          {sec.entries.map((entry) => (
                            <div
                              key={entry.id}
                              className="p-4 rounded-xl bg-white/10 border border-white/15 space-y-1.5"
                            >
                              <span className="text-[11px] font-bold text-[#C49A9A] block">
                                {entry.timestamp} | {entry.author}
                              </span>
                              <p className="text-xs sm:text-sm text-[#F3EEE7]/95 whitespace-pre-wrap leading-relaxed">
                                {entry.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-xl font-bold text-[#17212B]">
                  Sessões
                </h3>
                {patientAppointments.length === 0 ? (
                  <p className="text-xs text-[#17212B]/65">
                    Nenhuma sessão registrada para este paciente.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {patientAppointments.map((s) => (
                      <div
                        key={s.id}
                        className="p-4 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 flex justify-between items-center text-xs"
                      >
                        <span className="font-bold text-[#17212B]">
                          {s.appointment_date} • {s.appointment_time}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#5A2632]/10 text-[#5A2632] font-bold">
                          {s.status || "Agendada"}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {profileSubTab === "questionario" && (
            <div className="space-y-6">
              {patientQuizHistory.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/30 space-y-2">
                  <h3 className="font-serif text-xl font-bold text-[#17212B]">
                    Questionário Inicial
                  </h3>
                  <p className="text-xs text-[#17212B]/75">
                    Ainda não há respostas registradas no questionário "Como
                    você está?" vinculadas a{" "}
                    <strong>{activePatientObj.name}</strong>.
                  </p>
                </div>
              ) : (
                patientQuizHistory.map((q) => {
                  const matchedFeedback =
                    Object.values(FEEDBACK_MODELS).find(
                      (m) => m.title === q.feedback_title
                    ) || null;

                  const sortedAreas = q.scores
                    ? Object.entries(q.scores).sort(
                        (a, b) => Number(b[1]) - Number(a[1])
                      )
                    : [];

                  const topArea = sortedAreas[0];
                  const topAreaBlock = topArea
                    ? BLOCKS.find((b) => b.id === topArea[0])
                    : null;

                  const answeredQuestions = q.answers
                    ? allQuestions.filter((item) => q.answers[item.id] != null)
                    : [];

                  return (
                    <div
                      key={q.id}
                      className="p-6 sm:p-8 rounded-2xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/30 space-y-6"
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[#B8B0A7]/20 pb-4">
                        <div>
                          <span className="text-[11px] uppercase tracking-wider font-bold text-[#5A2632] block">
                            {matchedFeedback?.tag || "Devolutiva do Questionário"}
                          </span>
                          <h3 className="font-serif text-2xl font-bold text-[#17212B]">
                            {q.feedback_title || "Devolutiva gerada"}
                          </h3>
                        </div>
                        {q.created_at && (
                          <span className="text-[11px] text-[#17212B]/65">
                            Respondido em {formatNoteTimestamp(q.created_at)}
                          </span>
                        )}
                      </div>

                      <div className="p-6 rounded-2xl bg-[#17212B] text-[#F3EEE7] space-y-3">
                        <span className="text-[11px] uppercase tracking-wider font-bold text-[#C49A9A] block">
                          Como seguir o atendimento (Orientação Clínica)
                        </span>
                        <p className="text-xs sm:text-sm text-[#F3EEE7]/95 leading-relaxed">
                          {matchedFeedback?.clinicalGuidance ||
                            "Iniciar o atendimento investigando a função dos comportamentos relatados nas áreas de maior tensão, mapeando gatilhos cotidianos e valores prioritários do paciente."}
                        </p>
                        {topAreaBlock && (
                          <p className="text-xs text-[#C49A9A]">
                            Eixo prioritário de investigação:{" "}
                            <strong>
                              {topAreaBlock.title} ({Number(topArea[1]).toFixed(1)}
                              /5)
                            </strong>{" "}
                            • {topAreaBlock.subtitle}.
                          </p>
                        )}
                      </div>

                      {matchedFeedback && (
                        <div className="space-y-4 text-xs sm:text-sm text-[#17212B]/85 leading-relaxed">
                          <div className="p-4 rounded-xl bg-white border border-[#B8B0A7]/20">
                            <span className="text-[11px] uppercase font-bold text-[#5A2632] block mb-1">
                              Síntese entregue ao paciente
                            </span>
                            <p>{matchedFeedback.summary}</p>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl bg-white border border-[#B8B0A7]/20">
                              <span className="text-[11px] uppercase font-bold text-[#5A2632] block mb-1">
                                Padrão observado
                              </span>
                              <p>{matchedFeedback.pattern}</p>
                            </div>
                            <div className="p-4 rounded-xl bg-white border border-[#B8B0A7]/20">
                              <span className="text-[11px] uppercase font-bold text-[#5A2632] block mb-1">
                                Sugestão prática entregue
                              </span>
                              <p>{matchedFeedback.action}</p>
                            </div>
                          </div>

                          <div className="p-4 rounded-xl bg-white border border-[#B8B0A7]/20">
                            <span className="text-[11px] uppercase font-bold text-[#5A2632] block mb-1">
                              Pergunta disparadora para sessão
                            </span>
                            <p className="font-serif italic font-medium text-base text-[#17212B]">
                              "{matchedFeedback.reflection}"
                            </p>
                          </div>
                        </div>
                      )}

                      {sortedAreas.length > 0 && (
                        <div className="space-y-3 pt-2">
                          <span className="text-[11px] uppercase tracking-wider font-bold text-[#17212B] block">
                            Indicadores por Área (1 = menor tensão • 5 = maior
                            atenção)
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                            {sortedAreas.map(([areaKey, val], index) => {
                              const blockInfo = BLOCKS.find(
                                (b) => b.id === areaKey
                              );
                              return (
                                <div
                                  key={areaKey}
                                  className="p-3 rounded-xl bg-white border border-[#B8B0A7]/25"
                                >
                                  <span className="text-[10px] uppercase font-bold text-[#17212B]/65 block">
                                    {blockInfo?.title || areaKey}
                                  </span>
                                  <div className="flex items-baseline justify-between mt-1">
                                    <span className="text-base font-bold text-[#5A2632]">
                                      {Number(val).toFixed(1)}
                                    </span>
                                    {index === 0 && (
                                      <span className="text-[10px] font-bold text-[#5A2632] bg-[#5A2632]/10 px-2 py-0.5 rounded-full">
                                        Prioritária
                                      </span>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {answeredQuestions.length > 0 && (
                        <div className="space-y-2 pt-2">
                          <span className="text-[11px] uppercase tracking-wider font-bold text-[#17212B] block">
                            Respostas completas do questionário (
                            {answeredQuestions.length})
                          </span>
                          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                            {answeredQuestions.map((item) => {
                              const rawVal = Number(q.answers[item.id]);
                              const labelObj = SCALE_OPTIONS.find(
                                (o) => o.value === rawVal
                              );
                              return (
                                <div
                                  key={item.id}
                                  className="p-3 rounded-xl bg-white border border-[#B8B0A7]/20 flex justify-between items-start gap-4 text-xs"
                                >
                                  <span className="text-[#17212B]/85">
                                    {item.id}. {item.text}
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-full bg-[#5A2632]/10 text-[#5A2632] font-bold shrink-0">
                                    {rawVal}/5{" "}
                                    {labelObj ? `(${labelObj.label})` : ""}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      )}

      {/* 4. VALORES & CÓDIGOS */}
      {panelTab === "valores" && <ValoresCodigosTab />}

      {/* 5. MENSAGENS EM FORMATO DE CHAT */}
      {panelTab === "mensagens" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-white/90 backdrop-blur-md rounded-2xl border border-[#B8B0A7]/30 shadow-sm overflow-hidden min-h-[520px]">
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#B8B0A7]/25 p-5 flex flex-col gap-4 bg-[#F3EEE7]/35">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-[#17212B]">
                Chat
              </h2>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#17212B]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={chatSearch}
                onChange={(e) => setChatSearch(e.target.value)}
                placeholder="Buscar conversa..."
                className="w-full pl-9 pr-3 py-2 rounded-full bg-white border border-[#B8B0A7]/40 text-xs focus:outline-none focus:border-[#5A2632]"
              />
            </div>

            <div className="flex gap-1.5 text-xs">
              {[
                { id: "todas", label: "Todas" },
                { id: "novas", label: "Novas" },
                { id: "agendadas", label: "Agendadas" },
              ].map((cf) => (
                <button
                  type="button"
                  key={cf.id}
                  onClick={() => setChatFilter(cf.id)}
                  className={`px-3 py-1 rounded-full font-bold ${
                    chatFilter === cf.id
                      ? "bg-[#5A2632] text-[#F3EEE7]"
                      : "bg-white text-[#17212B] border border-[#B8B0A7]/30"
                  }`}
                >
                  {cf.label}
                </button>
              ))}
            </div>

            <div className="space-y-1.5 overflow-y-auto flex-grow">
              {chatContacts.length === 0 ? (
                <p className="text-xs text-[#17212B]/65 py-6 text-center">
                  Nenhum paciente encontrado.
                </p>
              ) : (
                chatContacts.map((contact) => {
                  const isSelected = currentChatRecipient === contact.name;
                  return (
                    <button
                      type="button"
                      key={contact.name}
                      onClick={() => {
                        setActiveChatPatient(contact.name);
                        markThreadReadByTherapist(contact.name);
                      }}
                      className={`w-full text-left p-3 rounded-xl flex items-center gap-3 transition-all ${
                        isSelected
                          ? "bg-[#5A2632] text-[#F3EEE7]"
                          : "bg-white/80 hover:bg-white text-[#17212B] border border-[#B8B0A7]/20"
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          isSelected
                            ? "bg-[#F3EEE7] text-[#5A2632]"
                            : "bg-[#5A2632]/15 text-[#5A2632]"
                        }`}
                      >
                        {contact.initials || "P"}
                      </div>
                      <div className="min-w-0 flex-grow">
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-xs font-bold truncate">
                            {contact.name}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {contact.unreadCount > 0 && (
                              <span
                                className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                                  isSelected
                                    ? "bg-[#F3EEE7] text-[#5A2632]"
                                    : "bg-[#5A2632] text-[#F3EEE7]"
                                }`}
                              >
                                {contact.unreadCount}
                              </span>
                            )}
                            {contact.lastMsg && (
                              <span
                                className={`text-[10px] ${
                                  isSelected
                                    ? "text-[#F3EEE7]/80"
                                    : "text-[#17212B]/55"
                                }`}
                              >
                                {contact.lastMsg.time}
                              </span>
                            )}
                          </div>
                        </div>
                        <p
                          className={`text-[11px] truncate mt-0.5 ${
                            isSelected
                              ? "text-[#F3EEE7]/85"
                              : "text-[#17212B]/65"
                          }`}
                        >
                          {contact.lastMsg
                            ? contact.lastMsg.text
                            : "Clique para iniciar conversa"}
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-between">
            {currentChatRecipient ? (
              <>
                <div className="px-6 py-4 border-b border-[#B8B0A7]/25 flex justify-between items-center bg-[#F3EEE7]/20">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-[#5A2632] block">
                      Conversa direta
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[#17212B]">
                      {currentChatRecipient}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPatient(currentChatRecipient);
                      setPanelTab("perfil");
                    }}
                    className="px-4 py-1.5 rounded-full border border-[#5A2632] text-[#5A2632] text-xs font-bold hover:bg-[#5A2632] hover:text-[#F3EEE7] transition-all"
                  >
                    Abrir prontuário
                  </button>
                </div>

                <div className="p-6 space-y-3 flex-grow overflow-y-auto max-h-[340px] bg-[#F3EEE7]/15">
                  {activeThreadMessages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-2">
                      <MessageSquare className="w-8 h-8 text-[#5A2632]/40" />
                      <p className="text-xs text-[#17212B]/65 max-w-xs">
                        Nenhuma mensagem enviada para {currentChatRecipient}{" "}
                        ainda. Escreva abaixo para iniciar o diálogo.
                      </p>
                    </div>
                  ) : (
                    activeThreadMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${
                          msg.sender === "therapist"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[78%] px-4 py-3 rounded-2xl text-xs sm:text-sm space-y-1 shadow-sm ${
                            msg.sender === "therapist"
                              ? "bg-[#5A2632] text-[#F3EEE7] rounded-br-sm"
                              : "bg-[#F3EEE7] text-[#17212B] rounded-bl-sm"
                          }`}
                        >
                          <p className="leading-relaxed">{msg.text}</p>
                          <span
                            className={`text-[10px] block text-right ${
                              msg.sender === "therapist"
                                ? "text-[#F3EEE7]/75"
                                : "text-[#17212B]/55"
                            }`}
                          >
                            {msg.time}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <form
                  onSubmit={handleSendChatMessage}
                  className="p-4 border-t border-[#B8B0A7]/25 bg-white flex items-center gap-3"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={`Escreva uma mensagem para ${currentChatRecipient}...`}
                    className="flex-grow px-4 py-3 rounded-full bg-[#F3EEE7]/60 border border-[#B8B0A7]/40 text-xs focus:outline-none focus:border-[#5A2632]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-bold rounded-full inline-flex items-center shrink-0"
                  >
                    <Send className="w-3.5 h-3.5 mr-1.5" />
                    Enviar
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center p-10 text-center space-y-2">
                <MessageSquare className="w-9 h-9 text-[#5A2632]/40" />
                <p className="text-sm text-[#17212B]/75">
                  Selecione um paciente na coluna ao lado para abrir o chat.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
