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
  Heart,
  LogOut,
  Menu,
  QrCode,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  User,
  UserCheck,
  Video,
  X,
} from "lucide-react";

const SCALE_OPTIONS = [
  { value: 1, label: "Nunca" },
  { value: 2, label: "Raramente" },
  { value: 3, label: "Às vezes" },
  { value: 4, label: "Frequentemente" },
  { value: 5, label: "Quase sempre" },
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
    action:
      "Observe em uma conversa cotidiana onde você costuma ceder no automático e experimente nomear, de forma simples e respeitosa, um limite pequeno esta semana.",
  },
  2: {
    tag: "Foco em Carreira & Escolhas",
    title: "Procrastinação e Incerteza Profissional",
    summary:
      "O campo profissional aparece hoje como uma fonte importante de tensão, marcada pelo receio de errar, escolher mal ou não corresponder às expectativas.",
    pattern:
      "Quando a dúvida ou a autocrítica crescem, adiar decisões funciona como proteção momentânea, mas prolonga a sensação de estagnação.",
    action:
      "Separe a decisão final de um micro-experimento: qual ação de 15 minutos você pode testar esta semana sem precisar ter certeza absoluta do resultado?",
  },
  3: {
    tag: "Foco em Vida Pessoal",
    title: "Desconexão de Valores e Automação",
    summary:
      "A rotina parece estar conduzindo suas escolhas mais do que aquilo que realmente faz sentido para você neste momento da vida.",
    pattern:
      "No modo automático, respondemos às urgências e aos estados emocionais imediatos, deixando em segundo plano hábitos e espaços que sustentam vitalidade.",
    action:
      "Escolha uma única área do seu dia a dia (descanso, saúde, presença ou lazer) e reserve um bloco concreto de 30 minutos alinhado ao que você valoriza.",
  },
  4: {
    tag: "Manejo Emocional",
    title: "Alta Rigidez e Fusão Cognitiva",
    summary:
      "Pensamentos autocríticos e emoções desconfortáveis têm exercido forte influência sobre suas decisões, levando a tentativas frequentes de controle ou esquiva.",
    pattern:
      "Tratar cada pensamento difícil como uma verdade literal ou ordem imediata estreita suas possibilidades de resposta diante dos desafios.",
    action:
      "Ao notar um pensamento exigente ou catastrófico, experimente nomeá-lo como 'estou tendo o pensamento de que...' antes de decidir o que fazer.",
  },
  5: {
    tag: "Direção & Sentido",
    title: "Desorientação de Futuro e Metas",
    summary:
      "Há uma percepção de distância entre a vida que você está vivendo hoje e a direção que gostaria de construir, com dificuldade para visualizar próximos passos.",
    pattern:
      "Sem critérios claros sobre o que importa, qualquer caminho parece pesado ou insuficiente, aumentando a sensação de dispersão.",
    action:
      "Em vez de buscar um plano definitivo de cinco anos, defina apenas que tipo de atitude você quer praticar nos próximos sete dias.",
  },
  6: {
    tag: "Expectativas & Autonomia",
    title: "Conflito de Expectativas Externas vs. Internas",
    summary:
      "Suas escolhas e estratégias de enfrentamento parecem fortemente atravessadas pela busca de aprovação ou pelo medo de decepcionar o entorno.",
    pattern:
      "Agradar ou corresponder a critérios externos reduz a ansiedade social no momento, mas afasta você da própria autoria.",
    action:
      "Antes de dizer 'sim' a uma nova demanda esta semana, faça uma pausa breve e pergunte: 'Estou escolhendo isso por valor ou por medo de desagradar?'",
  },
  7: {
    tag: "Momento de Transição",
    title: "Perfil de Transição e Busca de Reestruturação",
    summary:
      "Você demonstra boa capacidade de observar o que está acontecendo e flexibilidade para ajustar rotas, atravessando uma fase natural de reorganização.",
    pattern:
      "Mesmo com recursos internos ativos, períodos de transição pedem clareza de prioridades para evitar dispersão de energia.",
    action:
      "Liste o que já está funcionando bem na sua rotina atual e defina uma única frente prioritária para aprofundar nas próximas semanas.",
  },
  8: {
    tag: "Equilíbrio & Consistência",
    title: "Alinhamento Funcional e Manutenção Consciente",
    summary:
      "Suas respostas indicam um repertório consistente de flexibilidade psicológica, com boa capacidade de reconhecer emoções, estabelecer limites e agir com propósito.",
    pattern:
      "Mesmo em fases de maior equilíbrio, manter espaços de escuta e revisão periódica ajuda a sustentar escolhas coerentes diante de novas mudanças.",
    action:
      "Continue cultivando os hábitos que sustentam essa clareza e observe quais novos projetos ou relações pedem sua presença intencional agora.",
  },
};

