import React, { useState, useEffect } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronRight,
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
      { id: 1, text: "Quando algo me incomoda em uma relação importante, consigo falar sobre isso de uma maneira coerente com o que quero construir nessa relação.", invert: true },
      { id: 2, text: "Quando tenho medo de desagradar, decepcionar ou ser rejeitado, acabo deixando de dizer ou fazer coisas importantes para mim.", invert: false },
      { id: 3, text: "Consigo estabelecer limites mesmo quando isso pode gerar algum desconforto na relação.", invert: true },
      { id: 4, text: "Quando uma conversa ou situação fica difícil, costumo fazer algo para aliviar o desconforto naquele momento, mesmo que isso não resolva o problema depois.", invert: false },
      { id: 5, text: "Nas minhas relações, consigo perceber quando a maneira como estou agindo não está funcionando e experimentar outra forma de responder.", invert: true },
    ],
  },
  {
    id: "carreira",
    title: "Carreira",
    subtitle: "Escolhas profissionais, autonomia, direção e relação com o trabalho",
    icon: Briefcase,
    items: [
      { id: 6, text: "Tenho conseguido identificar o que gostaria de construir na minha vida profissional.", invert: true },
      { id: 7, text: "Mesmo sem ter certeza de que uma escolha profissional dará certo, consigo dar pequenos passos na direção que considero importante.", invert: true },
      { id: 8, text: "O medo de fracassar, escolher errado ou ser julgado costuma fazer com que eu adie decisões ou ações importantes para minha carreira.", invert: false },
      { id: 9, text: "Quando uma estratégia profissional não está funcionando, consigo experimentar uma maneira diferente de lidar com a situação.", invert: true },
      { id: 10, text: "Às vezes, faço algo para diminuir minha preocupação com o trabalho no momento, mas isso acaba criando mais problemas depois.", invert: false },
    ],
  },
  {
    id: "vida_pessoal",
    title: "Vida Pessoal",
    subtitle: "Autoconhecimento, hábitos, valores e presença no dia a dia",
    icon: User,
    items: [
      { id: 11, text: "Tenho conseguido identificar com alguma clareza o que é realmente importante para mim neste momento da vida.", invert: true },
      { id: 12, text: "Tenho conseguido transformar aquilo que considero importante em pequenas ações no meu dia a dia.", invert: true },
      { id: 13, text: "Quando pensamentos, sentimentos ou sensações desagradáveis aparecem, eles costumam determinar o que faço.", invert: false },
      { id: 14, text: "Frequentemente percebo que entro no automático e só depois me dou conta de como estava agindo.", invert: false },
      { id: 15, text: "Consigo reconhecer que estar passando por uma dificuldade não significa que essa dificuldade define quem eu sou.", invert: true },
    ],
  },
  {
    id: "situacoes_dificeis",
    title: "Lidando com Situações Difíceis",
    subtitle: "Flexibilidade psicológica, manejo de emoções e esquiva",
    icon: ShieldAlert,
    items: [
      { id: 16, text: "Quando um pensamento negativo aparece, consigo perceber que ele é um pensamento sem necessariamente agir de acordo com ele.", invert: true },
      { id: 17, text: "Consigo fazer algo que considero importante mesmo quando estou sentindo medo, ansiedade, vergonha ou insegurança.", invert: true },
      { id: 18, text: "Costumo evitar situações, conversas ou decisões principalmente para não sentir emoções desagradáveis.", invert: false },
      { id: 19, text: "Quando percebo que uma maneira de lidar com uma situação não está funcionando, consigo mudar minha estratégia.", invert: true },
      { id: 20, text: "Consigo perceber o que faço diante de uma situação difícil e o que costuma acontecer depois.", invert: false },
    ],
  },
  {
    id: "direcao",
    title: "Direção & Propósito",
    subtitle: "Coerência, valores e pequenos passos com significado",
    icon: Compass,
    items: [
      { id: 21, text: "Tenho conseguido agir de maneiras que combinam com o tipo de pessoa que quero ser.", invert: true },
      { id: 22, text: "Tenho percebido uma distância entre a vida que estou vivendo e a vida que gostaria de construir.", invert: false },
      { id: 23, text: "Algumas formas que encontrei para lidar com meus problemas funcionam no curto prazo, mas acabam me afastando do que considero importante.", invert: false },
      { id: 24, text: "Mesmo quando não consigo mudar uma situação imediatamente, consigo encontrar alguma maneira de agir de acordo com aquilo que é importante para mim.", invert: true },
      { id: 25, text: "Tenho conseguido identificar um próximo passo que gostaria de dar na minha vida.", invert: true },
    ],
  },
];

const INITIAL_CLIENT = {
  isLoggedIn: false,
  name: "Mariana Souza",
  email: "mariana.souza@email.com",
  phone: "(21) 99887-6655",
  nextSession: {
    id: "SESS-8921",
    date: "12/11/2026",
    time: "14:00",
    type: "Psicoterapia Individual Online",
    psychologist: "Ronald (CRP 05/55133)",
    meetUrl: "https://meet.google.com/oir-psic-ronald",
    paid: true,
  },
  history: [
    { id: "REC-102", date: "05/11/2026", value: "R$ 220,00", status: "Concluída", invoiceUrl: "#" },
    { id: "REC-098", date: "29/10/2026", value: "R$ 220,00", status: "Concluída", invoiceUrl: "#" },
  ],
  courses: [
    { id: 1, title: "Relações: Conversas, Limites e Padrões", progress: 65, totalModules: 5 },
  ],
};

