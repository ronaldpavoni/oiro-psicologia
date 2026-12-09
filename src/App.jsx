import React, { useMemo, useState } from 'react';
import { supabase } from './supabaseClient';

const PALETTE = {
  creme: '#F3EEE7',
  marinho: '#17212B',
  vinho: '#5A2632',
  rose: '#C49A9A',
  cinza: '#B8B0A7',
};

const PILLARS = [
  {
    id: 'relacionamentos',
    title: 'Relacionamentos',
    summary:
      'Compreender padrões de vínculo, conversas difíceis, estabelecimento de limites e intimidade nas relações significativas.',
  },
  {
    id: 'carreira',
    title: 'Carreira',
    summary:
      'Transições profissionais, inseguranças, procrastinação, autonomia e critérios para escolhas alinhadas com seus valores.',
  },
  {
    id: 'vida-pessoal',
    title: 'Vida Pessoal',
    summary:
      'Autoconhecimento, hábitos, autocuidado, identidade em contexto e clareza sobre o que realmente importa no seu dia a dia.',
  },
];

const COURSES = [
  {
    id: 'curso-relacoes',
    title: 'Limites e Conversas Difíceis',
    pillar: 'Relacionamentos',
    description:
      'Trilha psicoeducativa para reconhecer padrões de esquiva relacional, comunicar necessidades com clareza e sustentar limites sem culpa.',
  },
  {
    id: 'curso-carreira',
    title: 'Clareza e Ação no Trabalho',
    pillar: 'Carreira',
    description:
      'Módulos práticos sobre procrastinação, insegurança, autonomia e tomada de decisão alinhada aos seus valores profissionais.',
  },
  {
    id: 'curso-vida',
    title: 'Vida Pessoal e Rotina com Sentido',
    pillar: 'Vida Pessoal',
    description:
      'Workbook e aulas para sair do piloto automático, cultivar presença no cotidiano e organizar escolhas de longo prazo.',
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

const AVAILABLE_SLOTS = [
  { day: 'Terça-feira', time: '18:00' },
  { day: 'Quarta-feira', time: '19:30' },
  { day: 'Quinta-feira', time: '17:00' },
  { day: 'Sexta-feira', time: '10:00' },
];

export default function App() {
  const [section, setSection] = useState('inicio');
  const [selectedPillar, setSelectedPillar] = useState(null);
  const [answers, setAnswers] = useState({});
  const [showQuizResult, setShowQuizResult] = useState(false);

  const [selectedSlot, setSelectedSlot] = useState(AVAILABLE_SLOTS[0]);
  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const [clinicalNote, setClinicalNote] = useState(
    'Sessão inicial — observação de padrões de esquiva frente a demandas externas e construção de metas alinhadas a valores.'
  );
  const [noteStatus, setNoteStatus] = useState('');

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

  function handleQuizSubmit(e) {
    e.preventDefault();
    setShowQuizResult(true);
  }

  function handleBookingSubmit(e) {
    e.preventDefault();
    setBookingConfirmed(true);
  }

  async function handleSaveNote(e) {
    e.preventDefault();
    if (!supabase) {
      setNoteStatus('Anotação mantida na sessão atual (configure o Supabase para persistir na nuvem).');
      return;
    }
    const { error } = await supabase.from('clinical_notes').insert([{ content: clinicalNote }]);
    setNoteStatus(
      error
        ? 'Não foi possível gravar na tabela clinical_notes agora; anotação preservada na tela.'
        : 'Anotação registrada no Supabase com sucesso.'
    );
  }

  return (
    <div
      style={{ backgroundColor: PALETTE.creme, color: PALETTE.marinho, fontFamily: "'Inter', sans-serif" }}
      className="min-h-screen flex flex-col"
    >
      <header style={{ borderColor: PALETTE.cinza }} className="border-b sticky top-0 z-20 bg-[#F3EEE7]/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setSection('inicio')}
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-2xl font-semibold tracking-tight text-left"
          >
            oiro psicologia
          </button>

          <nav className="flex flex-wrap items-center gap-5 text-sm">
            <button type="button" onClick={() => setSection('inicio')} className="hover:opacity-75">
              Início
            </button>
            <button type="button" onClick={() => setSection('agendar')} className="hover:opacity-75">
              Terapia Online
            </button>
            <button type="button" onClick={() => setSection('temas')} className="hover:opacity-75">
              Temas
            </button>
            <button type="button" onClick={() => setSection('questionario')} className="hover:opacity-75">
              Questionário
            </button>
            <button type="button" onClick={() => setSection('cursos')} className="hover:opacity-75">
              Cursos
            </button>
            <button type="button" onClick={() => setSection('sobre-ro')} className="hover:opacity-75">
              Sobre o Rô
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSection('portal')}
              style={{ borderColor: PALETTE.marinho }}
              className="text-xs px-3.5 py-2 rounded border hover:bg-[#17212B] hover:text-[#F3EEE7] transition"
            >
              Portal do Cliente
            </button>
            <button
              type="button"
              onClick={() => setSection('agendar')}
              style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
              className="text-xs px-4 py-2 rounded font-medium hover:opacity-90 transition"
            >
              Agendar Consulta
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {section === 'inicio' && (
          <>
            <section className="max-w-5xl mx-auto px-6 pt-16 pb-14">
              <p style={{ color: PALETTE.vinho }} className="text-xs uppercase tracking-[0.2em] font-medium mb-4">
                Psicologia humana, direta e contemporânea
              </p>
              <h1
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-4xl sm:text-6xl font-semibold leading-[1.08] mb-5"
              >
                Oi, sou o Rô. Psicólogo.
              </h1>
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-2xl sm:text-3xl italic text-[#17212B]/90 max-w-3xl mb-6"
              >
                Mas também a pessoa que conversa com você sobre aquilo que normalmente fica difícil de colocar em palavras.
              </p>
              <p className="text-base leading-relaxed text-[#17212B]/80 max-w-2xl mb-8">
                Nem sempre é fácil entender o que está acontecendo com a gente. Às vezes ajuda ter um lugar seguro,
                ético e sem julgamentos para conversar sobre suas relações, escolhas profissionais e a vida que você quer
                construir.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => setSection('agendar')}
                  style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                  className="px-6 py-3 rounded text-sm font-medium hover:opacity-90 transition"
                >
                  Agendar Consulta Online
                </button>
                <button
                  type="button"
                  onClick={() => setSection('questionario')}
                  style={{ borderColor: PALETTE.marinho }}
                  className="px-6 py-3 rounded text-sm font-medium border hover:bg-[#17212B] hover:text-[#F3EEE7] transition"
                >
                  Questionário Gratuito
                </button>
              </div>
            </section>

            <section style={{ backgroundColor: '#EAE2D7', borderColor: PALETTE.cinza }} className="border-y py-14">
              <div className="max-w-4xl mx-auto px-6 text-center">
                <p className="text-xs uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-3">
                  O Propósito Oiro
                </p>
                <blockquote
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-2xl sm:text-3xl italic leading-snug mb-4"
                >
                  &ldquo;A psicologia não precisa de fórmulas prontas ou rótulos distantes. Ela acontece na conversa
                  genuína e na investigação cuidadosa da nossa história.&rdquo;
                </blockquote>
                <p className="text-sm font-medium text-[#17212B]/80">
                  Psicólogo Ronald CRP 05/55133 • Atendimento Adulto
                </p>
              </div>
            </section>

            <section className="max-w-6xl mx-auto px-6 py-16">
              <div className="mb-10">
                <p className="text-xs uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-2">
                  Os Três Pilares da Marca
                </p>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl sm:text-4xl font-semibold mb-2">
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
                    style={{ borderColor: PALETTE.cinza }}
                    className="border rounded-lg p-6 bg-[#F8F4EE] flex flex-col justify-between"
                  >
                    <div>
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
                        setSelectedPillar(pillar);
                        setSection('temas');
                      }}
                      style={{ color: PALETTE.vinho }}
                      className="text-sm font-semibold text-left hover:underline"
                    >
                      Explorar pilar →
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="max-w-5xl mx-auto px-6 pb-16">
              <div
                style={{ backgroundColor: PALETTE.marinho, color: PALETTE.creme }}
                className="rounded-xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
              >
                <div className="max-w-2xl">
                  <p style={{ color: PALETTE.rose }} className="text-xs uppercase tracking-[0.2em] font-semibold mb-2">
                    Agendamento Simplificado
                  </p>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-3xl font-semibold mb-3">
                    Sua consulta em poucos cliques
                  </h2>
                  <p className="text-sm leading-relaxed text-[#F3EEE7]/85">
                    Escolha seu horário na agenda oficial do Psicólogo Ronald, conclua a triagem e receba o link da
                    videochamada no seu e-mail e portal do cliente.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSection('agendar')}
                  style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                  className="px-6 py-3 rounded text-sm font-medium whitespace-nowrap hover:opacity-90 transition"
                >
                  Ver Horários Disponíveis
                </button>
              </div>
            </section>
          </>
        )}

        {section === 'temas' && (
          <section className="max-w-5xl mx-auto px-6 py-14">
            <p className="text-xs uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-2">Temas &amp; Pilares</p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold mb-6">
              {selectedPillar ? selectedPillar.title : 'Relacionamentos, Carreira e Vida Pessoal'}
            </h1>
            <p className="text-base leading-relaxed text-[#17212B]/80 mb-8 max-w-3xl">
              {selectedPillar
                ? selectedPillar.summary
                : 'Acompanhamento clínico online para adultos com base na Análise do Comportamento e na Terapia de Aceitação e Compromisso (ACT).'}
            </p>
            <div className="flex flex-wrap gap-3">
              {PILLARS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPillar(p)}
                  style={{
                    backgroundColor: selectedPillar?.id === p.id ? PALETTE.vinho : 'transparent',
                    color: selectedPillar?.id === p.id ? PALETTE.creme : PALETTE.marinho,
                    borderColor: PALETTE.marinho,
                  }}
                  className="px-4 py-2 rounded border text-sm"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </section>
        )}

        {section === 'cursos' && (
          <section className="max-w-6xl mx-auto px-6 py-14">
            <p className="text-xs uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-2">
              Cursos &amp; Workbooks
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold mb-3">
              Trilhas Psicoeducativas
            </h1>
            <p className="text-sm text-[#17212B]/80 mb-8 max-w-2xl">
              Materiais e cursos complementares voltados para o desenvolvimento de repertório psicológico no dia a dia.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {COURSES.map((course) => (
                <div
                  key={course.id}
                  style={{ borderColor: PALETTE.cinza }}
                  className="border rounded-lg p-6 bg-[#F8F4EE] flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#5A2632] font-semibold mb-1">{course.pillar}</p>
                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-semibold mb-2">
                      {course.title}
                    </h2>
                    <p className="text-sm text-[#17212B]/80">{course.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSection('agendar')}
                    style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                    className="px-4 py-2 rounded text-xs font-medium w-fit"
                  >
                    Conhecer e Agendar
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {section === 'sobre-ro' && (
          <section className="max-w-4xl mx-auto px-6 py-14 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#5A2632] font-semibold">Sobre o Rô</p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold">
              Psicólogo Ronald • CRP 05/55133
            </h1>
            <p className="text-base leading-relaxed text-[#17212B]/85">
              Atendimento psicológico online para adultos fundamentado na Análise do Comportamento e na Terapia de
              Aceitação e Compromisso (ACT), com foco em escuta cuidadosa, clareza e construção de caminhos possíveis
              sem fórmulas prontas.
            </p>
            <button
              type="button"
              onClick={() => setSection('agendar')}
              style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
              className="px-6 py-3 rounded text-sm font-medium"
            >
              Agendar Consulta Online
            </button>
          </section>
        )}

        {section === 'questionario' && (
          <section className="max-w-4xl mx-auto px-6 py-14">
            <p className="text-xs uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-2">
              Instrumento Psicoeducativo (20 itens)
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold mb-3">
              Como você está?
            </h1>
            <p className="text-sm leading-relaxed text-[#17212B]/80 mb-8">
              Recurso de autorreflexão e psicoeducação (1 = Nunca a 5 = Quase sempre). Não constitui diagnóstico ou
              avaliação psicométrica.
            </p>

            <form onSubmit={handleQuizSubmit} className="space-y-8">
              {QUIZ_BLOCKS.map((block) => (
                <div
                  key={block.id}
                  style={{ borderColor: PALETTE.cinza }}
                  className="border rounded-lg p-6 bg-[#F8F4EE] space-y-5"
                >
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-semibold">
                    {block.label}
                  </h2>
                  {block.items.map((item) => (
                    <div key={item.id} className="space-y-2 border-t pt-4 border-[#B8B0A7]/50">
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
                                borderColor: active ? PALETTE.vinho : PALETTE.cinza,
                              }}
                              className="px-3 py-1.5 rounded border text-xs"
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
                className="px-6 py-3 rounded text-sm font-medium"
              >
                Ver Leitura Reflexiva ({Object.keys(answers).length}/{allItems.length} respondidas)
              </button>
            </form>

            {showQuizResult && topBlock && (
              <div
                style={{ borderColor: PALETTE.vinho }}
                className="mt-8 border-2 rounded-lg p-6 bg-[#F8F4EE] space-y-3"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-[#5A2632] font-semibold">
                  Devolutiva Psicoeducativa Inicial
                </p>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-semibold">
                  Contexto com maior densidade atual: {topBlock.label} (média {topBlock.avg})
                </h3>
                <p className="text-sm leading-relaxed text-[#17212B]/85">
                  Os padrões indicam pontos relevantes para observar como respostas de curto prazo impactam sua
                  flexibilidade e alinhamento com o que importa para você. Se desejar aprofundar esses temas, você pode
                  agendar uma sessão individual.
                </p>
                <button
                  type="button"
                  onClick={() => setSection('agendar')}
                  style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                  className="px-5 py-2.5 rounded text-sm font-medium"
                >
                  Agendar Consulta Online
                </button>
              </div>
            )}
          </section>
        )}

        {section === 'agendar' && (
          <section className="max-w-3xl mx-auto px-6 py-14">
            <p className="text-xs uppercase tracking-[0.2em] text-[#5A2632] font-semibold mb-2">
              Psicólogo Ronald • CRP 05/55133
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold mb-3">
              Agendamento de Consulta Online
            </h1>
            <p className="text-sm text-[#17212B]/80 mb-8">
              Selecione um horário disponível e preencha seus dados para receber a confirmação.
            </p>

            <form onSubmit={handleBookingSubmit} className="space-y-6 border rounded-lg p-6 bg-[#F8F4EE] border-[#B8B0A7]">
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold mb-3">Horários Disponíveis</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {AVAILABLE_SLOTS.map((slot) => {
                    const isSelected = selectedSlot.day === slot.day && selectedSlot.time === slot.time;
                    return (
                      <button
                        key={`${slot.day}-${slot.time}`}
                        type="button"
                        onClick={() => {
                          setSelectedSlot(slot);
                          setBookingConfirmed(false);
                        }}
                        style={{
                          backgroundColor: isSelected ? PALETTE.vinho : '#F3EEE7',
                          color: isSelected ? PALETTE.creme : PALETTE.marinho,
                          borderColor: isSelected ? PALETTE.vinho : PALETTE.cinza,
                        }}
                        className="p-3 rounded border text-left text-xs"
                      >
                        <div className="font-semibold">{slot.day}</div>
                        <div>{slot.time}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Seu nome completo"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="px-4 py-2.5 rounded border border-[#B8B0A7] bg-[#F3EEE7] text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Seu e-mail"
                  value={patientEmail}
                  onChange={(e) => setPatientEmail(e.target.value)}
                  className="px-4 py-2.5 rounded border border-[#B8B0A7] bg-[#F3EEE7] text-sm"
                />
              </div>

              <button
                type="submit"
                style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                className="px-6 py-3 rounded text-sm font-medium"
              >
                Confirmar Pré-Agendamento
              </button>

              {bookingConfirmed && (
                <p className="text-sm font-medium text-[#5A2632]">
                  Horário reservado ({selectedSlot.day} às {selectedSlot.time}) para {patientName || 'você'}. Detalhes
                  enviados para {patientEmail || 'seu e-mail'}.
                </p>
              )}
            </form>
          </section>
        )}

        {section === 'portal' && (
          <section className="max-w-4xl mx-auto px-6 py-14 space-y-6">
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold">
              Portal do Cliente
            </h1>
            <div className="border rounded-lg p-6 bg-[#F8F4EE] border-[#B8B0A7] space-y-3">
              <p className="text-sm font-semibold">Próxima Sessão Agendada</p>
              <p className="text-sm text-[#17212B]/80">
                {selectedSlot.day} às {selectedSlot.time} • Psicólogo Ronald (CRP 05/55133) • Atendimento 100% Online
              </p>
              <button
                type="button"
                onClick={() => setSection('agendar')}
                style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                className="px-4 py-2 rounded text-xs font-medium"
              >
                Gerenciar Horário
              </button>
            </div>
          </section>
        )}

        {section === 'painel-clinico' && (
          <section className="max-w-4xl mx-auto px-6 py-14 space-y-6">
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold">
              Painel Clínico • Psicólogo Ronald (CRP 05/55133)
            </h1>
            <form onSubmit={handleSaveNote} className="border rounded-lg p-6 bg-[#F8F4EE] border-[#B8B0A7] space-y-4">
              <label className="block text-sm font-medium">Registro de Evolução / Observação Clínica</label>
              <textarea
                rows={4}
                value={clinicalNote}
                onChange={(e) => setClinicalNote(e.target.value)}
                className="w-full p-3 rounded border border-[#B8B0A7] bg-[#F3EEE7] text-sm"
              />
              <button
                type="submit"
                style={{ backgroundColor: PALETTE.vinho, color: PALETTE.creme }}
                className="px-5 py-2.5 rounded text-sm font-medium"
              >
                Salvar Anotação
              </button>
              {noteStatus && <p className="text-sm text-[#5A2632]">{noteStatus}</p>}
            </form>
          </section>
        )}

        {section === 'privacidade' && (
          <section className="max-w-4xl mx-auto px-6 py-14 space-y-4">
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold">
              Política de Privacidade (LGPD)
            </h1>
            <p className="text-sm leading-relaxed text-[#17212B]/85">
              Os dados e respostas informados nesta plataforma seguem os princípios da Lei Geral de Proteção de Dados
              (Lei nº 13.709/2018) e o sigilo profissional previsto para a atuação psicológica.
            </p>
          </section>
        )}

        {section === 'termos' && (
          <section className="max-w-4xl mx-auto px-6 py-14 space-y-4">
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-4xl font-semibold">
              Termos do Contrato Terapêutico
            </h1>
            <p className="text-sm leading-relaxed text-[#17212B]/85">
              O acompanhamento psicológico online ocorre em conformidade com a Resolução CFP nº 11/2018 e o Código de
              Ética Profissional do Psicólogo, com combinados de horário, sigilo e modalidade remota acordados entre
              profissional e cliente.
            </p>
          </section>
        )}
      </main>

      <footer style={{ backgroundColor: PALETTE.marinho, color: PALETTE.creme }} className="pt-14 pb-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8 pb-10 border-b border-[#F3EEE7]/15">
          <div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-semibold mb-2">
              oiro psicologia
            </p>
            <p className="text-xs leading-relaxed text-[#F3EEE7]/80">
              Um espaço para conversar sobre aquilo que normalmente fica difícil de colocar em palavras.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-[#C49A9A] mb-3">Navegação Rápida</p>
            <ul className="space-y-1.5 text-xs text-[#F3EEE7]/80">
              <li>
                <button type="button" onClick={() => setSection('inicio')} className="hover:underline">
                  Início
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setSection('agendar')} className="hover:underline">
                  Terapia Online
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setSection('agendar')} className="hover:underline">
                  Agendamento Automático
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setSection('questionario')} className="hover:underline">
                  Questionário Gratuito
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setSection('cursos')} className="hover:underline">
                  Cursos &amp; Workbooks
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-[#C49A9A] mb-3">Atendimento Regulado</p>
            <ul className="space-y-1.5 text-xs text-[#F3EEE7]/80">
              <li>Psicoterapia Individual para Adultos</li>
              <li>Atendimento 100% Online (Brasil e Exterior)</li>
              <li>Resolução CFP nº 11/2018 (Telepsicoterapia)</li>
              <li>Conformidade de Dados LGPD (Lei 13.709/18)</li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-[#C49A9A] mb-3">
              Identificação Profissional
            </p>
            <p className="text-xs font-semibold mb-2">Psicólogo Ronald • CRP 05/55133</p>
            <p className="text-xs leading-relaxed text-[#F3EEE7]/80 mb-3">
              Serviços prestados estritamente em conformidade com o Código de Ética Profissional do Psicólogo (CFP).
            </p>
            <button
              type="button"
              onClick={() => setSection('painel-clinico')}
              className="text-xs underline text-[#C49A9A] hover:text-[#F3EEE7]"
            >
              Painel Clínico
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 pt-6 space-y-3 text-xs text-[#F3EEE7]/75">
          <p>
            <strong>Atenção:</strong> Este site e o questionário não realizam atendimento de urgência ou emergência. Em
            caso de crise aguda ou risco de vida, ligue imediatamente para o <strong>CVV (188)</strong> ou procure o
            pronto-socorro mais próximo.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p>© 2026 Oiro Psicologia • Psicólogo Ronald (CRP 05/55133). Todos os direitos reservados.</p>
            <div className="flex gap-4">
              <button type="button" onClick={() => setSection('privacidade')} className="hover:underline">
                Política de Privacidade
              </button>
              <button type="button" onClick={() => setSection('termos')} className="hover:underline">
                Termos do Contrato Terapêutico
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