export default function App() {
  const [activeTab, setActiveTab] = useState("inicio");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Estado do Portal do Cliente (sem dados fictícios pré-preenchidos)
  const [client, setClient] = useState({
    isLoggedIn: false,
    name: "",
    email: "",
    nextSession: null,
    history: [],
    courses: [],
  });

  // Estado do Questionário (uma pergunta por vez)
  const [quizState, setQuizState] = useState("welcome");
  const [answers, setAnswers] = useState({});
  const [currentBlockIndex, setCurrentBlockIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMobileMenuOpen(false);
  }, [activeTab, quizState]);

  const allQuestions = BLOCKS.flatMap((b) => b.items);
  const totalQuestions = allQuestions.length;
  const currentGlobalIndex =
    BLOCKS.slice(0, currentBlockIndex).reduce((acc, b) => acc + b.items.length, 0) +
    currentQuestionIndex;

  const currentBlock = BLOCKS[currentBlockIndex];
  const currentQuestion = currentBlock ? currentBlock.items[currentQuestionIndex] : null;

  const handleSelectAnswer = (value) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: value,
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < currentBlock.items.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else if (currentBlockIndex < BLOCKS.length - 1) {
      setCurrentBlockIndex((prev) => prev + 1);
      setCurrentQuestionIndex(0);
    } else {
      setQuizState("result");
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

  return (
    <div className="min-h-screen flex flex-col bg-[#F3EEE7] text-[#17212B] font-sans selection:bg-[#5A2632] selection:text-[#F3EEE7]">
      {/* Cabeçalho */}
      <header className="sticky top-0 z-50 bg-[#F3EEE7]/90 backdrop-blur-md border-b border-[#B8B0A7]/30">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <button
            onClick={() => setActiveTab("inicio")}
            className="flex items-baseline space-x-2 text-left group"
          >
            <span className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#17212B]">
              oiro
            </span>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#5A2632] font-semibold">
              psicologia
            </span>
          </button>

          {/* Navegação Desktop (com Início e sem Temas) */}
          <nav className="hidden md:flex items-center space-x-8 text-xs uppercase tracking-wider font-medium text-[#17212B]/80">
            <button
              onClick={() => setActiveTab("inicio")}
              className={`transition-colors hover:text-[#5A2632] pb-1 border-b-2 ${
                activeTab === "inicio"
                  ? "border-[#5A2632] text-[#5A2632]"
                  : "border-transparent"
              }`}
            >
              Início
            </button>
            <button
              onClick={() => setActiveTab("terapia")}
              className={`transition-colors hover:text-[#5A2632] pb-1 border-b-2 ${
                activeTab === "terapia"
                  ? "border-[#5A2632] text-[#5A2632]"
                  : "border-transparent"
              }`}
            >
              Terapia Online
            </button>
            <button
              onClick={() => {
                setActiveTab("questionario");
                setQuizState("welcome");
              }}
              className={`transition-colors hover:text-[#5A2632] pb-1 border-b-2 ${
                activeTab === "questionario"
                  ? "border-[#5A2632] text-[#5A2632]"
                  : "border-transparent"
              }`}
            >
              Questionário
            </button>
            <button
              onClick={() => setActiveTab("cursos")}
              className={`transition-colors hover:text-[#5A2632] pb-1 border-b-2 ${
                activeTab === "cursos"
                  ? "border-[#5A2632] text-[#5A2632]"
                  : "border-transparent"
              }`}
            >
              Cursos
            </button>
            <button
              onClick={() => setActiveTab("sobre")}
              className={`transition-colors hover:text-[#5A2632] pb-1 border-b-2 ${
                activeTab === "sobre"
                  ? "border-[#5A2632] text-[#5A2632]"
                  : "border-transparent"
              }`}
            >
              Sobre o Rô
            </button>
          </nav>

          {/* Botões de Ação Desktop */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => setActiveTab("portal")}
              className="px-4 py-2 border border-[#17212B]/30 hover:bg-[#17212B] hover:text-[#F3EEE7] text-[#17212B] text-xs uppercase tracking-wider font-semibold rounded-full transition-all inline-flex items-center"
            >
              <User className="w-3.5 h-3.5 mr-1.5" />
              {client.isLoggedIn ? "Portal do Cliente" : "Área do Cliente"}
            </button>
            <button
              onClick={() => setActiveTab("agendamento")}
              className="px-5 py-2.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all shadow-sm flex items-center"
            >
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              Agendar Consulta
            </button>
          </div>

          {/* Botão Menu Mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#17212B]"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#F3EEE7] border-b border-[#B8B0A7]/30 px-6 py-6 space-y-4 shadow-lg">
            <button
              onClick={() => setActiveTab("inicio")}
              className="block text-sm uppercase tracking-wider font-medium text-[#17212B] py-2"
            >
              Início
            </button>
            <button
              onClick={() => setActiveTab("terapia")}
              className="block text-sm uppercase tracking-wider font-medium text-[#17212B] py-2"
            >
              Terapia Online
            </button>
            <button
              onClick={() => {
                setActiveTab("questionario");
                setQuizState("welcome");
              }}
              className="block text-sm uppercase tracking-wider font-medium text-[#17212B] py-2"
            >
              Questionário
            </button>
            <button
              onClick={() => setActiveTab("cursos")}
              className="block text-sm uppercase tracking-wider font-medium text-[#17212B] py-2"
            >
              Cursos
            </button>
            <button
              onClick={() => setActiveTab("sobre")}
              className="block text-sm uppercase tracking-wider font-medium text-[#17212B] py-2"
            >
              Sobre o Rô
            </button>
            <button
              onClick={() => setActiveTab("portal")}
              className="w-full py-2.5 border border-[#17212B] text-[#17212B] text-xs uppercase tracking-wider font-semibold rounded-full"
            >
              Área do Cliente
            </button>
            <button
              onClick={() => setActiveTab("agendamento")}
              className="w-full py-3 bg-[#5A2632] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full"
            >
              Agendar Consulta
            </button>
          </div>
        )}
      </header>

      {/* Conteúdo Principal */}
      <main className="flex-grow">
        {activeTab === "inicio" && <HomeView setActiveTab={setActiveTab} />}
        {activeTab === "terapia" && <TerapiaView setActiveTab={setActiveTab} />}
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
            setActiveTab={setActiveTab}
          />
        )}
        {activeTab === "cursos" && (
          <CursosView setActiveTab={setActiveTab} setClient={setClient} />
        )}
        {activeTab === "sobre" && <SobreView setActiveTab={setActiveTab} />}
        {activeTab === "agendamento" && (
          <AgendamentoView
            setActiveTab={setActiveTab}
            client={client}
            setClient={setClient}
          />
        )}
        {activeTab === "portal" && (
          <PortalClienteView
            client={client}
            setClient={setClient}
            setActiveTab={setActiveTab}
          />
        )}
      </main>

      {/* Rodapé */}
      <footer className="border-t border-[#B8B0A7]/30 bg-[#17212B] text-[#F3EEE7] py-12 px-6 mt-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="space-y-3 md:col-span-1">
            <span className="font-serif text-2xl font-medium tracking-tight text-[#F3EEE7]">
              oiro
            </span>
            <span className="text-xs uppercase tracking-widest text-[#C49A9A] block">
              psicologia
            </span>
            <p className="text-xs text-[#F3EEE7]/70 leading-relaxed pt-2">
              Um espaço para conversar sobre aquilo que normalmente fica difícil
              de colocar em palavras.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#C49A9A] mb-4">
              Navegação Rápida
            </h4>
            <ul className="space-y-2 text-xs text-[#F3EEE7]/80">
              <li>
                <button
                  onClick={() => setActiveTab("inicio")}
                  className="hover:text-[#C49A9A] transition-colors"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("terapia")}
                  className="hover:text-[#C49A9A] transition-colors"
                >
                  Terapia Online
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("agendamento")}
                  className="hover:text-[#C49A9A] transition-colors"
                >
                  Agendamento Online
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab("questionario");
                    setQuizState("welcome");
                  }}
                  className="hover:text-[#C49A9A] transition-colors"
                >
                  Questionário Gratuito
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("cursos")}
                  className="hover:text-[#C49A9A] transition-colors"
                >
                  Cursos & Workbooks
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#C49A9A] mb-4">
              Atendimento Regulado
            </h4>
            <ul className="space-y-2 text-xs text-[#F3EEE7]/80">
              <li>Psicoterapia Individual para Adultos</li>
              <li>Atendimento 100% Online (Brasil e Exterior)</li>
              <li>Resolução CFP nº 11/2018 (Telepsicoterapia)</li>
              <li>Conformidade de Dados LGPD (Lei 13.709/18)</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#C49A9A] mb-4">
              Responsável Técnico
            </h4>
            <p className="text-xs text-[#F3EEE7]/80 leading-relaxed">
              Psicólogo Ronald — CRP 05/55133
              <br />
              Atendimento clínico fundamentado na Análise do Comportamento e na
              Terapia de Aceitação e Compromisso (ACT).
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-8 border-t border-[#F3EEE7]/10 flex flex-col sm:flex-row justify-between items-center text-[11px] text-[#B8B0A7] gap-4">
          <span>© {new Date().getFullYear()} Oiro Psicologia. Todos os direitos reservados.</span>
          <span>Em caso de crise aguda, ligue 188 (CVV) ou procure o serviço de urgência mais próximo.</span>
        </div>
      </footer>
    </div>
  );
}