export default function App() {
  const [activeTab, setActiveTab] = useState("inicio");
  const [selectedTheme, setSelectedTheme] = useState("relacionamentos");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [client, setClient] = useState(INITIAL_CLIENT);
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
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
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
      setCurrentBlockIndex((prev) => prev - 1);
      setCurrentQuestionIndex(BLOCKS[currentBlockIndex - 1].items.length - 1);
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
    BLOCKS.forEach((block) => {
      let blockSum = 0;
      block.items.forEach((item) => {
        const raw = answers[item.id] || 3;
        const score = item.invert ? 6 - raw : raw;
        transformed[item.id] = score;
        blockSum += score;
      });
      scores[block.id] = parseFloat((blockSum / block.items.length).toFixed(2));
    });

    const contextScores = [
      { key: "relacionamentos", name: "Relacionamentos", score: scores.relacionamentos },
      { key: "carreira", name: "Carreira", score: scores.carreira },
      { key: "vida_pessoal", name: "Vida Pessoal", score: scores.vida_pessoal },
    ];
    contextScores.sort((a, b) => b.score - a.score);
    const highestContext = contextScores[0];
    const secondContext = contextScores[1];

    const avoidanceItems = [2, 4, 8, 10, 13, 18, 23];
    const avgAvoidance =
      avoidanceItems.reduce((acc, id) => acc + (transformed[id] || 3), 0) / avoidanceItems.length;

    const flexItems = [5, 9, 19, 24];
    const avgFlex =
      flexItems.reduce((acc, id) => acc + (transformed[id] || 3), 0) / flexItems.length;

    let feedbackModel = 8;
    if (highestContext.score - secondContext.score > 0.4) {
      feedbackModel = avgAvoidance >= 3.4 ? 2 : 1;
    } else if (scores.direcao <= 2.5 && (scores.relacionamentos > 3 || scores.carreira > 3)) {
      feedbackModel = 3;
    } else if (scores.direcao > 3.4) {
      feedbackModel = 4;
    } else if (avgFlex <= 2.5 && (scores.relacionamentos > 3 || scores.carreira > 3)) {
      feedbackModel = 5;
    } else if (avgAvoidance >= 3.5) {
      feedbackModel = 6;
    } else if (avgFlex <= 2.6) {
      feedbackModel = 7;
    } else {
      feedbackModel = 8;
    }

    return { scores, highestContext, feedbackModel, transformed };
  };

  return (
    <div className="min-h-screen bg-[#F3EEE7] text-[#17212B] font-sans flex flex-col justify-between selection:bg-[#C49A9A] selection:text-[#17212B]">
      {/* Cabeçalho */}
      <header className="border-b border-[#B8B0A7]/30 bg-[#F3EEE7]/95 backdrop-blur-md sticky top-0 z-50 transition-all">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => setActiveTab("inicio")}
          >
            <span className="font-serif text-2xl sm:text-3xl tracking-tight font-semibold text-[#17212B]">
              oiro
            </span>
            <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold border-l border-[#B8B0A7] pl-3">
              psicologia
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-7 text-xs uppercase tracking-wider font-medium text-[#17212B]/80">
            <button
              onClick={() => setActiveTab("inicio")}
              className={`transition-colors hover:text-[#5A2632] pb-1 border-b-2 ${
                activeTab === "inicio" ? "border-[#5A2632] text-[#5A2632]" : "border-transparent"
              }`}
            >
              Início
            </button>
            <button
              onClick={() => setActiveTab("terapia")}
              className={`transition-colors hover:text-[#5A2632] pb-1 border-b-2 ${
                activeTab === "terapia" ? "border-[#5A2632] text-[#5A2632]" : "border-transparent"
              }`}
            >
              Terapia Online
            </button>
            <button
              onClick={() => setActiveTab("temas")}
              className={`transition-colors hover:text-[#5A2632] pb-1 border-b-2 ${
                activeTab === "temas" ? "border-[#5A2632] text-[#5A2632]" : "border-transparent"
              }`}
            >
              Temas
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
                activeTab === "cursos" ? "border-[#5A2632] text-[#5A2632]" : "border-transparent"
              }`}
            >
              Cursos
            </button>
            <button
              onClick={() => setActiveTab("sobre")}
              className={`transition-colors hover:text-[#5A2632] pb-1 border-b-2 ${
                activeTab === "sobre" ? "border-[#5A2632] text-[#5A2632]" : "border-transparent"
              }`}
            >
              Sobre o Rô
            </button>
          </nav>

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

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#17212B]"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#F3EEE7] border-b border-[#B8B0A7]/30 px-6 py-6 space-y-4 shadow-lg animate-fadeIn">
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
              onClick={() => setActiveTab("temas")}
              className="block text-sm uppercase tracking-wider font-medium text-[#17212B] py-2"
            >
              Temas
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
              Área do Cliente (Login)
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
        {activeTab === "inicio" && (
          <HomeView setActiveTab={setActiveTab} setSelectedTheme={setSelectedTheme} />
        )}
        {activeTab === "terapia" && <TerapiaView setActiveTab={setActiveTab} />}
        {activeTab === "temas" && (
          <TemasView
            selectedTheme={selectedTheme}
            setSelectedTheme={setSelectedTheme}
            setActiveTab={setActiveTab}
          />
        )}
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
        {activeTab === "cursos" && <CursosView setActiveTab={setActiveTab} setClient={setClient} />}
        {activeTab === "sobre" && <SobreView setActiveTab={setActiveTab} />}
        {activeTab === "agendamento" && (
          <AgendamentoAutomatedView setActiveTab={setActiveTab} client={client} setClient={setClient} />
        )}
        {activeTab === "portal" && (
          <PortalClienteView client={client} setClient={setClient} setActiveTab={setActiveTab} />
        )}
      </main>

      {/* Rodapé */}
      <footer className="border-t border-[#B8B0A7]/30 bg-[#17212B] text-[#F3EEE7] py-12 px-6 mt-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-3 md:col-span-1">
            <span className="font-serif text-2xl font-semibold tracking-tight text-[#F3EEE7]">
              oiro
            </span>
            <span className="text-xs uppercase tracking-widest text-[#C49A9A] block">
              psicologia
            </span>
            <p className="text-xs text-[#F3EEE7]/70 leading-relaxed pt-2">
              Um espaço para conversar sobre aquilo que normalmente fica difícil de colocar em palavras.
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
                  Agendamento Automático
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
              Identificação Profissional
            </h4>
            <p className="text-xs text-[#F3EEE7]/80 leading-relaxed">
              <strong className="text-[#F3EEE7] block">Psicólogo Ronald</strong>
              CRP 05/55133
              <br />
              Serviços prestados estritamente em conformidade com o Código de Ética Profissional do Psicólogo (CFP).
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto p-4 rounded-xl bg-[#5A2632]/40 border border-[#C49A9A]/20 text-xs text-[#F3EEE7]/90 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-[#C49A9A] flex-shrink-0" />
            <p>
              <strong>Atenção:</strong> Este site e o questionário não realizam atendimento de urgência ou emergência. Em caso de crise aguda ou risco de vida, ligue imediatamente para o{" "}
              <strong>CVV (188)</strong> ou procure o pronto-socorro mais próximo.
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-8 border-t border-[#F3EEE7]/10 flex flex-col sm:flex-row justify-between items-center text-xs text-[#F3EEE7]/60 space-y-3 sm:space-y-0">
          <p>© 2026 Oiro Psicologia • Psicólogo Ronald (CRP 05/55133). Todos os direitos reservados.</p>
          <div className="flex space-x-6">
            <span className="hover:text-[#F3EEE7] cursor-pointer">Política de Privacidade</span>
            <span className="hover:text-[#F3EEE7] cursor-pointer">Termos do Contrato Terapêutico</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function HomeView({ setActiveTab, setSelectedTheme }) {
  return (
    <div className="space-y-20 animate-fadeIn">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-2 bg-[#C49A9A]/15 px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#5A2632]" />
            <span className="text-xs uppercase tracking-wider text-[#5A2632] font-semibold">
              Psicologia humana, direta e contemporânea
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[#17212B] leading-[1.15] tracking-tight">
            Oi, sou o Rô. Psicólogo.
          </h1>
          <p className="font-serif italic text-xl sm:text-2xl text-[#5A2632] leading-relaxed">
            Mas também a pessoa que conversa com você sobre aquilo que normalmente fica difícil de colocar em palavras.
          </p>
          <p className="text-base text-[#17212B]/80 leading-relaxed max-w-xl">
            Nem sempre é fácil entender o que está acontecendo com a gente. Às vezes ajuda ter um lugar seguro, ético e sem julgamentos para conversar sobre suas relações, escolhas profissionais e a vida que você quer construir.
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
                "A psicologia não precisa de fórmulas prontas ou rótulos distantes. Ela acontece na conversa genuína e na investigação cuidadosa da nossa história."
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
      </section>

      {/* Os Três Pilares */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold">
            Os Três Pilares da Marca
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#17212B]">
            Onde focamos nossa atenção
          </h2>
          <p className="text-sm text-[#17212B]/70">
            Acompanhamento voltado para as áreas mais recorrentes e transformadoras da vida adulta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            onClick={() => {
              setSelectedTheme("relacionamentos");
              setActiveTab("temas");
            }}
            className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl border border-[#B8B0A7]/30 hover:border-[#5A2632] transition-all cursor-pointer group shadow-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-[#5A2632]/10 text-[#5A2632] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-[#17212B] mb-3">Relacionamentos</h3>
            <p className="text-sm text-[#17212B]/70 leading-relaxed mb-6">
              Compreender padrões de vínculo, conversas difíceis, estabelecimento de limites e intimidade nas relações significativas.
            </p>
            <span className="inline-flex items-center text-xs uppercase tracking-wider font-semibold text-[#5A2632] group-hover:translate-x-1 transition-transform">
              <span>Explorar pilar</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </span>
          </div>

          <div
            onClick={() => {
              setSelectedTheme("carreira");
              setActiveTab("temas");
            }}
            className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl border border-[#B8B0A7]/30 hover:border-[#5A2632] transition-all cursor-pointer group shadow-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-[#5A2632]/10 text-[#5A2632] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-[#17212B] mb-3">Carreira</h3>
            <p className="text-sm text-[#17212B]/70 leading-relaxed mb-6">
              Transições profissionais, inseguranças, procrastinação, autonomia e critérios para escolhas alinhadas com seus valores.
            </p>
            <span className="inline-flex items-center text-xs uppercase tracking-wider font-semibold text-[#5A2632] group-hover:translate-x-1 transition-transform">
              <span>Explorar pilar</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </span>
          </div>

          <div
            onClick={() => {
              setSelectedTheme("vida_pessoal");
              setActiveTab("temas");
            }}
            className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl border border-[#B8B0A7]/30 hover:border-[#5A2632] transition-all cursor-pointer group shadow-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-[#5A2632]/10 text-[#5A2632] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <User className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-[#17212B] mb-3">Vida Pessoal</h3>
            <p className="text-sm text-[#17212B]/70 leading-relaxed mb-6">
              Autoconhecimento, hábitos, autocuidado, identidade em contexto e clareza sobre o que realmente importa no seu dia a dia.
            </p>
            <span className="inline-flex items-center text-xs uppercase tracking-wider font-semibold text-[#5A2632] group-hover:translate-x-1 transition-transform">
              <span>Explorar pilar</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </span>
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
              Escolha seu horário na agenda oficial do Psicólogo Ronald, conclua a triagem e receba o link da videochamada no seu e-mail e portal do cliente.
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
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-12 animate-fadeIn">
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold">
          Serviço Principal
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#17212B]">
          Psicoterapia Individual Online
        </h1>
        <p className="font-serif italic text-lg text-[#5A2632]">
          Atendimento adulto conduzido pelo Psicólogo Ronald (CRP 05/55133).
        </p>
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm space-y-8">
        <div className="space-y-4 text-sm sm:text-base text-[#17212B]/80 leading-relaxed">
          <p>
            A terapia pode ser um espaço para olhar com mais cuidado para situações que se repetem, escolhas que parecem difíceis e sentimentos que nem sempre são simples de organizar. O trabalho começa pelo que está acontecendo na sua vida, no seu contexto e nas relações que você constrói.
          </p>
          <p>
            Não existe uma fórmula pronta: o processo é construído em conjunto, com objetivos e caminhos revistos ao longo do acompanhamento. O atendimento é 100% online, permitindo que você participe de onde estiver, com total sigilo e segurança profissional.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#B8B0A7]/20">
          <div className="p-5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 space-y-2">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#5A2632]">
              Formato e Duração
            </h4>
            <p className="text-xs text-[#17212B]/70 leading-relaxed">
              Sessões individuais semanais ou quinzenais (50 minutos de duração), via ambiente virtual seguro (Google Meet de alta criptografia).
            </p>
          </div>
          <div className="p-5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/20 space-y-2">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#5A2632]">
              Abordagem Científica
            </h4>
            <p className="text-xs text-[#17212B]/70 leading-relaxed">
              Fundamentada na Análise do Comportamento e na Terapia de Aceitação e Compromisso (ACT), focada na promoção de flexibilidade psicológica.
            </p>
          </div>
        </div>

        <div className="pt-6 text-center">
          <button
            onClick={() => setActiveTab("agendamento")}
            className="px-8 py-4 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all shadow-md inline-flex items-center group"
          >
            <Calendar className="w-4 h-4 mr-2" />
            <span>Agendar Primeira Sessão Automatizada</span>
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}

function TemasView({ selectedTheme, setSelectedTheme, setActiveTab }) {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-12 animate-fadeIn">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold">
          Pilares Editoriais
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#17212B]">Explorando os Temas</h1>
        <p className="font-serif italic text-lg text-[#5A2632]">
          Conflitos, transições e escolhas que moldam a nossa experiência cotidiana.
        </p>
      </div>

      <div className="flex justify-center border-b border-[#B8B0A7]/30 pb-4 space-x-2 sm:space-x-6 flex-wrap gap-y-2">
        {[
          { id: "relacionamentos", label: "Relacionamentos", icon: Heart },
          { id: "carreira", label: "Carreira", icon: Briefcase },
          { id: "vida_pessoal", label: "Vida Pessoal", icon: User },
        ].map((tab) => {
          const IconComponent = tab.icon;
          const isActive = selectedTheme === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedTheme(tab.id)}
              className={`flex items-center px-5 py-3 rounded-full text-xs uppercase tracking-wider font-semibold transition-all ${
                isActive
                  ? "bg-[#5A2632] text-[#F3EEE7] shadow-sm"
                  : "bg-white/60 text-[#17212B] hover:bg-white border border-[#B8B0A7]/30"
              }`}
            >
              <IconComponent className="w-4 h-4 mr-2" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm space-y-8 animate-fadeIn">
        {selectedTheme === "relacionamentos" && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl text-[#17212B]">
              Relacionamentos: Limites, Padrões e Conexão
            </h2>
            <p className="text-sm sm:text-base text-[#17212B]/80 leading-relaxed">
              Relações importantes podem trazer proximidade, apoio, conflito, dúvidas e frustração. Às vezes, certos padrões se repetem: evitar conversas difíceis, ceder além do que gostaria, ter dificuldade para estabelecer limites ou não conseguir expressar o que precisa.
            </p>
            <p className="text-sm sm:text-base text-[#17212B]/80 leading-relaxed">
              A terapia e a reflexão direcionada ajudam a compreender esses padrões inconscientes, reconhecer expectativas e experimentar outras formas mais claras e honestas de se posicionar.
            </p>
          </div>
        )}

        {selectedTheme === "carreira" && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl text-[#17212B]">
              Carreira: Escolhas em Meio à Incerteza
            </h2>
            <p className="text-sm sm:text-base text-[#17212B]/80 leading-relaxed">
              Trabalho e carreira envolvem muito mais do que escolher uma profissão. Passam por identidade, segurança, expectativas, reconhecimento, autonomia e incerteza.
            </p>
            <p className="text-sm sm:text-base text-[#17212B]/80 leading-relaxed">
              Quando decisões são adiadas ou a insatisfação se mantém, pode ser útil compreender o que está influenciando suas escolhas e quais pequenos passos fazem sentido no seu contexto atual.
            </p>
          </div>
        )}

        {selectedTheme === "vida_pessoal" && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl text-[#17212B]">
              Vida Pessoal: Autoconhecimento e Valores
            </h2>
            <p className="text-sm sm:text-base text-[#17212B]/80 leading-relaxed">
              Autoconhecimento não é encontrar uma definição definitiva sobre quem você é. É observar como você vive, o que orienta suas escolhas diárias, quais hábitos se repetem e o que gostaria de construir.
            </p>
            <p className="text-sm sm:text-base text-[#17212B]/80 leading-relaxed">
              Esse olhar atento pode abrir espaço para decisões mais conscientes e ações coerentes com o que realmente importa para você.
            </p>
          </div>
        )}

        <div className="pt-6 border-t border-[#B8B0A7]/20 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-xs text-[#B8B0A7]">
            Deseja investigar como esse tema se manifesta na sua rotina?
          </span>
          <button
            onClick={() => setActiveTab("questionario")}
            className="px-6 py-3 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all"
          >
            Fazer o Questionário Gratuito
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
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      {quizState === "welcome" && (
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm space-y-8 animate-fadeIn">
          <div className="inline-flex items-center space-x-2 bg-[#F3EEE7] px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#5A2632]" />
            <span className="text-xs uppercase tracking-wider text-[#5A2632] font-semibold">
              Ferramenta Autoral de Autorreflexão
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#17212B] leading-tight">
            Como você está?
          </h1>
          <p className="font-serif italic text-lg sm:text-xl text-[#5A2632] leading-relaxed">
            Nem sempre é fácil perceber o que está acontecendo com a gente quando estamos no meio da situação.
          </p>
          <p className="text-sm sm:text-base text-[#17212B]/80 leading-relaxed">
            Responda algumas perguntas sobre seu momento atual. No final, você recebe uma devolutiva para ajudar a observar quais áreas podem estar pedindo atenção e como você tem lidado com elas. Leva cerca de 5 a 7 minutos.
          </p>

          <div className="p-5 rounded-xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/20 space-y-2">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#17212B]">
              Instruções de preenchimento
            </h4>
            <p className="text-xs text-[#17212B]/70 leading-relaxed">
              Pense nas últimas 4 semanas. Não existem respostas certas ou erradas. Responda considerando o que tem acontecido de verdade, e não o que gostaria que acontecesse.
            </p>
          </div>

          <div className="pt-6 border-t border-[#B8B0A7]/20 flex justify-between items-center">
            <span className="text-xs text-[#B8B0A7]">25 itens • 100% Sigiloso</span>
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
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-10 border border-[#B8B0A7]/30 shadow-sm space-y-8 animate-fadeIn">
          <div>
            <div className="flex justify-between items-center text-xs text-[#B8B0A7] mb-2 font-medium">
              <span className="uppercase text-[#5A2632] font-semibold">{currentBlock.title}</span>
              <span>
                Pergunta {currentGlobalIndex + 1} de {totalQuestions}
              </span>
            </div>
            <div className="w-full bg-[#F3EEE7] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#5A2632] h-full transition-all duration-300 rounded-full"
                style={{ width: `${((currentGlobalIndex + 1) / totalQuestions) * 100}%` }}
              />
            </div>
          </div>

          <div className="min-h-[120px] flex items-center">
            <h3 className="font-serif text-xl sm:text-2xl text-[#17212B] leading-snug">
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
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mr-4 ${
                      isSelected ? "bg-[#F3EEE7] text-[#5A2632]" : "bg-[#B8B0A7]/20 text-[#17212B]"
                    }`}
                  >
                    {opt.value}
                  </span>
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-between items-center pt-6 border-t border-[#B8B0A7]/20">
            <button
              onClick={handlePrev}
              className="inline-flex items-center text-xs font-medium text-[#17212B]/70 hover:text-[#17212B]"
            >
              <ArrowLeft className="w-4 h-4 mr-1.5" />
              Voltar
            </button>
            <button
              onClick={handleNext}
              disabled={!answers[currentQuestion.id]}
              className={`px-6 py-3 text-xs uppercase tracking-wider font-semibold rounded-full transition-all ${
                answers[currentQuestion.id]
                  ? "bg-[#5A2632] text-[#F3EEE7] hover:bg-[#461d27] shadow-sm"
                  : "bg-[#B8B0A7]/30 text-[#B8B0A7] cursor-not-allowed"
              }`}
            >
              {currentGlobalIndex === totalQuestions - 1 ? "Ver Devolutiva" : "Próxima"}
            </button>
          </div>
        </div>
      )}

      {quizState === "result" && (
        <ResultScreen results={calculateResults()} onRestart={restartQuiz} setActiveTab={setActiveTab} />
      )}
    </div>
  );
}

