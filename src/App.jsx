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

const BOOKING_DAYS = [
  { label: '12/11/2026 (Quinta)', slots: ['09:00', '10:30', '14:00', '15:30', '17:00', '18:30'] },
  { label: '13/11/2026 (Sexta)', slots: ['09:00', '11:00', '14:00', '16:00'] },
  { label: '16/11/2026 (Segunda)', slots: ['10:00', '14:00', '15:30', '18:00'] },
  { label: '17/11/2026 (Terça)', slots: ['09:30', '11:30', '14:30', '17:00'] },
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

export default function App() {
  const [section, setSection] = useState('inicio');
  const [selectedPillarId, setSelectedPillarId] = useState('relacionamentos');

  // Questionário
  const [quizStarted, setQuizStarted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [quizSaveMsg, setQuizSaveMsg] = useState('');

  // Agendamento
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedDay, setSelectedDay] = useState(BOOKING_DAYS[0].label);
  const [selectedTime, setSelectedTime] = useState('14:00');
  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [contractAccepted, setContractAccepted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('PIX');
  const [bookingFinished, setBookingFinished] = useState(false);
  const [bookingSaveMsg, setBookingSaveMsg] = useState('');

  // Autenticação e Painel Clínico
  const [session, setSession] = useState(null);
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [patientRef, setPatientRef] = useState('');
  const [clinicalNote, setClinicalNote] = useState('');
  const [noteStatus, setNoteStatus] = useState('');
  const [savedNotes, setSavedNotes] = useState([]);
  const [savedAppointments, setSavedAppointments] = useState([]);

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

  async function loadClinicalData() {
    if (!supabase || !session) return;
    const [{ data: notes }, { data: appts }] = await Promise.all([
      supabase.from('clinical_notes').select('*').order('created_at', { ascending: false }).limit(20),
      supabase.from('appointments').select('*').order('created_at', { ascending: false }).limit(20),
    ]);
    if (notes) setSavedNotes(notes);
    if (appts) setSavedAppointments(appts);
  }

  useEffect(() => {
    if (section === 'painel-clinico' && session) {
      loadClinicalData();
    }
  }, [section, session]);

  function navigateTo(nextSection) {
    setSection(nextSection);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const activeDayObj = useMemo(
    () => BOOKING_DAYS.find((d) => d.label === selectedDay) || BOOKING_DAYS[0],
    [selectedDay]
  );

  const activePillar = useMemo(
    () => PILLARS.find((p) => p.id === selectedPillarId) || PILLARS[0],
    [selectedPillarId]
  );

  const allItems = useMemo(() => QUIZ_BLOCKS.flatMap((b) => b.items), []);

  const blockAverages = useMemo(() => {
    return QUIZ_BLOCKS.map((block) => {
      const scores = block.items.map((item) => {
        const raw = answers[item.id] ?? 3;
        return item.invert ? 6 - raw : raw;
      });
      const avg = scores.reduce((acc, v) => acc + v, 0) / scores.length;
      return { id: block.id, label: block.label, avg: Number(avg.toFixed(2)) };
    });
  }, [answers]);

  const topBlock = useMemo(() => {
    return [...blockAverages].sort((a, b) => b.avg - a.avg)[0];
  }, [blockAverages]);

  function handleAnswerChange(itemId, value) {
    setAnswers((prev) => ({ ...prev, [itemId]: value }));
  }

  async function handleQuizSubmit(e) {
    e.preventDefault();
    setShowQuizResult(true);
    setQuizSaveMsg('');

    if (!supabase || !topBlock) return;
    const { error } = await supabase.from('quiz_responses').insert([
      {
        answers,
        block_averages: blockAverages,
        top_context: topBlock.label,
        top_average: topBlock.avg,
      },
    ]);
    setQuizSaveMsg(
      error
        ? 'Devolutiva exibida na tela; não foi possível salvar no banco agora.'
        : 'Leitura registrada com segurança no Supabase.'
    );
  }

  async function handleFinishBooking() {
    setBookingFinished(true);
    setBookingStep(4);
    setBookingSaveMsg('');

    if (!supabase) return;
    const { error } = await supabase.from('appointments').insert([
      {
        appointment_date: selectedDay,
        appointment_time: selectedTime,
        patient_name: patientName.trim() || 'Não informado',
        patient_email: patientEmail.trim() || 'não informado',
        payment_method: paymentMethod,
        status: 'registrado',
      },
    ]);
    setBookingSaveMsg(
      error
        ? 'Pré-agendamento exibido na tela; não foi possível gravar no banco agora.'
        : 'Pré-agendamento salvo no Supabase.'
    );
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
    if (!supabase) return;
    await supabase.auth.signOut();
    setSavedNotes([]);
    setSavedAppointments([]);
  }

  async function handleSaveNote(e) {
    e.preventDefault();
    if (!clinicalNote.trim()) return;
    if (!supabase || !session) {
      setNoteStatus('Faça login para salvar no Supabase.');
      return;
    }
    const { error } = await supabase.from('clinical_notes').insert([
      {
        user_id: session.user.id,
        patient_reference: patientRef.trim() || 'Registro Geral',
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
  }

  return (
    <div
      style={{ backgroundColor: PALETTE.creme, color: PALETTE.marinho, fontFamily: "'Inter', sans-serif" }}
      className="min-h-screen flex flex-col"
    >
      {/* Cabeçalho */}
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

          <nav className="flex flex-wrap items-center gap-5 text-sm">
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
                  className={`py-1 transition ${
                    active
                      ? 'font-semibold text-[#17212B] underline underline-offset-8 decoration-[#5A2632]'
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
              className="text-[11px] uppercase tracking-wider font-medium px-4 py-2 rounded-full border border-[#17212B]/25 bg-[#FAF8F5] hover:bg-[#17212B] hover:text-[#F3EEE7] transition"
            >
              Área do Paciente
            </button>
            <button
              type="button"
              onClick={() => navigateTo('agendar')}
              style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
              className="text-[11px] uppercase tracking-wider font-medium px-4 py-2 rounded-full hover:opacity-90 transition"
            >
              Agendar Consulta
            </button>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="flex-1">
        {section === 'inicio' && (
          <>
            <section className="max-w-6xl mx-auto px-6 pt-14 pb-16">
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
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-5xl sm:text-6xl font-semibold leading-[1.06] mb-5"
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
                      className="text-xs uppercase tracking-wider font-semibold px-6 py-3.5 rounded-full hover:opacity-90 transition"
                    >
                      Agendar Consulta Online →
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('questionario')}
                      className="text-xs uppercase tracking-wider font-semibold px-6 py-3.5 rounded-full border border-[#17212B]/20 bg-[#FAF8F5] hover:bg-[#17212B] hover:text-[#F3EEE7] transition"
                    >
                      Questionário Gratuito
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div
                    style={{ backgroundColor: PALETTE.marinho, color: PALETTE.creme }}
                    className="rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col justify-between min-h-[340px]"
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
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold mb-2">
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
                    style={{ backgroundColor: PALETTE.superficie }}
                    className="rounded-3xl p-7 border border-[#B8B0A7]/35 flex flex-col justify-between"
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
                        className="text-2xl font-semibold mb-3"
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
                className="rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
              >
                <div className="max-w-2xl">
                  <p style={{ color: PALETTE.rose }} className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-2">
                    Agendamento Simplificado
                  </p>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl sm:text-4xl font-semibold mb-3">
                    Sua consulta em poucos cliques
                  </h2>
                  <p className="text-sm leading-relaxed text-[#F3EEE7]/85">
                    Escolha seu horário na agenda oficial do Psicólogo Ronald, conclua a triagem e receba o link da
                    videochamada no seu e-mail e área do paciente.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('agendar')}
                  style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                  className="text-xs uppercase tracking-wider font-semibold px-6 py-3.5 rounded-full whitespace-nowrap hover:opacity-90 transition"
                >
                  Ver Horários Disponíveis →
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
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl sm:text-5xl font-semibold mb-2">
                Psicoterapia Individual Online
              </h1>
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif", color: PALETTE.vinho }}
                className="text-xl italic"
              >
                Atendimento adulto conduzido pelo Psicólogo Ronald (CRP 05/55133).
              </p>
            </div>

            <div
              style={{ backgroundColor: PALETTE.superficie }}
              className="rounded-3xl p-8 sm:p-10 border border-[#B8B0A7]/35 space-y-6"
            >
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
                <div className="rounded-2xl p-5 bg-[#F3EEE7]/70 border border-[#B8B0A7]/30">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#5A2632] mb-2">
                    Formato e Duração
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#17212B]/80">
                    Sessões individuais semanais ou quinzenais (50 minutos de duração), via ambiente virtual seguro
                    (Google Meet de alta criptografia).
                  </p>
                </div>
                <div className="rounded-2xl p-5 bg-[#F3EEE7]/70 border border-[#B8B0A7]/30">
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
                  className="text-xs uppercase tracking-wider font-semibold px-7 py-3.5 rounded-full hover:opacity-90 transition"
                >
                  Agendar Primeira Sessão Automatizada →
                </button>
              </div>
            </div>
          </section>
        )}

        {section === 'temas' && (
          <section className="max-w-4xl mx-auto px-6 py-14">
            <div className="text-center mb-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-2">
                Pilares Editoriais
              </p>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl sm:text-5xl font-semibold mb-2">
                Explorando os Temas
              </h1>
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif", color: PALETTE.vinho }}
                className="text-xl italic mb-7"
              >
                Conflitos, transições e escolhas que moldam a nossa experiência cotidiana.
              </p>

              <div className="flex flex-wrap justify-center gap-3">
                {PILLARS.map((pillar) => {
                  const selected = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setSelectedPillarId(pillar.id)}
                      style={{
                        backgroundColor: selected ? PALETTE.vinho : PALETTE.superficie,
                        color: selected ? PALETTE.creme : PALETTE.marinho,
                      }}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold px-5 py-2.5 rounded-full border border-[#B8B0A7]/40 transition"
                    >
                      <PillarIcon type={pillar.id} />
                      <span>{pillar.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{ backgroundColor: PALETTE.superficie }}
              className="rounded-3xl p-8 sm:p-10 border border-[#B8B0A7]/35 space-y-5"
            >
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl font-semibold">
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
                  className="text-xs uppercase tracking-wider font-semibold px-5 py-3 rounded-full"
                >
                  Fazer o Questionário Gratuito
                </button>
              </div>
            </div>
          </section>
        )}

        {section === 'questionario' && (
          <section className="max-w-3xl mx-auto px-6 py-14">
            {!quizStarted ? (
              <div
                style={{ backgroundColor: PALETTE.superficie }}
                className="rounded-3xl p-8 sm:p-12 border border-[#B8B0A7]/35 space-y-6"
              >
                <div
                  style={{ backgroundColor: PALETTE.roseSuave, color: PALETTE.vinho }}
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold px-3.5 py-1.5 rounded-full"
                >
                  <span>✦</span>
                  <span>Ferramenta Autoral de Autorreflexão</span>
                </div>

                <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl sm:text-5xl font-semibold">
                  Como você está?
                </h1>

                <p
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: PALETTE.vinho }}
                  className="text-xl italic leading-snug"
                >
                  Nem sempre é fácil perceber o que está acontecendo com a gente quando estamos no meio da situação.
                </p>

                <p className="text-sm sm:text-base leading-relaxed text-[#17212B]/80">
                  Responda algumas perguntas sobre seu momento atual. No final, você recebe uma devolutiva para ajudar a
                  observar quais áreas podem estar pedindo atenção e como você tem lidado com elas. Leva cerca de 3 a 5
                  minutos.
                </p>

                <div className="rounded-2xl p-5 bg-[#F3EEE7]/70 border border-[#B8B0A7]/30 space-y-1">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#17212B]">
                    Instruções de Preenchimento
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#17212B]/80">
                    Pense nas últimas 4 semanas. Não existem respostas certas ou erradas. Responda considerando o que tem
                    acontecido de verdade, e não o que gostaria que acontecesse.
                  </p>
                </div>

                <div className="pt-4 border-t border-[#B8B0A7]/35 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#17212B]/65">20 itens • 100% Sigiloso</span>
                  <button
                    type="button"
                    onClick={() => setQuizStarted(true)}
                    style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                    className="text-xs uppercase tracking-wider font-semibold px-6 py-3.5 rounded-full hover:opacity-90 transition"
                  >
                    Começar o Questionário →
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold">
                      Como você está?
                    </p>
                    <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold">
                      Autorreflexão em 5 Contextos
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

                <form onSubmit={handleQuizSubmit} className="space-y-6">
                  {QUIZ_BLOCKS.map((block) => (
                    <div
                      key={block.id}
                      style={{ backgroundColor: PALETTE.superficie }}
                      className="rounded-3xl p-6 sm:p-8 border border-[#B8B0A7]/35 space-y-5"
                    >
                      <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-semibold">
                        {block.label}
                      </h2>
                      {block.items.map((item) => (
                        <div key={item.id} className="space-y-2.5 pt-4 border-t border-[#B8B0A7]/35">
                          <p className="text-sm font-medium">
                            {item.id}. {item.text}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {SCALE_OPTIONS.map((opt) => {
                              const active = answers[item.id] === opt.value;
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  onClick={() => handleAnswerChange(item.id, opt.value)}
                                  style={{
                                    backgroundColor: active ? PALETTE.vinho : '#F3EEE7',
                                    color: active ? PALETTE.creme : PALETTE.marinho,
                                  }}
                                  className="px-3.5 py-1.5 rounded-full border border-[#B8B0A7]/40 text-xs transition"
                                >
                                  {opt.value} — {opt.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}

                  <button
                    type="submit"
                    style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                    className="text-xs uppercase tracking-wider font-semibold px-7 py-3.5 rounded-full"
                  >
                    Ver Devolutiva Reflexiva ({Object.keys(answers).length}/{allItems.length} respondidas)
                  </button>
                </form>

                {showQuizResult && topBlock && (
                  <div
                    style={{ backgroundColor: PALETTE.superficie, borderColor: PALETTE.vinho }}
                    className="rounded-3xl p-8 border-2 space-y-4"
                  >
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold">
                      Leitura Psicoeducativa
                    </p>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl font-semibold">
                      Área em maior destaque: {topBlock.label} (média {topBlock.avg})
                    </h3>
                    <p className="text-sm leading-relaxed text-[#17212B]/85">
                      Esta leitura tem caráter psicoeducativo e de auto-observação. Se quiser conversar sobre esses
                      pontos com escuta clínica, você pode agendar uma consulta individual.
                    </p>
                    {quizSaveMsg && <p className="text-xs font-medium text-[#5A2632]">{quizSaveMsg}</p>}
                    <button
                      type="button"
                      onClick={() => navigateTo('agendar')}
                      style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                      className="text-xs uppercase tracking-wider font-semibold px-6 py-3 rounded-full"
                    >
                      Agendar Consulta Online →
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
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl sm:text-5xl font-semibold mb-2">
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
                  style={{ backgroundColor: PALETTE.superficie }}
                  className="rounded-3xl p-8 border border-[#B8B0A7]/35 flex flex-col justify-between gap-6"
                >
                  <div>
                    <span
                      style={{ backgroundColor: PALETTE.roseSuave, color: PALETTE.vinho }}
                      className="inline-block text-[10px] uppercase tracking-[0.18em] font-semibold px-3 py-1 rounded-full mb-4"
                    >
                      {course.tag}
                    </span>
                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl font-semibold mb-3">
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
                    <span style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-semibold">
                      {course.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo('area-paciente')}
                      style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                      className="text-xs uppercase tracking-wider font-semibold px-5 py-3 rounded-full hover:opacity-90 transition"
                    >
                      Comprar e Acessar Agora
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
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl sm:text-5xl font-semibold mb-2">
                Sobre o Psicólogo Ronald
              </h1>
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif", color: PALETTE.vinho }}
                className="text-xl italic"
              >
                CRP 05/55133 • Prática científica e sensibilidade clínica.
              </p>
            </div>

            <div
              style={{ backgroundColor: PALETTE.superficie }}
              className="rounded-3xl p-8 sm:p-10 border border-[#B8B0A7]/35 space-y-5"
            >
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

              <div className="rounded-2xl p-6 bg-[#F3EEE7]/70 border border-[#B8B0A7]/30 space-y-2">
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
                  className="text-xs uppercase tracking-wider font-semibold px-7 py-3.5 rounded-full hover:opacity-90 transition"
                >
                  Agendar Horário na Agenda →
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
                <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold">
                  Olá, Mariana Souza
                </h1>
                <p className="text-xs text-[#17212B]/65">Psicólogo Responsável: Ronald (CRP 05/55133)</p>
              </div>
              <button
                type="button"
                onClick={() => navigateTo('inicio')}
                className="text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-[#B8B0A7]/50 bg-[#FAF8F5]"
              >
                Sair da Conta
              </button>
            </div>

            <div className="grid lg:grid-cols-12 gap-7">
              <div className="lg:col-span-7 space-y-7">
                <div
                  style={{ backgroundColor: PALETTE.marinho, color: PALETTE.creme }}
                  className="rounded-3xl p-7 space-y-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span style={{ color: PALETTE.rose }} className="text-[11px] uppercase tracking-[0.18em] font-semibold">
                      Próxima Consulta Agendada
                    </span>
                    <span className="text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-[#F3EEE7]/15">
                      Confirmada
                    </span>
                  </div>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold">
                    {selectedDay.split(' ')[0]} <span style={{ color: PALETTE.rose }}>às {selectedTime}</span>
                  </p>
                  <div className="text-xs text-[#F3EEE7]/80 space-y-1">
                    <p><strong>Modalidade:</strong> Psicoterapia Individual Online</p>
                    <p><strong>Profissional:</strong> Ronald (CRP 05/55133)</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('agendar')}
                    style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                    className="text-xs uppercase tracking-wider font-semibold px-5 py-3 rounded-full"
                  >
                    Entrar na Videochamada da Sessão
                  </button>
                </div>

                <div
                  style={{ backgroundColor: PALETTE.superficie }}
                  className="rounded-3xl p-7 border border-[#B8B0A7]/35 space-y-4"
                >
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-semibold">
                    Histórico de Sessões &amp; Recibos
                  </h2>
                  {[
                    { title: 'Sessão de Psicoterapia (05/11/2026)', meta: 'Valor: R$ 220,00 • Status: Concluída' },
                    { title: 'Sessão de Psicoterapia (29/10/2026)', meta: 'Valor: R$ 220,00 • Status: Concluída' },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl p-4 bg-[#F3EEE7]/60 border border-[#B8B0A7]/25 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-semibold">{item.title}</p>
                        <p className="text-xs text-[#17212B]/65">{item.meta}</p>
                      </div>
                      <span className="text-xs font-medium text-[#5A2632]">↓ Recibo IR</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-7">
                <div
                  style={{ backgroundColor: PALETTE.superficie }}
                  className="rounded-3xl p-7 border border-[#B8B0A7]/35 space-y-4"
                >
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-semibold">
                    Meus Cursos &amp; Workbooks
                  </h2>
                  {COURSES.map((course, idx) => (
                    <div key={course.id} className="rounded-2xl p-4 bg-[#F3EEE7]/60 border border-[#B8B0A7]/25 space-y-2">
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

                <div
                  style={{ backgroundColor: PALETTE.superficie }}
                  className="rounded-3xl p-7 border border-[#B8B0A7]/35 text-center space-y-4"
                >
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-semibold">
                    Precisa marcar um novo horário?
                  </h2>
                  <button
                    type="button"
                    onClick={() => navigateTo('agendar')}
                    style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                    className="text-xs uppercase tracking-wider font-semibold px-6 py-3 rounded-full"
                  >
                    Agendar Nova Consulta
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {section === 'agendar' && (
          <section className="max-w-4xl mx-auto px-6 py-14">
            <div className="text-center mb-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-2">
                Agendamento 100% Automatizado
              </p>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl sm:text-5xl font-semibold mb-1">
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

            <div
              style={{ backgroundColor: PALETTE.superficie }}
              className="rounded-3xl p-8 sm:p-10 border border-[#B8B0A7]/35 space-y-6"
            >
              {bookingStep === 1 && (
                <>
                  <div>
                    <p className="text-sm font-semibold mb-3">Selecione um dia disponível:</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {BOOKING_DAYS.map((dayObj) => {
                        const active = dayObj.label === selectedDay;
                        return (
                          <button
                            key={dayObj.label}
                            type="button"
                            onClick={() => {
                              setSelectedDay(dayObj.label);
                              setSelectedTime(dayObj.slots[0]);
                            }}
                            style={{
                              backgroundColor: active ? PALETTE.vinho : '#F3EEE7',
                              color: active ? PALETTE.creme : PALETTE.marinho,
                            }}
                            className="p-3.5 rounded-2xl border border-[#B8B0A7]/40 text-xs font-medium text-center transition"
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
                      {activeDayObj.slots.map((slot) => {
                        const active = slot === selectedTime;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            style={{
                              backgroundColor: active ? PALETTE.vinho : '#F3EEE7',
                              color: active ? PALETTE.creme : PALETTE.marinho,
                            }}
                            className="py-2.5 rounded-xl border border-[#B8B0A7]/40 text-xs font-medium transition"
                          >
                            {slot}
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
                      className="text-xs uppercase tracking-wider font-semibold px-6 py-3.5 rounded-full"
                    >
                      Avançar para Triagem →
                    </button>
                  </div>
                </>
              )}

              {bookingStep === 2 && (
                <div className="space-y-4">
                  <p className="text-sm font-semibold">Dados iniciais e concordância contratual</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Seu nome completo"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="px-4 py-3 rounded-2xl border border-[#B8B0A7]/50 bg-[#F3EEE7] text-sm"
                    />
                    <input
                      type="email"
                      placeholder="Seu e-mail"
                      value={patientEmail}
                      onChange={(e) => setPatientEmail(e.target.value)}
                      className="px-4 py-3 rounded-2xl border border-[#B8B0A7]/50 bg-[#F3EEE7] text-sm"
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
                      className="text-xs uppercase tracking-wider font-semibold px-6 py-3 rounded-full"
                    >
                      Avançar para Pagamento →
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
                          backgroundColor: paymentMethod === method ? PALETTE.vinho : '#F3EEE7',
                          color: paymentMethod === method ? PALETTE.creme : PALETTE.marinho,
                        }}
                        className="px-5 py-2.5 rounded-full border border-[#B8B0A7]/40 text-xs font-semibold"
                      >
                        {method}
                      </button>
                    ))}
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
                      onClick={handleFinishBooking}
                      style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                      className="text-xs uppercase tracking-wider font-semibold px-6 py-3 rounded-full"
                    >
                      Concluir Agendamento →
                    </button>
                  </div>
                </div>
              )}

              {bookingStep === 4 && bookingFinished && (
                <div className="space-y-3">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A2632] font-semibold">
                    Agendamento Registrado
                  </p>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl font-semibold">
                    Sessão reservada para {selectedDay} às {selectedTime}
                  </h2>
                  <p className="text-sm text-[#17212B]/80">
                    Paciente: <strong>{patientName || 'Não informado'}</strong> • Forma de pagamento:{' '}
                    <strong>{paymentMethod}</strong>.
                  </p>
                  {bookingSaveMsg && <p className="text-xs font-medium text-[#5A2632]">{bookingSaveMsg}</p>}
                  <button
                    type="button"
                    onClick={() => navigateTo('area-paciente')}
                    style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                    className="text-xs uppercase tracking-wider font-semibold px-6 py-3 rounded-full"
                  >
                    Ir para Área do Paciente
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
              className="rounded-3xl p-8 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <p style={{ color: PALETTE.rose }} className="text-[11px] uppercase tracking-[0.2em] font-semibold">
                  Acesso Reservado ao Profissional
                </p>
                <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold">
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
                style={{ backgroundColor: PALETTE.superficie }}
                className="rounded-3xl p-8 border border-[#B8B0A7]/35 space-y-4 max-w-md"
              >
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-semibold">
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
                  className="w-full px-4 py-3 rounded-2xl border border-[#B8B0A7]/50 bg-[#F3EEE7] text-sm"
                />
                <input
                  type="password"
                  required
                  placeholder="Sua senha"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#B8B0A7]/50 bg-[#F3EEE7] text-sm"
                />
                {authError && <p className="text-xs text-[#5A2632] font-medium">{authError}</p>}
                <button
                  type="submit"
                  style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                  className="text-xs uppercase tracking-wider font-semibold px-6 py-3 rounded-full"
                >
                  Acessar Painel
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                <form
                  onSubmit={handleSaveNote}
                  style={{ backgroundColor: PALETTE.superficie }}
                  className="rounded-3xl p-8 border border-[#B8B0A7]/35 space-y-4"
                >
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-semibold">
                    Nova Anotação Clínica
                  </h2>
                  <input
                    type="text"
                    placeholder="Identificação / referência do caso (opcional)"
                    value={patientRef}
                    onChange={(e) => setPatientRef(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#B8B0A7]/50 bg-[#F3EEE7] text-sm"
                  />
                  <textarea
                    rows={4}
                    placeholder="Escreva a observação ou evolução clínica..."
                    value={clinicalNote}
                    onChange={(e) => setClinicalNote(e.target.value)}
                    className="w-full p-4 rounded-2xl border border-[#B8B0A7]/50 bg-[#F3EEE7] text-sm"
                  />
                  <button
                    type="submit"
                    style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                    className="text-xs uppercase tracking-wider font-semibold px-6 py-3 rounded-full"
                  >
                    Salvar no Supabase
                  </button>
                  {noteStatus && <p className="text-sm font-medium text-[#5A2632]">{noteStatus}</p>}
                </form>

                <div
                  style={{ backgroundColor: PALETTE.superficie }}
                  className="rounded-3xl p-8 border border-[#B8B0A7]/35 space-y-3"
                >
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-semibold">
                    Registros Salvos ({savedNotes.length})
                  </h2>
                  {savedNotes.length === 0 ? (
                    <p className="text-xs text-[#17212B]/70">Nenhuma anotação registrada ainda.</p>
                  ) : (
                    savedNotes.map((n) => (
                      <div key={n.id} className="rounded-2xl p-4 bg-[#F3EEE7]/70 border border-[#B8B0A7]/30 space-y-1">
                        <p className="text-xs font-semibold text-[#5A2632]">{n.patient_reference || 'Registro Geral'}</p>
                        <p className="text-sm text-[#17212B]/85">{n.content}</p>
                      </div>
                    ))
                  )}
                </div>

                <div
                  style={{ backgroundColor: PALETTE.superficie }}
                  className="rounded-3xl p-8 border border-[#B8B0A7]/35 space-y-3"
                >
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-semibold">
                    Pré-Agendamentos Recebidos ({savedAppointments.length})
                  </h2>
                  {savedAppointments.length === 0 ? (
                    <p className="text-xs text-[#17212B]/70">Nenhum pré-agendamento registrado ainda.</p>
                  ) : (
                    savedAppointments.map((a) => (
                      <div key={a.id} className="rounded-2xl p-4 bg-[#F3EEE7]/70 border border-[#B8B0A7]/30 text-xs space-y-1">
                        <p className="font-semibold text-sm">
                          {a.appointment_date} às {a.appointment_time} — {a.patient_name}
                        </p>
                        <p className="text-[#17212B]/75">
                          E-mail: {a.patient_email} • Pagamento: {a.payment_method} • Status: {a.status}
                        </p>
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
            <div
              style={{ backgroundColor: PALETTE.superficie }}
              className="rounded-3xl p-8 sm:p-10 border border-[#B8B0A7]/35 space-y-4"
            >
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold">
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
            <div
              style={{ backgroundColor: PALETTE.superficie }}
              className="rounded-3xl p-8 sm:p-10 border border-[#B8B0A7]/35 space-y-4"
            >
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold">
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

      {/* Rodapé */}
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
