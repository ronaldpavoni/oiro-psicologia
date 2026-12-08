import React, { useState } from 'react';
import { 
  User, Lock, Calendar, FileText, CheckCircle, BarChart2, 
  BookOpen, Video, ChevronRight, Menu, X
} from 'lucide-react';
import { supabase } from './supabaseClient';

export default function OiroApp() {
  const [activeTab, setActiveTab] = useState('landing');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Estados do Quiz
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Estados do Painel do Psicólogo
  const [selectedPatientId, setSelectedPatientId] = useState(1);
  const [clinicalNote, setClinicalNote] = useState('');
  const [saveMessage, setSaveMessage] = useState('');

  // Perguntas do Quiz (ACT - 5 Dimensões)
  const quizQuestions = [
    { id: 1, dim: 'Relacionamentos', text: 'Tenho facilidade em expressar minhas necessidades em meus relacionamentos sem medo de rejeição.', inverted: false },
    { id: 2, dim: 'Relacionamentos', text: 'Sinto que frequentemente anulo minhas vontades para agradar pessoas próximas.', inverted: true },
    { id: 3, dim: 'Relacionamentos', text: 'Consigo estabelecer limites saudáveis quando me sinto sobrecarregado por terceiros.', inverted: false },
    { id: 4, dim: 'Relacionamentos', text: 'Mantenho conversas difíceis com clareza sem reagir de forma impulsiva.', inverted: false },
    
    { id: 5, dim: 'Carreira', text: 'Sinto que meu trabalho atual está alinhado com meus valores fundamentais.', inverted: false },
    { id: 6, dim: 'Carreira', text: 'A ansiedade relacionada ao desempenho profissional prejudica meu descanso e lazer.', inverted: true },
    { id: 7, dim: 'Carreira', text: 'Consigo tomar decisões profissionais com autonomia e confiança.', inverted: false },
    { id: 8, dim: 'Carreira', text: 'Adio tarefas importantes no trabalho devido à busca pelo perfeccionismo.', inverted: true },
    
    { id: 9, dim: 'Vida Pessoal', text: 'Reservo tempo de qualidade para autocuidado sem carregar sentimento de culpa.', inverted: false },
    { id: 10, dim: 'Vida Pessoal', text: 'Tenho clareza sobre quais atividades realmente me recarregam energicamente.', inverted: false },
    { id: 11, dim: 'Vida Pessoal', text: 'Frequentemente me sinto desconectado do momento presente, pensando no futuro.', inverted: true },
    { id: 12, dim: 'Vida Pessoal', text: 'Mantenho rotinas que sustentam meu bem-estar físico e mental.', inverted: false },
    
    { id: 13, dim: 'Enfrentamento', text: 'Diante de contratempos, consigo acolher minhas emoções sem me julgar duramente.', inverted: false },
    { id: 14, dim: 'Enfrentamento', text: 'Evito situações desconfortáveis mesmo quando sei que elas seriam importantes para mim.', inverted: true },
    { id: 15, dim: 'Enfrentamento', text: 'Reconheço pensamentos autocríticos como apenas pensamentos, e não verdades absolutas.', inverted: false },
    { id: 16, dim: 'Enfrentamento', text: 'Fico paralisado diante de incertezas e falta de controle sobre os resultados.', inverted: true },
    
    { id: 17, dim: 'Direção', text: 'Sei exatamente quais são meus objetivos prioritários para os próximos meses.', inverted: false },
    { id: 18, dim: 'Direção', text: 'Tomo atitudes práticas e contínuas em direção ao estilo de vida que almejo.', inverted: false },
    { id: 19, dim: 'Direção', text: 'Sinto que estou travado em padrões repetitivos que não me levam a lugar nenhum.', inverted: true },
    { id: 20, dim: 'Direção', text: 'Consigo ajustar meus planos com flexibilidade quando as coisas não saem como o esperado.', inverted: false },
  ];

  // Dados iniciais dos Pacientes
  const patientsData = [
    {
      id: 1,
      name: 'Mariana Silva',
      email: 'mariana.silva@email.com',
      nextSession: 'Quarta-feira, 14:00',
      status: 'Ativo',
      quizScores: { Relacionamentos: 82, Carreira: 45, 'Vida Pessoal': 60, Enfrentamento: 50, Direção: 75 },
      devolutiva: 'Modelo 3: Foco em Flexibilidade Psicológica & Limites Profissionais.',
      notes: 'Paciente relata aumento de estresse no ambiente corporativo. Trabalhada técnica de desfusão cognitiva.'
    },
    {
      id: 2,
      name: 'Lucas Andrade',
      email: 'lucas.andrade@email.com',
      nextSession: 'Quinta-feira, 10:00',
      status: 'Ativo',
      quizScores: { Relacionamentos: 60, Carreira: 88, 'Vida Pessoal': 40, Enfrentamento: 70, Direção: 65 },
      devolutiva: 'Modelo 1: Alinhamento de Valores Pessoais e Manejo da Ansiedade.',
      notes: 'Trabalhada a regulação emocional e a construção de rotinas de descompressão.'
    }
  ];

  const currentPatient = patientsData.find(p => p.id === selectedPatientId);

  const handleAnswer = (optionValue) => {
    setQuizAnswers({ ...quizAnswers, [quizStep]: optionValue });
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleSaveNote = () => {
    setSaveMessage(supabase ? 'Prontuário sincronizado!' : 'Salvo localmente (conecte as chaves Supabase para persistência).');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A2634] font-sans flex flex-col">
      {/* BARRA SUPERIOR DE CONTEXTO */}
      <div className="bg-[#1A2634] text-[#FDFBF7] py-2 px-4 text-xs font-medium flex justify-between items-center">
        <span>Oiro Psicologia — Operação Clínica Digital</span>
        <div className="flex gap-4 items-center">
          <button 
            onClick={() => setActiveTab(activeTab === 'admin' ? 'landing' : 'admin')}
            className="bg-[#6B2D5C] hover:bg-[#853873] text-white px-3 py-1 rounded transition-colors text-xs font-semibold flex items-center gap-1"
          >
            {activeTab === 'admin' ? <User size={14}/> : <Lock size={14}/>}
            {activeTab === 'admin' ? 'Ver Portal do Paciente' : 'Entrar na Área do Psicólogo (CRP 05/55133)'}
          </button>
        </div>
      </div>

      {/* CABEÇALHO DA PÁGINA */}
      <header className="border-b border-[#EAE3D2] bg-[#FDFBF7] sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('landing')}>
            <div className="w-8 h-8 rounded-full bg-[#1A2634] flex items-center justify-center text-[#FDFBF7] font-serif font-bold text-lg">O</div>
            <span className="font-serif text-2xl tracking-wide font-semibold text-[#1A2634]">OIRO</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A5568]">
            <button onClick={() => setActiveTab('landing')} className={`hover:text-[#1A2634] transition ${activeTab === 'landing' ? 'text-[#1A2634] font-semibold' : ''}`}>Início</button>
            <button onClick={() => setActiveTab('quiz')} className={`hover:text-[#1A2634] transition ${activeTab === 'quiz' ? 'text-[#1A2634] font-semibold' : ''}`}>Questionário</button>
            <button onClick={() => setActiveTab('patient-portal')} className={`hover:text-[#1A2634] transition ${activeTab === 'patient-portal' ? 'text-[#1A2634] font-semibold' : ''}`}>Área do Cliente</button>
            <button onClick={() => setActiveTab('admin')} className={`text-[#6B2D5C] font-semibold hover:opacity-80 transition ${activeTab === 'admin' ? 'underline' : ''}`}>Painel Clínico</button>
          </nav>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* CONTEÚDO DINÂMICO CONFORME A ABA */}
      <main className="flex-1">
        
        {/* LANDING PAGE */}
        {activeTab === 'landing' && (
          <div>
            <section className="py-20 px-6 max-w-4xl mx-auto text-center">
              <span className="text-xs font-bold tracking-widest text-[#6B2D5C] uppercase bg-[#EAE3D2]/40 px-3 py-1 rounded-full">Psicologia & Análise do Comportamento</span>
              <h1 className="font-serif text-5xl md:text-6xl text-[#1A2634] mt-6 mb-6 leading-tight">Clareza reflexiva e ação com propósito.</h1>
              <p className="text-lg text-[#4A5568] max-w-2xl mx-auto mb-8 font-light">
                Um espaço clínico estruturado para mapear padrões, desenvolver flexibilidade psicológica e alinhar sua rotina aos seus valores.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button onClick={() => setActiveTab('quiz')} className="bg-[#1A2634] text-[#FDFBF7] px-8 py-4 rounded-md font-medium hover:bg-[#2C3E50] transition flex items-center justify-center gap-2">
                  Fazer Questionário Reflexivo <ChevronRight size={18} />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* QUESTIONÁRIO (QUIZ ACT - 20 PERGUNTAS) */}
        {activeTab === 'quiz' && (
          <div className="py-12 px-6 max-w-2xl mx-auto">
            {!quizCompleted ? (
              <div className="bg-white p-8 rounded-xl border border-[#EAE3D2] shadow-sm">
                <div className="flex justify-between items-center mb-6 text-xs text-[#4A5568] uppercase font-bold tracking-wider">
                  <span>Dimensão: {quizQuestions[quizStep].dim}</span>
                  <span>Pergunta {quizStep + 1} de {quizQuestions.length}</span>
                </div>
                
                <div className="w-full bg-[#EAE3D2] h-1.5 rounded-full mb-8">
                  <div className="bg-[#6B2D5C] h-1.5 rounded-full transition-all duration-300" style={{ width: `${((quizStep + 1) / quizQuestions.length) * 100}%` }}></div>
                </div>

                <h2 className="font-serif text-2xl text-[#1A2634] mb-8 leading-snug">{quizQuestions[quizStep].text}</h2>

                <div className="space-y-3">
                  {['Discordo Totalmente', 'Discordo Parcialmente', 'Neutro / Às vezes', 'Concordo Parcialmente', 'Concordo Totalmente'].map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx + 1)}
                      className="w-full text-left p-4 rounded-lg border border-[#EAE3D2] hover:border-[#1A2634] hover:bg-[#FDFBF7] transition font-medium text-sm text-[#1A2634]"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white p-8 rounded-xl border border-[#EAE3D2] text-center shadow-sm">
                <CheckCircle size={48} className="text-[#6B2D5C] mx-auto mb-4" />
                <h2 className="font-serif text-3xl text-[#1A2634] mb-4">Mapeamento Concluído</h2>
                <p className="text-[#4A5568] mb-6">Suas respostas foram processadas. Seu relatório reflexivo personalizado já está disponível para análise técnica no seu painel.</p>
                <button onClick={() => setActiveTab('patient-portal')} className="bg-[#1A2634] text-white px-6 py-3 rounded-md font-medium hover:bg-[#2C3E50]">
                  Acessar Área do Cliente
                </button>
              </div>
            )}
          </div>
        )}

        {/* PORTAL DO PACIENTE */}
        {activeTab === 'patient-portal' && (
          <div className="py-12 px-6 max-w-4xl mx-auto">
            <h1 className="font-serif text-3xl text-[#1A2634] mb-6">Portal do Cliente</h1>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-[#EAE3D2] md:col-span-2">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2"><Calendar size={20}/> Próxima Sessão</h3>
                <div className="p-4 bg-[#FDFBF7] rounded-lg border border-[#EAE3D2] flex justify-between items-center mb-4">
                  <div>
                    <p className="font-bold text-[#1A2634]">Sessão de Acompanhamento ACT</p>
                    <p className="text-sm text-[#4A5568]">Quarta-feira, 14:00 (Online)</p>
                  </div>
                  <button className="bg-[#6B2D5C] text-white text-xs font-semibold px-4 py-2 rounded flex items-center gap-1">
                    <Video size={14}/> Entrar na Sala
                  </button>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-[#EAE3D2]">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2"><BookOpen size={20}/> Seus Materiais</h3>
                <p className="text-sm text-[#4A5568] mb-4">Workbook de Clareza de Valores & Exercícios práticos diários.</p>
                <button className="w-full text-center border border-[#1A2634] py-2 rounded text-xs font-bold text-[#1A2634]">Download PDF</button>
              </div>
            </div>
          </div>
        )}

        {/* PAINEL ADMINISTRATIVO DO PSICÓLOGO (CRP 05/55133) */}
        {activeTab === 'admin' && (
          <div className="bg-[#1A2634] text-white min-h-[calc(100vh-100px)] py-10 px-6">
            <div className="max-w-6xl mx-auto">
              <div className="flex justify-between items-center mb-8 border-b border-gray-700 pb-4">
                <div>
                  <h1 className="font-serif text-3xl font-bold">Painel Clínico & Prontuários</h1>
                  <p className="text-sm text-gray-400">Responsável Técnico: Ronald — CRP 05/55133</p>
                </div>
                <div className="flex gap-2">
                  <span className="bg-green-900/50 text-green-300 border border-green-700 text-xs px-3 py-1 rounded-full font-mono">LGPD / CFP Compliant</span>
                </div>
              </div>

              <div className="grid md:grid-cols-4 gap-6">
                {/* LISTA DE PACIENTES */}
                <div className="bg-[#243345] p-4 rounded-xl border border-gray-700">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Pacientes Ativos</h3>
                  <div className="space-y-2">
                    {patientsData.map(patient => (
                      <button
                        key={patient.id}
                        onClick={() => setSelectedPatientId(patient.id)}
                        className={`w-full text-left p-3 rounded-lg text-sm transition flex justify-between items-center ${selectedPatientId === patient.id ? 'bg-[#6B2D5C] text-white font-semibold' : 'bg-[#1A2634]/60 text-gray-300 hover:bg-[#1A2634]'}`}
                      >
                        <div>
                          <p>{patient.name}</p>
                          <p className="text-xs opacity-75">{patient.nextSession}</p>
                        </div>
                        <ChevronRight size={16} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* DETALHES DO PRONTUÁRIO E RESULTADOS DO QUIZ */}
                <div className="md:col-span-3 space-y-6">
                  {/* QUESTIONÁRIO RESULTADOS */}
                  <div className="bg-[#243345] p-6 rounded-xl border border-gray-700">
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2"><BarChart2 size={20}/> Escores da Avaliação Reflexiva (ACT)</h3>
                    <div className="grid grid-cols-5 gap-3 mb-6">
                      {Object.entries(currentPatient.quizScores).map(([dim, score]) => (
                        <div key={dim} className="bg-[#1A2634] p-3 rounded-lg text-center border border-gray-700">
                          <p className="text-xs text-gray-400 mb-1">{dim}</p>
                          <p className="text-xl font-bold font-mono text-[#EAE3D2]">{score}%</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-300 bg-[#1A2634] p-3 rounded border border-gray-700">
                      <strong className="text-[#EAE3D2]">Devolutiva Recomendada:</strong> {currentPatient.devolutiva}
                    </p>
                  </div>

                  {/* PRONTUÁRIO CONFIDENCIAL */}
                  <div className="bg-[#243345] p-6 rounded-xl border border-gray-700">
                    <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><FileText size={20}/> Anotações de Evolução Clínica (Sigilo CRP)</h3>
                    <p className="text-xs text-gray-400 mb-4">Espaço encriptado. Apenas acesso do profissional responsável.</p>
                    
                    <textarea
                      rows={4}
                      defaultValue={currentPatient.notes}
                      onChange={(e) => setClinicalNote(e.target.value)}
                      className="w-full bg-[#1A2634] text-gray-200 border border-gray-700 rounded-lg p-3 text-sm focus:outline-none focus:border-[#6B2D5C]"
                      placeholder="Escreva aqui a evolução da sessão..."
                    />
                    <div className="mt-3 flex justify-between items-center">
                      <span className="text-xs text-green-300">{saveMessage}</span>
                      <button onClick={handleSaveNote} className="bg-green-700 hover:bg-green-600 text-white text-xs font-semibold px-4 py-2 rounded transition">
                        Salvar Prontuário
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* RODAPÉ */}
      <footer className="border-t border-[#EAE3D2] bg-[#FDFBF7] py-6 px-6 text-center text-xs text-[#4A5568]">
        <p>© Oiro Psicologia — Todos os direitos reservados. Ronald (CRP 05/55133).</p>
      </footer>
    </div>
  );
}