function ResultScreen({ results, onRestart, setActiveTab }) {
  const { scores, highestContext, feedbackModel } = results;
  const FEEDBACK_MODELS = {
    1: {
      title: "Uma área da sua vida parece estar pedindo mais atenção",
      summary: `Suas respostas indicam que o pilar de ${highestContext.name} tem sido o principal ponto de tensão ou desgaste emocional no momento.`,
      pattern: "É comum nos vermos presos em um ritmo onde tentamos dar conta de tudo, mas certas áreas acabam cobrando uma conta mais alta.",
      action: "Tente escolher uma situação específica recente nessa área e observe: o que você gostaria de dizer ou fazer que tem ficado guardado?",
    },
    2: {
      title: "Demanda e esquiva aparecem juntas no seu momento atual",
      summary: `Notei um contraste claro: o pilar de ${highestContext.name} apresenta bastante desconforto e, ao mesmo tempo, aparecem formas de evitar conversas ou decisões difíceis.`,
      pattern: "Evitar o desconforto traz um alívio imediato no curto prazo, mas costuma manter o problema intacto e criar mais preocupações no futuro.",
      action: "Identifique um pequeno passo em que você possa encarar uma conversa ou escolha, mesmo sentindo um pouco de desconforto ou receio.",
    },
    3: {
      title: "Você identifica o que importa, mas agir tem sido um desafio",
      summary: "Existe clareza sobre o que você deseja construir ou sobre seus valores, porém colocar isso em prática no dia a dia tem esbarrado em barreiras.",
      pattern: "A ansiedade ou o medo de errar costumam nos paralisar, fazendo com que a distância entre o que queremos e o que vivemos pareça maior.",
      action: "Divida um objetivo importante em um experimento microscópico para esta semana. O objetivo não é ser perfeito, é só se movimentar.",
    },
    4: {
      title: "Talvez seja hora de entender melhor o que é importante",
      summary: "As respostas sugerem uma sensação de desorientação ou rotina no 'piloto automático', onde fica difícil reconhecer direções claras.",
      pattern: "Quando vivemos atendendo apenas às expectativas externas ou urgências dos outros, nossa própria voz e necessidades ficam em segundo plano.",
      action: "Reserve 15 minutos esta semana sem telas ou distrações. Pergunte-se: o que me traria mais sentido se eu fizesse hoje?",
    },
    5: {
      title: "Há desconforto, mas você continua se movimentando",
      summary: "Embora existam desafios, há um recurso precioso nas suas respostas: a capacidade de agir apesar da dúvida ou insegurança.",
      pattern: "Reconhecer que você já possui flexibilidade ajuda a atravessar momentos de transição sem ser arrastado pela autocrítica.",
      action: "Continue observando quais estratégias funcionaram bem nas últimas semanas e fortaleça os hábitos que alimentam sua autonomia.",
    },
    6: {
      title: "Algumas estratégias aliviam agora, mas cobram um preço depois",
      summary: "Respostas relacionadas à esquiva emocional se destacaram. É muito humano buscar alívio rápido quando a ansiedade ou o cansaço apertam.",
      pattern: "O risco de usar o alívio imediato como regra é que nos afastamos do que realmente importa e criamos novos ciclos de preocupação.",
      action: "Da próxima vez que sentir vontade de adiar algo difícil, faça uma pausa de 3 respirações e pergunte: isso me aproxima ou me afasta de quem quero ser?",
    },
    7: {
      title: "Você percebe padrões e pode experimentar alternativas",
      summary: "Suas respostas mostram boa consciência funcional: você consegue notar como age e percebe os impactos do seu comportamento.",
      pattern: "Notar os próprios padrões sem se julgar é o primeiro e mais importante passo para testar caminhos mais leves e coerentes.",
      action: "Aproveite esta clareza para escolher uma única dinâmica incômoda e experimentar responder de forma propositalmente diferente.",
    },
    8: {
      title: "Seus três pilares apresentam um equilíbrio consciente",
      summary: "Nenhuma área se destacou de maneira isolada com índices altos de sofrimento ou esquiva. Suas respostas indicam boa flexibilidade e presença.",
      pattern: "Mesmo em fases equilibradas, manter espaços de conversa e reflexão previne que entremos no automático sem perceber.",
      action: "Cultive o hábito de revisar seus valores periodicamente para garantir que suas escolhas continuem alinhadas com seu momento de vida.",
    },
  };

  const currentFeedback = FEEDBACK_MODELS[feedbackModel] || FEEDBACK_MODELS[8];

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm space-y-6">
        <div className="inline-flex items-center space-x-2 bg-[#5A2632]/10 px-3.5 py-1.5 rounded-full">
          <CheckCircle2 className="w-4 h-4 text-[#5A2632]" />
          <span className="text-xs uppercase tracking-wider text-[#5A2632] font-semibold">
            Devolutiva Personalizada
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl text-[#17212B]">{currentFeedback.title}</h1>
        <p className="text-sm sm:text-base text-[#17212B]/80 leading-relaxed border-l-2 border-[#5A2632] pl-4 italic font-serif">
          {currentFeedback.summary}
        </p>

        <div className="pt-6 border-t border-[#B8B0A7]/20 space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B8B0A7] mb-3">
            Panorama dos Pilares:
          </h4>
          {[
            { label: "Relacionamentos", score: scores.relacionamentos },
            { label: "Carreira", score: scores.carreira },
            { label: "Vida Pessoal", score: scores.vida_pessoal },
          ].map((item) => {
            const percent = Math.round(((item.score - 1) / 4) * 100);
            return (
              <div key={item.label} className="flex items-center text-xs sm:text-sm">
                <span className="w-32 font-medium text-[#17212B]">{item.label}</span>
                <div className="flex-grow mx-3 bg-[#F3EEE7] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#5A2632] h-full rounded-full" style={{ width: `${percent}%` }} />
                </div>
                <span className="w-8 text-right font-semibold text-[#5A2632]">
                  {item.score.toFixed(1)}
                </span>
              </div>
            );
          })}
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
      </div>

      <div className="bg-[#17212B] text-[#F3EEE7] rounded-2xl p-8 sm:p-10 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-widest text-[#C49A9A] font-semibold">
            Quer conversar sobre o resultado?
          </span>
          <h3 className="font-serif text-2xl">Agende sua consulta com o Psicólogo Ronald</h3>
          <p className="text-xs sm:text-sm text-[#F3EEE7]/80">
            Escolha o melhor dia e horário com confirmação automática.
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
          onClick={onRestart}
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
  );
}