function HomeView({ setActiveTab }) {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#5A2632] font-semibold">
              Psicoterapia Online • Adultos
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#17212B] leading-[1.12]">
              Um espaço para conversar com clareza sobre o que importa.
            </h1>
            <p className="text-base sm:text-lg text-[#17212B]/80 leading-relaxed max-w-xl">
              Acompanhamento psicológico individual pautado na escuta atenta, na
              compreensão dos seus padrões cotidianos e na construção de escolhas
              coerentes com a vida que você deseja viver.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => setActiveTab("agendamento")}
                className="inline-flex items-center justify-center px-8 py-4 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all shadow-md group"
              >
                <Calendar className="w-4 h-4 mr-2" />
                <span>Agendar Consulta Online</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => setActiveTab("questionario")}
                className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-white/80 text-[#17212B] border border-[#B8B0A7]/40 text-xs uppercase tracking-wider font-semibold rounded-full transition-all"
              >
                <span>Questionário Gratuito</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#17212B] text-[#F3EEE7] p-8 sm:p-10 rounded-2xl shadow-xl relative overflow-hidden">
              <div className="relative z-10 space-y-6">
                <span className="text-xs uppercase tracking-widest text-[#C49A9A] font-semibold block">
                  O Propósito Oiro
                </span>
                <p className="font-serif text-xl sm:text-2xl italic leading-relaxed text-[#F3EEE7]">
                  "A psicologia não precisa de fórmulas prontas ou rótulos
                  distantes. Ela acontece na conversa genuína e na investigação
                  cuidadosa da nossa história."
                </p>
                <div className="pt-4 border-t border-[#F3EEE7]/20 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold block text-[#F3EEE7]">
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

      {/* Os Três Pilares (sem botão "Explorar pilar") */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold">
            Os Três Pilares da Marca
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#17212B]">
            Onde focamos nossa atenção
          </h2>
          <p className="text-sm text-[#17212B]/70">
            Acompanhamento voltado para as áreas mais recorrentes e
            transformadoras da vida adulta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl border border-[#B8B0A7]/30 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#5A2632]/10 text-[#5A2632] flex items-center justify-center mb-6">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-normal text-[#17212B] mb-3">
              Relacionamentos
            </h3>
            <p className="text-sm text-[#17212B]/70 leading-relaxed">
              Compreender padrões de vínculo, conversas difíceis,
              estabelecimento de limites e intimidade nas relações
              significativas.
            </p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl border border-[#B8B0A7]/30 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#5A2632]/10 text-[#5A2632] flex items-center justify-center mb-6">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-normal text-[#17212B] mb-3">
              Carreira
            </h3>
            <p className="text-sm text-[#17212B]/70 leading-relaxed">
              Transições profissionais, inseguranças, procrastinação, autonomia
              e critérios para escolhas alinhadas com seus valores.
            </p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl border border-[#B8B0A7]/30 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#5A2632]/10 text-[#5A2632] flex items-center justify-center mb-6">
              <User className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-normal text-[#17212B] mb-3">
              Vida Pessoal
            </h3>
            <p className="text-sm text-[#17212B]/70 leading-relaxed">
              Autoconhecimento, hábitos, autocuidado, identidade em contexto e
              clareza sobre o que realmente importa no seu dia a dia.
            </p>
          </div>
        </div>
      </section>

      {/* Banner Agendamento */}
      <section className="max-w-6xl mx-auto px-6 py-8">
        <div className="bg-[#17212B] text-[#F3EEE7] rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between">
          <div className="max-w-xl space-y-4 mb-8 md:mb-0 relative z-10">
            <span className="text-xs uppercase tracking-widest text-[#C49A9A] font-semibold block">
              Agendamento Simplificado
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal">
              Sua consulta em poucos cliques
            </h2>
            <p className="text-sm sm:text-base text-[#F3EEE7]/80 leading-relaxed">
              Escolha seu horário na agenda oficial do Psicólogo Ronald, conclua
              a triagem e receba o link da videochamada no seu e-mail e portal
              do cliente.
            </p>
          </div>
          <div className="relative z-10">
            <button
              onClick={() => setActiveTab("agendamento")}
              className="px-8 py-4 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all shadow-md inline-flex items-center group"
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
        <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold">
          Serviço Principal
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#17212B]">
          Psicoterapia Individual Online
        </h1>
        <p className="font-serif italic text-lg text-[#5A2632]">
          Atendimento adulto conduzido pelo Psicólogo Ronald (CRP 05/55133).
        </p>
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm space-y-8">
        <div className="space-y-4 text-sm sm:text-base text-[#17212B]/80 leading-relaxed">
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
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#5A2632]">
              Formato e Duração
            </h4>
            <p className="text-xs text-[#17212B]/70 leading-relaxed">
              Sessões individuais semanais ou quinzenais (50 minutos de
              duração), via ambiente virtual seguro com criptografia.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 space-y-2">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#5A2632]">
              Abordagem Científica
            </h4>
            <p className="text-xs text-[#17212B]/70 leading-relaxed">
              Fundamentada na Análise do Comportamento e na Terapia de Aceitação
              e Compromisso (ACT), focada na promoção de flexibilidade
              psicológica.
            </p>
          </div>
        </div>

        <div className="pt-6 text-center">
          <button
            onClick={() => setActiveTab("agendamento")}
            className="px-8 py-4 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all shadow-md inline-flex items-center group"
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
}) {
  const result = quizState === "result" ? calculateResults() : null;
  const currentFeedback = result ? result.feedback : null;

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      {quizState === "welcome" && (
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm space-y-8">
          <div className="inline-flex items-center space-x-2 bg-[#F3EEE7] px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#5A2632]" />
            <span className="text-xs uppercase tracking-wider text-[#5A2632] font-semibold">
              Ferramenta Autoral de Autorreflexão
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#17212B] leading-tight">
            Como você está?
          </h1>

          <p className="font-serif italic text-lg sm:text-xl text-[#5A2632] leading-relaxed">
            Nem sempre é fácil perceber o que está acontecendo com a gente
            quando estamos no meio da situação.
          </p>

          <p className="text-sm sm:text-base text-[#17212B]/80 leading-relaxed">
            Responda algumas perguntas sobre seu momento atual. No final, você
            recebe uma devolutiva para ajudar a observar quais áreas podem estar
            pedindo atenção e como você tem lidado com elas. Leva cerca de 3 a 4
            minutos.
          </p>

          <div className="p-5 rounded-xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/20 space-y-2">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#17212B]">
              Instruções de preenchimento
            </h4>
            <p className="text-xs text-[#17212B]/70 leading-relaxed">
              Pense nas últimas 4 semanas. Não existem respostas certas ou
              erradas. Responda considerando o que tem acontecido de verdade, e
              não o que gostaria que acontecesse.
            </p>
          </div>

          <div className="pt-6 border-t border-[#B8B0A7]/20 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-xs text-[#B8B0A7]">
              20 itens • 1 pergunta por vez • 100% Sigiloso
            </span>
            <button
              onClick={() => setQuizState("quiz")}
              className="px-8 py-4 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all shadow-md inline-flex items-center group"
            >
              <span>Começar o questionário</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      )}

      {quizState === "quiz" && currentQuestion && (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-10 border border-[#B8B0A7]/30 shadow-sm space-y-8">
          <div>
            <div className="flex justify-between items-center text-xs text-[#B8B0A7] mb-2 font-medium">
              <span className="uppercase text-[#5A2632] font-semibold">
                {currentBlock.title}
              </span>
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
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#17212B] leading-snug">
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
                  className={`w-full flex items-center p-4 rounded-xl border text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-[#5A2632] text-[#F3EEE7] border-[#5A2632] shadow-sm"
                      : "bg-[#F3EEE7]/40 text-[#17212B] border-[#B8B0A7]/30 hover:border-[#C49A9A]"
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs mr-4 font-semibold ${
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
              className="inline-flex items-center text-xs uppercase tracking-wider font-semibold text-[#17212B]/70 hover:text-[#17212B]"
            >
              <ArrowLeft className="w-4 h-4 mr-1.5" />
              Voltar
            </button>

            <button
              onClick={handleNext}
              disabled={!answers[currentQuestion.id]}
              className={`px-7 py-3.5 rounded-full text-xs uppercase tracking-wider font-semibold inline-flex items-center transition-all ${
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

      {quizState === "result" && result && currentFeedback && (
        <div className="space-y-8">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm space-y-8">
            <div className="space-y-3">
              <span className="inline-block text-xs uppercase tracking-wider font-semibold text-[#5A2632] bg-[#5A2632]/10 px-3.5 py-1.5 rounded-full">
                {currentFeedback.tag}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#17212B]">
                {currentFeedback.title}
              </h2>
              <p className="text-sm sm:text-base text-[#17212B]/80 leading-relaxed">
                {currentFeedback.summary}
              </p>
            </div>

            {/* Resumo por Bloco */}
            <div className="space-y-4 pt-6 border-t border-[#B8B0A7]/20">
              <h3 className="text-xs uppercase tracking-wider font-semibold text-[#17212B]">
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
                      <span className="w-44 font-medium text-[#17212B]">
                        {block.title}
                      </span>
                      <div className="flex-grow bg-[#F3EEE7] h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-[#5A2632] h-full rounded-full"
                          style={{ width: `${(score / 5) * 100}%` }}
                        />
                      </div>
                      <span className="w-8 text-right font-semibold text-[#5A2632]">
                        {score.toFixed(1)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
              <div className="bg-[#F3EEE7]/50 p-6 rounded-xl border border-[#B8B0A7]/20">
                <h3 className="text-xs uppercase font-semibold text-[#5A2632] tracking-wider mb-2">
                  Padrão para observar
                </h3>
                <p className="text-xs sm:text-sm text-[#17212B]/80 leading-relaxed">
                  {currentFeedback.pattern}
                </p>
              </div>
              <div className="bg-[#F3EEE7]/50 p-6 rounded-xl border border-[#B8B0A7]/20">
                <h3 className="text-xs uppercase font-semibold text-[#5A2632] tracking-wider mb-2">
                  Próximo passo
                </h3>
                <p className="text-xs sm:text-sm text-[#17212B]/80 leading-relaxed">
                  {currentFeedback.action}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/20 flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-[#5A2632] shrink-0 mt-0.5" />
              <p className="text-xs text-[#17212B]/70 leading-relaxed">
                Este questionário é um instrumento educativo de autorreflexão
                baseado em conceitos da ACT e Análise do Comportamento. Não
                constitui diagnóstico clínico nem substitui avaliação
                psicológica individual.
              </p>
            </div>
          </div>

          <div className="bg-[#17212B] text-[#F3EEE7] rounded-2xl p-8 sm:p-10 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#C49A9A] font-semibold">
                Quer conversar sobre o resultado?
              </span>
              <h3 className="font-serif text-2xl font-normal">
                Agende sua consulta com o Psicólogo Ronald
              </h3>
              <p className="text-xs sm:text-sm text-[#F3EEE7]/80">
                Escolha o melhor dia e horário para iniciar seu acompanhamento.
              </p>
            </div>
            <button
              onClick={() => setActiveTab("agendamento")}
              className="px-6 py-3.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full whitespace-nowrap flex items-center"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Agendar Consulta Agora
            </button>
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={restartQuiz}
              className="inline-flex items-center text-xs font-medium text-[#17212B]/70 hover:text-[#17212B]"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Refazer questionário
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center text-xs font-medium text-[#17212B]/70 hover:text-[#17212B]"
            >
              Imprimir resultado
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function CursosView({ setActiveTab, setClient }) {
  const handleAccessCourse = (courseTitle) => {
    setClient((prev) => ({
      ...prev,
      isLoggedIn: true,
      name: prev.name || "Visitante",
      courses: [
        ...prev.courses,
        { id: Date.now(), title: courseTitle, progress: 0, totalModules: 5 },
      ],
    }));
    setActiveTab("portal");
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold">
          Produtos Digitais
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#17212B]">
          Cursos e Workbooks
        </h1>
        <p className="font-serif italic text-lg text-[#5A2632]">
          Materiais assíncronos para explorar temas específicos no seu ritmo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-[#B8B0A7]/30 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs uppercase font-semibold text-[#5A2632] bg-[#5A2632]/10 px-3 py-1 rounded-full">
              Pilar Relacionamentos
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#17212B]">
              Relações: Conversas, Limites e Padrões
            </h3>
            <p className="text-sm text-[#17212B]/80 leading-relaxed">
              Compreenda os padrões comuns nas relações e pratique formas mais
              claras de comunicação assertiva e estabelecimento de limites
              saudáveis.
            </p>
            <ul className="space-y-2 text-xs text-[#17212B]/70 pt-2">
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
                Acesso imediato no Portal do Cliente
              </li>
            </ul>
          </div>
          <div className="pt-6 border-t border-[#B8B0A7]/20 flex items-center justify-between">
            <span className="font-serif text-2xl font-medium text-[#17212B]">
              R$ 197
            </span>
            <button
              onClick={() =>
                handleAccessCourse("Relações: Conversas, Limites e Padrões")
              }
              className="px-6 py-3 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all shadow-sm"
            >
              Adquirir Acesso
            </button>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-[#B8B0A7]/30 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs uppercase font-semibold text-[#5A2632] bg-[#5A2632]/10 px-3 py-1 rounded-full">
              Pilar Carreira
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#17212B]">
              Carreira: Escolhas em Meio à Incerteza
            </h3>
            <p className="text-sm text-[#17212B]/80 leading-relaxed">
              Organize suas escolhas profissionais, lide com o medo da falha e
              transforme reflexão em pequenos experimentos práticos de ação.
            </p>
            <ul className="space-y-2 text-xs text-[#17212B]/70 pt-2">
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
                Acesso imediato no Portal do Cliente
              </li>
            </ul>
          </div>
          <div className="pt-6 border-t border-[#B8B0A7]/20 flex items-center justify-between">
            <span className="font-serif text-2xl font-medium text-[#17212B]">
              R$ 197
            </span>
            <button
              onClick={() =>
                handleAccessCourse("Carreira: Escolhas em Meio à Incerteza")
              }
              className="px-6 py-3 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all shadow-sm"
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
        <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold">
          Sobre o Psicólogo
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#17212B]">
          Ronald • CRP 05/55133
        </h1>
        <p className="font-serif italic text-lg text-[#5A2632]">
          Psicologia clínica com rigor técnico, escuta próxima e linguagem
          acessível.
        </p>
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm space-y-6 text-sm sm:text-base text-[#17212B]/80 leading-relaxed">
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
            className="px-8 py-4 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all shadow-md inline-flex items-center"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Agendar Conversa Inicial
          </button>
        </div>
      </div>
    </div>
  );
}

function AgendamentoView({ setActiveTab, client, setClient }) {
  const [selectedDay, setSelectedDay] = useState("Quinta-feira");
  const [selectedTime, setSelectedTime] = useState("14:00");
  const [paymentMethod, setPaymentMethod] = useState("pix");
  const [patientName, setPatientName] = useState(client.name || "");
  const [patientEmail, setPatientEmail] = useState(client.email || "");
  const [confirmed, setConfirmed] = useState(false);

  const days = ["Segunda-feira", "Terça-feira", "Quinta-feira", "Sexta-feira"];
  const times = ["09:00", "11:00", "14:00", "16:00", "19:00"];

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    setClient((prev) => ({
      ...prev,
      isLoggedIn: true,
      name: patientName,
      email: patientEmail,
      nextSession: {
        id: `SESS-${Math.floor(1000 + Math.random() * 9000)}`,
        date: selectedDay,
        time: selectedTime,
        type: "Psicoterapia Individual Online",
        psychologist: "Ronald (CRP 05/55133)",
        paid: true,
      },
    }));
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm text-center space-y-6">
          <div className="w-14 h-14 rounded-full bg-[#5A2632]/10 text-[#5A2632] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-3xl font-normal text-[#17212B]">
            Solicitação Registrada
          </h2>
          <p className="text-sm text-[#17212B]/80 leading-relaxed">
            Seu horário ({selectedDay} às {selectedTime}) foi reservado. Você
            já pode acompanhar os detalhes no Portal do Cliente.
          </p>
          <button
            onClick={() => setActiveTab("portal")}
            className="px-8 py-3.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full"
          >
            Ir para o Portal do Cliente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold">
          Agenda Online
        </span>
        <h1 className="font-serif text-4xl font-normal text-[#17212B]">
          Agendar Consulta
        </h1>
        <p className="text-sm text-[#17212B]/70">
          Sessão individual online de 50 minutos • Psicólogo Ronald (CRP
          05/55133)
        </p>
      </div>

      <form
        onSubmit={handleConfirmBooking}
        className="bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-10 border border-[#B8B0A7]/30 shadow-sm space-y-8"
      >
        <div className="space-y-3">
          <label className="text-xs uppercase tracking-wider font-semibold text-[#5A2632] block">
            1. Escolha o dia da semana
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {days.map((day) => (
              <button
                type="button"
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`py-3 px-4 rounded-xl border text-xs font-semibold transition-all ${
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
          <label className="text-xs uppercase tracking-wider font-semibold text-[#5A2632] block">
            2. Escolha o horário (Brasília)
          </label>
          <div className="flex flex-wrap gap-3">
            {times.map((time) => (
              <button
                type="button"
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`py-2.5 px-5 rounded-full border text-xs font-semibold transition-all inline-flex items-center ${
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
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider font-semibold text-[#17212B]">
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
            <label className="text-xs uppercase tracking-wider font-semibold text-[#17212B]">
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
        </div>

        <div className="space-y-3">
          <label className="text-xs uppercase tracking-wider font-semibold text-[#5A2632] block">
            3. Forma de pagamento preferida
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
                <span className="text-xs font-semibold block">Pix</span>
                <span className="text-[11px] text-[#17212B]/60">
                  Confirmação rápida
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
                <span className="text-xs font-semibold block">
                  Cartão de Crédito
                </span>
                <span className="text-[11px] text-[#17212B]/60">
                  Link seguro
                </span>
              </div>
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-[#B8B0A7]/20 flex justify-end">
          <button
            type="submit"
            className="px-8 py-4 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full shadow-md"
          >
            Confirmar Horário
          </button>
        </div>
      </form>
    </div>
  );
}

function PortalClienteView({ client, setClient, setActiveTab }) {
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const displayName = emailInput.split("@")[0] || "Paciente";
    setClient((prev) => ({
      ...prev,
      isLoggedIn: true,
      name: prev.name || displayName,
      email: emailInput,
    }));
  };

  if (!client.isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-6 py-20">
        <form
          onSubmit={handleLogin}
          className="bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-10 border border-[#B8B0A7]/30 shadow-sm space-y-6"
        >
          <div className="space-y-2 text-center">
            <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold">
              Área Exclusiva
            </span>
            <h1 className="font-serif text-3xl font-normal text-[#17212B]">
              Portal do Cliente
            </h1>
            <p className="text-xs text-[#17212B]/70">
              Acesse suas sessões agendadas, recibos e materiais.
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider font-semibold text-[#17212B]">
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
              <label className="text-xs uppercase tracking-wider font-semibold text-[#17212B]">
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
            className="w-full py-3.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full shadow-sm"
          >
            Entrar
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#B8B0A7]/30 pb-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold">
            Portal do Cliente
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#17212B]">
            Olá, {client.name}
          </h1>
        </div>
        <button
          onClick={() =>
            setClient({
              isLoggedIn: false,
              name: "",
              email: "",
              nextSession: null,
              history: [],
              courses: [],
            })
          }
          className="inline-flex items-center text-xs uppercase tracking-wider font-semibold text-[#17212B]/70 hover:text-[#5A2632]"
        >
          <LogOut className="w-3.5 h-3.5 mr-1.5" />
          Sair
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Próxima Sessão */}
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-[#B8B0A7]/30 shadow-sm space-y-4">
            <h3 className="font-serif text-2xl font-normal text-[#17212B]">
              Próxima Sessão
            </h3>
            {client.nextSession ? (
              <div className="p-5 rounded-xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-[#5A2632] uppercase">
                    {client.nextSession.type}
                  </span>
                  <p className="text-sm font-semibold text-[#17212B]">
                    {client.nextSession.date} às {client.nextSession.time}
                  </p>
                  <p className="text-xs text-[#17212B]/70">
                    {client.nextSession.psychologist}
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("agendamento")}
                  className="px-5 py-2.5 bg-[#5A2632] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full inline-flex items-center"
                >
                  <Video className="w-3.5 h-3.5 mr-1.5" />
                  Acessar Sala
                </button>
              </div>
            ) : (
              <div className="p-6 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 text-center space-y-3">
                <p className="text-sm text-[#17212B]/70">
                  Você ainda não possui sessões agendadas.
                </p>
                <button
                  onClick={() => setActiveTab("agendamento")}
                  className="px-6 py-2.5 bg-[#5A2632] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full"
                >
                  Agendar Consulta
                </button>
              </div>
            )}
          </div>

          {/* Histórico de Sessões */}
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-[#B8B0A7]/30 shadow-sm space-y-4">
            <h3 className="font-serif text-2xl font-normal text-[#17212B]">
              Histórico de Sessões & Recibos
            </h3>
            {client.history.length > 0 ? (
              <div className="space-y-3">
                {client.history.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center p-4 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 text-xs"
                  >
                    <div>
                      <span className="font-semibold block text-[#17212B]">
                        Sessão de Psicoterapia ({item.date})
                      </span>
                      <span className="text-[#B8B0A7]">
                        Valor: {item.value} • Status: {item.status}
                      </span>
                    </div>
                    <button className="inline-flex items-center text-[#5A2632] font-semibold hover:underline">
                      <Download className="w-3.5 h-3.5 mr-1" /> Recibo
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#17212B]/60">
                Nenhum registro anterior encontrado.
              </p>
            )}
          </div>
        </div>

        {/* Coluna Lateral */}
        <div className="space-y-8">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-[#B8B0A7]/30 shadow-sm space-y-6">
            <h3 className="font-serif text-xl font-normal text-[#17212B]">
              Meus Cursos & Workbooks
            </h3>
            {client.courses.length > 0 ? (
              <div className="space-y-4">
                {client.courses.map((course) => (
                  <div
                    key={course.id}
                    className="p-4 rounded-xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/30 space-y-2"
                  >
                    <span className="text-xs font-semibold block text-[#17212B]">
                      {course.title}
                    </span>
                    <div className="w-full bg-[#B8B0A7]/20 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-[#5A2632] h-full"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[11px] text-[#B8B0A7]">
                      <span>{course.progress}% concluído</span>
                      <span className="text-[#5A2632] font-semibold cursor-pointer">
                        Acessar
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#17212B]/60">
                Você ainda não possui cursos ativos.
              </p>
            )}
            <button
              onClick={() => setActiveTab("cursos")}
              className="w-full py-2.5 border border-[#5A2632] text-[#5A2632] text-xs uppercase tracking-wider font-semibold rounded-full hover:bg-[#5A2632] hover:text-[#F3EEE7] transition-all"
            >
              Explorar Cursos
            </button>
          </div>

          <div className="bg-[#F3EEE7]/70 p-6 rounded-2xl border border-[#B8B0A7]/30 space-y-4 text-center">
            <h4 className="font-serif text-lg font-normal text-[#17212B]">
              Precisa marcar um novo horário?
            </h4>
            <button
              onClick={() => setActiveTab("agendamento")}
              className="w-full py-3 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full shadow-sm"
            >
              Agendar Nova Consulta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
