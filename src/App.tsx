import React from 'react';
import { 
  CheckCircle2, 
  Target, 
  Brain, 
  Users, 
  Heart, 
  ShieldCheck, 
  ArrowRight, 
  Star, 
  BookOpen, 
  Video, 
  Award, 
  Zap,
  XCircle,
  ChevronDown,
  Clock,
  Gift
} from 'lucide-react';
import { motion } from 'motion/react';

const CTA_LINK = "https://pay.cakto.com.br/3beqfuf_787101";

const Section = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <section className={`py-20 px-6 md:px-12 lg:px-24 ${className}`}>
    <div className="max-w-6xl mx-auto">
      {children}
    </div>
  </section>
);

const Button = ({ children, className = "", primary = true }: { children: React.ReactNode, className?: string, primary?: boolean }) => (
  <a 
    href={CTA_LINK}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg ${
      primary 
        ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-200" 
        : "bg-white text-emerald-700 border-2 border-emerald-600 hover:bg-emerald-50"
    } ${className}`}
  >
    {children}
  </a>
);

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <header className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 bg-[url('https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center">
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-[2px]"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-emerald-400 uppercase bg-emerald-400/10 border border-emerald-400/20 rounded-full">
            Metodologia Inovadora de Formação
          </span>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white leading-tight mb-6">
            Transforme o Jogo: Use o <span className="italic text-emerald-400">Futebol de Mesa</span> para Moldar o Futuro dos Seus Alunos
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-10 font-light leading-relaxed">
            Descubra como uma ferramenta lúdica e estratégica pode desenvolver foco, disciplina e inteligência emocional em crianças e jovens de forma integral.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button>Quero Começar Agora</Button>
            <div className="flex items-center gap-2 text-slate-400 text-sm mt-4 sm:mt-0">
              <ShieldCheck className="w-5 h-5" />
              Garantia de 7 dias incondicional
            </div>
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </header>

      {/* The Problem */}
      <Section className="bg-white">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif mb-6 leading-tight">
              A Educação Tradicional está <span className="text-red-600 italic">Perdendo a Batalha</span> para as Telas?
            </h2>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                Professores e pais enfrentam hoje o maior desafio da história: a falta de atenção crônica, a baixa tolerância à frustração e o sedentarismo digital.
              </p>
              <p>
                As ferramentas pedagógicas comuns parecem não ser mais suficientes para engajar alunos que buscam estímulos constantes. O resultado? <span className="font-semibold text-slate-900">Desinteresse, indisciplina e dificuldades de socialização.</span>
              </p>
              <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-red-500 italic">
                "Como ensinar estratégia, paciência e ética em um mundo que exige tudo para agora?"
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: <XCircle className="text-red-500" />, label: "Falta de Foco" },
              { icon: <XCircle className="text-red-500" />, label: "Baixa Resiliência" },
              { icon: <XCircle className="text-red-500" />, label: "Dificuldade Social" },
              { icon: <XCircle className="text-red-500" />, label: "Sedentarismo" },
            ].map((item, i) => (
              <div key={i} className="p-6 bg-slate-50 rounded-2xl flex flex-col items-center text-center gap-3">
                {item.icon}
                <span className="font-medium text-slate-800">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* The Solution */}
      <Section className="bg-slate-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-600/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">A Solução está no Tabuleiro</h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            O Futebol de Mesa não é apenas um jogo. É um laboratório de vida onde cada botão movido representa uma decisão estratégica e emocional.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Cognição em Ação",
              desc: "Estimula o raciocínio lógico, geometria aplicada e visão espacial de forma prática e divertida.",
              icon: <Brain className="w-10 h-10 text-emerald-400" />
            },
            {
              title: "Inteligência Emocional",
              desc: "Ensina a lidar com a vitória, a derrota e a pressão do tempo, construindo resiliência real.",
              icon: <Heart className="w-10 h-10 text-emerald-400" />
            },
            {
              title: "Formação Social",
              desc: "Promove o respeito às regras, a ética competitiva e a integração entre diferentes gerações.",
              icon: <Users className="w-10 h-10 text-emerald-400" />
            }
          ].map((benefit, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <div className="mb-6">{benefit.icon}</div>
              <h3 className="text-2xl font-serif mb-4">{benefit.title}</h3>
              <p className="text-slate-400 leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Course Content */}
      <Section className="bg-[#FDFCFB]">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4">O Que Você Vai Dominar</h2>
          <p className="text-slate-600">Um roteiro completo da teoria à prática pedagógica.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold flex items-center gap-3 mb-6">
              <Video className="text-emerald-600" /> Curso Online (Vídeo-Aulas)
            </h3>
            {[
              "História e Evolução do Futebol de Mesa como Esporte",
              "Fundamentos Técnicos: Do toque à estratégia avançada",
              "Pedagogia do Esporte: Como aplicar em sala de aula",
              "Organização de Torneios e Projetos Escolares",
              "Psicologia do Jogo: Foco e Tomada de Decisão",
              "Adaptações para diferentes faixas etárias"
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                <span className="text-slate-700">{item}</span>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-bold flex items-center gap-3 mb-6">
              <BookOpen className="text-emerald-600" /> E-book Exclusivo
            </h3>
            {[
              "Guia Prático de Regras Simplificadas para Iniciantes",
              "Planos de Aula Prontos para Professores de Ed. Física",
              "Fichas de Avaliação de Desempenho Socioemocional",
              "Lista de Materiais e Fornecedores Recomendados",
              "Estudos de Caso: Sucesso em Projetos Sociais",
              "Dicas de Ouro para Treinadores de Base"
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                <span className="text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* For Whom */}
      <Section className="bg-emerald-50">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="p-10 bg-white rounded-[40px] shadow-xl shadow-emerald-900/5">
            <h3 className="text-2xl font-bold text-emerald-800 mb-8 flex items-center gap-2">
              <CheckCircle2 className="text-emerald-600" /> Este curso É para você se:
            </h3>
            <ul className="space-y-4">
              {[
                "É professor e busca inovar nas suas aulas.",
                "Trabalha com projetos sociais e quer engajar jovens.",
                "É pai/mãe e quer uma atividade que desenvolva o foco do seu filho.",
                "Acredita que o esporte é a melhor ferramenta de educação.",
                "Deseja se tornar um especialista em Pedagogia do Esporte."
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2.5 shrink-0" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-10 bg-slate-100 rounded-[40px]">
            <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-2">
              <XCircle className="text-slate-400" /> Este curso NÃO é para você se:
            </h3>
            <ul className="space-y-4">
              {[
                "Busca apenas entretenimento sem propósito educativo.",
                "Não acredita no potencial de transformação do esporte.",
                "Quer resultados mágicos sem aplicar a metodologia.",
                "Prefere manter métodos de ensino ultrapassados.",
                "Não tem interesse no desenvolvimento humano integral."
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2.5 shrink-0" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Testimonial */}
      <Section className="bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center gap-1 mb-8">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />)}
          </div>
          <blockquote className="text-2xl md:text-3xl font-serif italic text-slate-800 mb-10 leading-relaxed">
            "Eu estava com dificuldades para prender a atenção dos meus alunos do 6º ano. Depois que implementamos o projeto de Futebol de Mesa com a metodologia do curso, a mudança foi drástica. Não só o comportamento melhorou, mas vi alunos tímidos se tornando líderes estratégicos. É uma ferramenta poderosa que vai muito além do jogo."
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <img 
              src="https://picsum.photos/seed/teacher/100/100" 
              alt="Avatar" 
              className="w-16 h-16 rounded-full border-2 border-emerald-500 p-1"
              referrerPolicy="no-referrer"
            />
            <div className="text-left">
              <p className="font-bold text-slate-900">Ricardo S. Oliveira</p>
              <p className="text-slate-500 text-sm">Prof. de Educação Física e Coordenador Pedagógico</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Bonuses */}
      <Section className="bg-slate-900 text-white">
        <div className="text-center mb-16">
          <span className="text-emerald-400 font-bold tracking-widest uppercase text-sm">Presentes Exclusivos</span>
          <h2 className="text-4xl font-serif mt-2">Bônus Estratégicos para sua Jornada</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Comunidade de Educadores",
              desc: "Acesso ao grupo fechado para troca de experiências, materiais e networking com outros profissionais.",
              value: "R$ 197,00",
              icon: <Users className="w-8 h-8" />
            },
            {
              title: "Masterclass: Marketing para Projetos",
              desc: "Como vender sua ideia para escolas, prefeituras e patrocinadores de forma profissional.",
              value: "R$ 247,00",
              icon: <Zap className="w-8 h-8" />
            }
          ].map((bonus, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 flex gap-6 items-start">
              <div className="p-4 bg-emerald-600/20 rounded-2xl text-emerald-400">
                {bonus.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">{bonus.title}</h3>
                <p className="text-slate-400 mb-4">{bonus.desc}</p>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-500 line-through">De {bonus.value}</span>
                  <span className="text-emerald-400 font-bold">POR R$ 0,00</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Pricing & Guarantee */}
      <Section className="bg-white text-center">
        <div className="max-w-3xl mx-auto p-12 rounded-[50px] border-2 border-emerald-600 relative overflow-hidden shadow-2xl shadow-emerald-100">
          <div className="absolute top-0 right-0 bg-emerald-600 text-white px-10 py-2 rotate-45 translate-x-10 translate-y-4 font-bold">
            OFERTA ÚNICA
          </div>
          
          <h2 className="text-3xl font-serif mb-4">Invista no Futuro da sua Carreira e dos seus Alunos</h2>
          <p className="text-slate-500 mb-8">Acesso imediato ao Curso Online + E-book + Todos os Bônus</p>
          
          <div className="mb-8">
            <span className="text-slate-400 line-through text-xl">R$ 497,00</span>
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl font-bold text-slate-900">12x de</span>
              <span className="text-6xl font-black text-emerald-600">R$ 22,91</span>
            </div>
            <p className="text-slate-900 font-medium mt-2">ou R$ 197,00 à vista</p>
          </div>

          <Button className="w-full mb-6">QUERO MINHA VAGA AGORA</Button>
          
          <div className="flex items-center justify-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Compra 100% Segura
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-emerald-600" /> Acesso Vitalício
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-12 max-w-4xl mx-auto">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/3699/3699516.png" 
            alt="Garantia" 
            className="w-32 opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="text-left">
            <h3 className="text-2xl font-serif mb-4">Risco Zero: Garantia Incondicional de 7 Dias</h3>
            <p className="text-slate-600 leading-relaxed">
              Eu confio tanto na transformação que este método proporciona que ofereço uma garantia total. Se em até 7 dias você achar que o conteúdo não é para você, basta um e-mail e devolvemos 100% do seu investimento. Sem perguntas, sem burocracia.
            </p>
          </div>
        </div>
      </Section>

      {/* FAQ / Objection Handling */}
      <Section className="bg-slate-50">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif">Dúvidas Frequentes</h2>
        </div>
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            { q: "Preciso saber jogar futebol de mesa?", a: "Não! O curso ensina desde os fundamentos básicos até as técnicas avançadas. Você aprenderá junto com seus alunos." },
            { q: "O curso serve para crianças de qual idade?", a: "A metodologia é adaptável para crianças a partir de 7 anos até o ensino médio e projetos com adultos." },
            { q: "Como recebo o acesso?", a: "Imediatamente após a confirmação do pagamento, você receberá um e-mail com todos os dados de acesso à nossa plataforma exclusiva." },
            { q: "O material é certificado?", a: "Sim, ao concluir o curso você recebe um certificado de participação que pode ser usado para horas complementares e currículo." }
          ].map((item, i) => (
            <details key={i} className="group bg-white rounded-2xl border border-slate-200 p-6 cursor-pointer">
              <summary className="flex items-center justify-between font-bold text-slate-900 list-none">
                {item.q}
                <ChevronDown className="w-5 h-5 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <footer className="bg-emerald-900 py-20 px-6 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif mb-8">Pronto para ser o educador que transforma vidas através do esporte?</h2>
          <p className="text-xl text-emerald-100/70 mb-12">Não deixe para amanhã a inovação que seus alunos precisam hoje. As vagas com bônus são limitadas.</p>
          <Button className="bg-white text-emerald-900 hover:bg-emerald-50">SIM! QUERO TRANSFORMAR MINHA PRÁTICA</Button>
          <p className="mt-12 text-emerald-100/40 text-sm">
            © {new Date().getFullYear()} Pedagogia do Futebol de Mesa. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