function CursosView({ setActiveTab, setClient }) {
  const handleBuyCourse = (courseTitle) => {
    setClient((prev) => ({
      ...prev,
      isLoggedIn: true,
      courses: [
        ...prev.courses,
        { id: Date.now(), title: courseTitle, progress: 0, totalModules: 5 },
      ],
    }));
    setActiveTab("portal");
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-12 animate-fadeIn">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold">
          Produtos Digitais
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#17212B]">Cursos e Workbooks</h1>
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
            <h3 className="font-serif text-2xl sm:text-3xl text-[#17212B]">
              Relações: Conversas, Limites e Padrões
            </h3>
            <p className="text-sm text-[#17212B]/80 leading-relaxed">
              Compreenda os padrões comuns nas relações e pratique formas mais claras de comunicação assertiva e estabelecimento de limites saudáveis.
            </p>
            <ul className="space-y-2 text-xs text-[#17212B]/70 pt-2">
              <li className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5A2632] mr-2" /> 5 Módulos práticos em vídeo
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5A2632] mr-2" /> Workbook de exercícios de reflexão
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5A2632] mr-2" /> Acesso imediato no Portal do Cliente
              </li>
            </ul>
          </div>
          <div className="pt-6 border-t border-[#B8B0A7]/20 flex items-center justify-between">
            <span className="font-serif text-2xl font-medium text-[#17212B]">R$ 197</span>
            <button
              onClick={() => handleBuyCourse("Relações: Conversas, Limites e Padrões")}
              className="px-6 py-3 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all shadow-sm"
            >
              Comprar e Acessar Agora
            </button>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-[#B8B0A7]/30 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs uppercase font-semibold text-[#5A2632] bg-[#5A2632]/10 px-3 py-1 rounded-full">
              Pilar Carreira
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#17212B]">
              Carreira: Escolhas em Meio à Incerteza
            </h3>
            <p className="text-sm text-[#17212B]/80 leading-relaxed">
              Organize suas escolhas profissionais, lide com o medo da falha e transforme reflexão em pequenos experimentos práticos de ação.
            </p>
            <ul className="space-y-2 text-xs text-[#17212B]/70 pt-2">
              <li className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5A2632] mr-2" /> Roteiro passo a passo para transições
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5A2632] mr-2" /> Ferramentas de mapeamento de valores
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5A2632] mr-2" /> Liberação automática na área de membros
              </li>
            </ul>
          </div>
          <div className="pt-6 border-t border-[#B8B0A7]/20 flex items-center justify-between">
            <span className="font-serif text-2xl font-medium text-[#17212B]">R$ 197</span>
            <button
              onClick={() => handleBuyCourse("Carreira: Escolhas em Meio à Incerteza")}
              className="px-6 py-3 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all shadow-sm"
            >
              Comprar e Acessar Agora
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SobreView({ setActiveTab }) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-12 animate-fadeIn">
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold">
          Quem conduz a prática
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#17212B]">
          Sobre o Psicólogo Ronald
        </h1>
        <p className="font-serif italic text-lg text-[#5A2632]">
          CRP 05/55133 • Prática científica e sensibilidade clínica.
        </p>
      </div>

      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm space-y-8">
        <div className="space-y-4 text-sm sm:text-base text-[#17212B]/80 leading-relaxed">
          <p>
            Oi, sou o Rô (Ronald). Psicólogo. Gosto de pensar a Psicologia como um espaço de investigação e conversa — não para encaixar pessoas em explicações prontas, mas para compreender o que acontece em suas vidas e construir possibilidades reais.
          </p>
          <p>
            Meu trabalho dialoga diretamente com a ciência psicológica baseada em evidências, com ênfase na Análise do Comportamento e na Terapia de Aceitação e Compromisso (ACT). Entendo que o ambiente terapêutico deve ser ético, seguro e acolhedor, onde a tecnologia atua para facilitar a comunicação e garantir sua privacidade.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/20 space-y-3">
          <h4 className="text-xs uppercase tracking-wider font-semibold text-[#17212B]">
            Credenciais e Inscrição Profissional
          </h4>
          <p className="text-xs text-[#17212B]/70 leading-relaxed">
            • Psicólogo Inscrito no Conselho Regional de Psicologia: <strong>CRP 05/55133</strong>
            <br />• Cadastro Ativo na Plataforma e-Psi (Autorizado para Telepsicoterapia)
            <br />• Especialização em Terapias Comportamentais Contextuais (ACT e FAP)
            <br />• Atendimento exclusivo para adultos via ambiente criptografado
          </p>
        </div>

        <div className="pt-4 text-center">
          <button
            onClick={() => setActiveTab("agendamento")}
            className="px-8 py-4 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all shadow-md inline-flex items-center"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Agendar Horário na Agenda
          </button>
        </div>
      </div>
    </div>
  );
}

function AgendamentoAutomatedView({ setActiveTab, client, setClient }) {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState("12/11/2026");
  const [selectedTime, setSelectedTime] = useState("14:00");
  const [paymentMethod, setPaymentMethod] = useState("pix");
  const [triage, setTriage] = useState({
    name: client.isLoggedIn ? client.name : "",
    email: client.isLoggedIn ? client.email : "",
    phone: client.isLoggedIn ? client.phone : "",
    reason: "relacionamentos",
    agreedTerms: false,
  });

  const availableTimes = ["09:00", "10:30", "14:00", "15:30", "17:00", "18:30"];

  const handleConfirmBooking = () => {
    const newSession = {
      id: `SESS-${Math.floor(1000 + Math.random() * 9000)}`,
      date: selectedDate,
      time: selectedTime,
      type: "Psicoterapia Individual Online",
      psychologist: "Ronald (CRP 05/55133)",
      meetUrl: `https://meet.google.com/oir-psic-ronald-${Math.floor(100 + Math.random() * 900)}`,
      paid: true,
    };

    setClient((prev) => ({
      ...prev,
      isLoggedIn: true,
      name: triage.name || prev.name,
      email: triage.email || prev.email,
      nextSession: newSession,
      history: [
        {
          id: `REC-${Math.floor(100 + Math.random() * 900)}`,
          date: selectedDate,
          value: "R$ 220,00",
          status: "Concluída",
          invoiceUrl: "#",
        },
        ...prev.history,
      ],
    }));
    setStep(4);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 space-y-8 animate-fadeIn">
      <div className="text-center space-y-3">
        <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold">
          Agendamento 100% Automatizado
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#17212B]">
          Agendar Consulta de Psicoterapia
        </h1>
        <p className="text-xs sm:text-sm text-[#17212B]/70">
          Atendimento com o Psicólogo Ronald • CRP 05/55133
        </p>
      </div>

      <div className="flex justify-between items-center border-b border-[#B8B0A7]/30 pb-4 text-xs font-semibold uppercase tracking-wider text-[#B8B0A7]">
        <span className={step >= 1 ? "text-[#5A2632]" : ""}>1. Data & Horário</span>
        <span className={step >= 2 ? "text-[#5A2632]" : ""}>2. Triagem & Contrato</span>
        <span className={step >= 3 ? "text-[#5A2632]" : ""}>3. Pagamento</span>
        <span className={step === 4 ? "text-[#5A2632]" : ""}>4. Confirmação</span>
      </div>

      {step === 1 && (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 border border-[#B8B0A7]/30 shadow-sm space-y-8 animate-fadeIn">
          <div className="space-y-4">
            <h3 className="font-serif text-xl text-[#17212B]">Selecione um dia disponível:</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                "12/11/2026 (Quinta)",
                "13/11/2026 (Sexta)",
                "16/11/2026 (Segunda)",
                "17/11/2026 (Terça)",
              ].map((dateStr) => {
                const dateVal = dateStr.split(" ")[0];
                const isSelected = selectedDate === dateVal;
                return (
                  <button
                    key={dateVal}
                    onClick={() => setSelectedDate(dateVal)}
                    className={`p-3.5 rounded-xl border text-xs font-medium transition-all ${
                      isSelected
                        ? "bg-[#5A2632] text-[#F3EEE7] border-[#5A2632] shadow-sm"
                        : "bg-[#F3EEE7]/50 text-[#17212B] border-[#B8B0A7]/30 hover:border-[#C49A9A]"
                    }`}
                  >
                    {dateStr}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-[#B8B0A7]/20">
            <h3 className="font-serif text-xl text-[#17212B]">
              Horários disponíveis em {selectedDate}:
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {availableTimes.map((t) => {
                const isSelected = selectedTime === t;
                return (
                  <button
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    className={`py-3 rounded-xl border text-xs font-medium transition-all ${
                      isSelected
                        ? "bg-[#5A2632] text-[#F3EEE7] border-[#5A2632] shadow-sm"
                        : "bg-[#F3EEE7]/50 text-[#17212B] border-[#B8B0A7]/30 hover:border-[#C49A9A]"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-6 border-t border-[#B8B0A7]/20 flex justify-between items-center">
            <div className="text-xs text-[#17212B]/70">
              Sessão Individual • 50 minutos • <strong>R$ 220,00</strong>
            </div>
            <button
              onClick={() => setStep(2)}
              className="px-6 py-3 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full shadow-sm"
            >
              Avançar para Triagem
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 border border-[#B8B0A7]/30 shadow-sm space-y-6 animate-fadeIn">
          <h3 className="font-serif text-2xl text-[#17212B]">Dados de Triagem & Alinhamento</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-[#17212B]">
                Seu Nome Completo
              </label>
              <input
                type="text"
                value={triage.name}
                onChange={(e) => setTriage({ ...triage, name: e.target.value })}
                placeholder="Ex: Mariana Souza"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/30 text-xs focus:outline-none focus:border-[#5A2632]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-[#17212B]">
                Seu E-mail (para confirmação e link)
              </label>
              <input
                type="email"
                value={triage.email}
                onChange={(e) => setTriage({ ...triage, email: e.target.value })}
                placeholder="mariana@email.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/30 text-xs focus:outline-none focus:border-[#5A2632]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-[#17212B]">
              Tema Principal de Interesse
            </label>
            <select
              value={triage.reason}
              onChange={(e) => setTriage({ ...triage, reason: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/30 text-xs focus:outline-none focus:border-[#5A2632]"
            >
              <option value="relacionamentos">
                Relacionamentos (Limites, Comunicação, Conflitos)
              </option>
              <option value="carreira">Carreira (Transição, Procrastinação, Incerteza)</option>
              <option value="vida_pessoal">Vida Pessoal (Autoconhecimento, Hábitos, Valores)</option>
              <option value="outro">Outra demanda em saúde mental</option>
            </select>
          </div>

          <div className="p-4 rounded-xl bg-[#F3EEE7]/70 border border-[#B8B0A7]/30 space-y-3 text-xs text-[#17212B]/80">
            <h4 className="font-semibold text-[#5A2632] uppercase tracking-wider">
              Contrato Terapêutico & Termos de Atendimento
            </h4>
            <ul className="space-y-1.5 list-disc pl-4">
              <li>
                <strong>Maioridade:</strong> Declaro que sou maior de 18 anos.
              </li>
              <li>
                <strong>Política de Cancelamento:</strong> O reagendamento ou cancelamento sem custo deve ser feito com no mínimo 24 horas de antecedência.
              </li>
              <li>
                <strong>Sigilo Profissional:</strong> Todo o atendimento é protegido pelo Código de Ética Profissional do Psicólogo (CFP).
              </li>
            </ul>
            <label className="flex items-center space-x-2 pt-2 cursor-pointer">
              <input
                type="checkbox"
                checked={triage.agreedTerms}
                onChange={(e) => setTriage({ ...triage, agreedTerms: e.target.checked })}
                className="rounded border-[#B8B0A7] text-[#5A2632] focus:ring-[#5A2632]"
              />
              <span className="font-medium text-[#17212B]">
                Li e concordo com os termos do atendimento online.
              </span>
            </label>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-[#B8B0A7]/20">
            <button onClick={() => setStep(1)} className="text-xs font-medium text-[#17212B]/70">
              Voltar
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!triage.name || !triage.email || !triage.agreedTerms}
              className={`px-6 py-3 text-xs uppercase tracking-wider font-semibold rounded-full transition-all ${
                triage.name && triage.email && triage.agreedTerms
                  ? "bg-[#5A2632] text-[#F3EEE7] hover:bg-[#461d27] shadow-sm"
                  : "bg-[#B8B0A7]/30 text-[#B8B0A7] cursor-not-allowed"
              }`}
            >
              Ir para Pagamento (R$ 220)
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 border border-[#B8B0A7]/30 shadow-sm space-y-6 animate-fadeIn">
          <h3 className="font-serif text-2xl text-[#17212B]">Pagamento Seguro</h3>
          <div className="flex space-x-4 border-b border-[#B8B0A7]/20 pb-4">
            <button
              onClick={() => setPaymentMethod("pix")}
              className={`flex items-center px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
                paymentMethod === "pix" ? "bg-[#5A2632] text-[#F3EEE7]" : "bg-[#F3EEE7] text-[#17212B]"
              }`}
            >
              <QrCode className="w-4 h-4 mr-2" /> PIX (Aprovação Instantânea)
            </button>
            <button
              onClick={() => setPaymentMethod("card")}
              className={`flex items-center px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
                paymentMethod === "card" ? "bg-[#5A2632] text-[#F3EEE7]" : "bg-[#F3EEE7] text-[#17212B]"
              }`}
            >
              <CreditCard className="w-4 h-4 mr-2" /> Cartão de Crédito
            </button>
          </div>

          {paymentMethod === "pix" ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-44 h-44 bg-[#F3EEE7] mx-auto rounded-xl border border-[#B8B0A7]/40 flex items-center justify-center p-4">
                <QrCode className="w-32 h-32 text-[#17212B]" />
              </div>
              <p className="text-xs text-[#17212B]/70">
                Escaneie o QR Code ou use a chave Copia e Cola abaixo:
              </p>
              <div className="bg-[#F3EEE7] p-3 rounded-lg text-xs font-mono text-[#17212B] overflow-x-auto max-w-md mx-auto border border-[#B8B0A7]/30">
                00020126580014br.gov.bcb.pix0136oiro-psicologia-pix-55133-ronald520400005303986
              </div>
            </div>
          ) : (
            <div className="space-y-4 max-w-md mx-auto">
              <input
                type="text"
                placeholder="Número do Cartão"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/30 text-xs"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="MM/AA"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/30 text-xs"
                />
                <input
                  type="text"
                  placeholder="CVC"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/30 text-xs"
                />
              </div>
              <input
                type="text"
                placeholder="Nome no Cartão"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/30 text-xs"
              />
            </div>
          )}

          <div className="flex justify-between items-center pt-6 border-t border-[#B8B0A7]/20">
            <button onClick={() => setStep(2)} className="text-xs font-medium text-[#17212B]/70">
              Voltar
            </button>
            <button
              onClick={handleConfirmBooking}
              className="px-8 py-3.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full shadow-md"
            >
              Simular Confirmação de Pagamento
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-[#B8B0A7]/30 shadow-sm text-center space-y-6 animate-fadeIn">
          <div className="w-16 h-16 bg-[#5A2632]/10 text-[#5A2632] rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="font-serif text-3xl text-[#17212B]">Consulta Confirmada com Sucesso!</h2>
          <p className="text-xs sm:text-sm text-[#17212B]/80 max-w-md mx-auto leading-relaxed">
            Enviamos os detalhes do agendamento e o recibo de pagamento para{" "}
            <strong>{triage.email || client.email}</strong>.
          </p>

          <div className="bg-[#F3EEE7]/70 p-6 rounded-xl border border-[#B8B0A7]/30 max-w-md mx-auto text-left space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-[#B8B0A7] font-medium">Data & Horário:</span>
              <span className="font-semibold text-[#17212B]">
                {selectedDate} às {selectedTime}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#B8B0A7] font-medium">Profissional:</span>
              <span className="font-semibold text-[#17212B]">Psicólogo Ronald (CRP 05/55133)</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#B8B0A7] font-medium">Status:</span>
              <span className="font-semibold text-[#5A2632]">Confirmada e Pago</span>
            </div>
            <div className="pt-3 border-t border-[#B8B0A7]/20">
              <span className="text-[11px] text-[#B8B0A7] block mb-1">
                Link de Acesso à Sala Virtual:
              </span>
              <a
                href={client.nextSession.meetUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono text-[#5A2632] underline break-all flex items-center"
              >
                <Video className="w-3.5 h-3.5 mr-1" /> {client.nextSession.meetUrl}
              </a>
            </div>
          </div>

          <div className="pt-4 flex justify-center space-x-4">
            <button
              onClick={() => setActiveTab("portal")}
              className="px-8 py-3.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full shadow-md"
            >
              Ir para o Portal do Cliente
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function PortalClienteView({ client, setClient, setActiveTab }) {
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setClient((prev) => ({ ...prev, isLoggedIn: true }));
  };

  const handleLogout = () => {
    setClient((prev) => ({ ...prev, isLoggedIn: false }));
  };

  if (!client.isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-6 py-20 space-y-8 animate-fadeIn">
        <div className="text-center space-y-3">
          <span className="font-serif text-3xl font-semibold text-[#17212B]">oiro</span>
          <span className="text-xs uppercase tracking-widest text-[#5A2632] block font-semibold">
            Portal do Cliente
          </span>
          <p className="text-xs text-[#17212B]/70">
            Acesse suas consultas, materiais de apoio e recibos.
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 border border-[#B8B0A7]/30 shadow-sm space-y-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-[#17212B]">E-mail</label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="mariana.souza@email.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/30 text-xs focus:outline-none focus:border-[#5A2632]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase text-[#17212B]">Senha</label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3EEE7]/50 border border-[#B8B0A7]/30 text-xs focus:outline-none focus:border-[#5A2632]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all shadow-md"
            >
              Entrar no Portal
            </button>
          </form>

          <div className="text-center pt-2 border-t border-[#B8B0A7]/20">
            <button
              onClick={() => setClient((prev) => ({ ...prev, isLoggedIn: true }))}
              className="text-xs text-[#5A2632] font-semibold underline"
            >
              Simular Acesso de Paciente Cadastrado
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-10 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#B8B0A7]/30 pb-6 gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#5A2632] font-semibold">
            Área do Paciente
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#17212B]">Olá, {client.name}</h1>
          <p className="text-xs text-[#17212B]/60">
            Psicólogo Responsável: Ronald (CRP 05/55133)
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center px-4 py-2 border border-[#B8B0A7]/40 hover:bg-white text-xs uppercase tracking-wider font-semibold text-[#17212B] rounded-full transition-all"
        >
          <LogOut className="w-3.5 h-3.5 mr-1.5" /> Sair da Conta
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-[#17212B] text-[#F3EEE7] rounded-2xl p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-xs uppercase tracking-widest text-[#C49A9A] font-semibold flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1.5" /> Próxima Consulta Agendada
              </span>
              <span className="px-3 py-1 bg-[#5A2632] text-[10px] uppercase font-semibold rounded-full">
                Confirmada
              </span>
            </div>

            {client.nextSession ? (
              <div className="space-y-4">
                <div className="flex items-baseline space-x-3">
                  <span className="font-serif text-3xl sm:text-4xl text-[#F3EEE7] font-light">
                    {client.nextSession.date}
                  </span>
                  <span className="text-xl text-[#C49A9A]">às {client.nextSession.time}</span>
                </div>
                <div className="text-xs text-[#F3EEE7]/80 space-y-1">
                  <p>
                    <strong>Modalidade:</strong> {client.nextSession.type}
                  </p>
                  <p>
                    <strong>Profissional:</strong> {client.nextSession.psychologist}
                  </p>
                </div>
                <div className="pt-2">
                  <a
                    href={client.nextSession.meetUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 bg-[#5A2632] hover:bg-[#461d27] text-[#F3EEE7] text-xs uppercase tracking-wider font-semibold rounded-full transition-all shadow-md w-full sm:w-auto"
                  >
                    <Video className="w-4 h-4 mr-2" /> Entrar na Videochamada da Sessão
                  </a>
                </div>
              </div>
            ) : (
              <p className="text-xs text-[#F3EEE7]/70">
                Você não possui consultas agendadas no momento.
              </p>
            )}
          </div>

          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-[#B8B0A7]/30 shadow-sm space-y-6">
            <h3 className="font-serif text-2xl text-[#17212B]">Histórico de Sessões & Recibos</h3>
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
                    <Download className="w-3.5 h-3.5 mr-1" /> Recibo IR
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-[#B8B0A7]/30 shadow-sm space-y-6">
            <h3 className="font-serif text-xl text-[#17212B]">Meus Cursos & Workbooks</h3>
            <div className="space-y-4">
              {client.courses.map((course) => (
                <div
                  key={course.id}
                  className="p-4 rounded-xl bg-[#F3EEE7]/60 border border-[#B8B0A7]/30 space-y-2"
                >
                  <span className="text-xs font-semibold block text-[#17212B]">{course.title}</span>
                  <div className="w-full bg-[#B8B0A7]/20 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#5A2632] h-full" style={{ width: `${course.progress}%` }} />
                  </div>
                  <div className="flex justify-between text-[11px] text-[#B8B0A7]">
                    <span>{course.progress}% concluído</span>
                    <span className="text-[#5A2632] font-semibold cursor-pointer">Acessar</span>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setActiveTab("cursos")}
              className="w-full py-2.5 border border-[#5A2632] text-[#5A2632] text-xs uppercase tracking-wider font-semibold rounded-full hover:bg-[#5A2632] hover:text-[#F3EEE7] transition-all"
            >
              Explorar Mais Cursos
            </button>
          </div>

          <div className="bg-[#F3EEE7]/70 p-6 rounded-2xl border border-[#B8B0A7]/30 space-y-4 text-center">
            <h4 className="font-serif text-lg text-[#17212B]">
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
