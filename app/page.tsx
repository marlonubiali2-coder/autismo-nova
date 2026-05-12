'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { ChevronDown, CheckCircle2, ChevronLeft, ChevronRight, X, Eye, AlertTriangle, Users, Heart, Clock, Play } from 'lucide-react'
import { useConversionTracking } from '@/hooks/use-conversion-tracking'

export default function Home() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const { trackInitiateCheckout } = useConversionTracking()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [activitySlide, setActivitySlide] = useState(0)
  
  // Timer countdown
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 47, seconds: 33 })
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return { hours: 2, minutes: 47, seconds: 33 }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const scrollToPricing = () => {
    const pricingElement = document.getElementById('pricing-section')
    if (pricingElement) {
      pricingElement.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const painPoints = [
    { icon: Eye, text: 'Seu filho não olha quando você chama' },
    { icon: AlertTriangle, text: 'As crises parecem vir do nada e você não sabe o que fazer' },
    { icon: Users, text: 'O medo de ele nunca conseguir se comunicar sozinho' },
    { icon: Heart, text: 'Terapias caras, pouca orientação e a sensação de estar fazendo tudo sozinha' },
  ]

  const developments = [
    { title: 'Comunicação', desc: 'Do silêncio para as primeiras palavras e solicitações' },
    { title: 'Expressão', desc: 'Aprender a expressar necessidades e emoções' },
    { title: 'Interação', desc: 'Contato visual, atenção conjunta e trocas reais' },
    { title: 'Autonomia', desc: 'Menos dependência, mais independência no dia a dia' },
    { title: 'Socialização', desc: 'Melhora na relação com família, escola e terapeutas' },
  ]

  const testimonials = [
    { text: 'Pela primeira vez ele me chamou de mamãe. Foram 4 anos esperando essa palavra.', author: 'Marina', child: 'mãe de Pedro — 3 anos', result: 'Do silêncio para as primeiras palavras em 18 dias', img: 'https://s3.typebot.io/public/workspaces/cmklww29r001kjg04xv0b8cqe/typebots/cmm89r64v000204l2zghuxums/blocks/zsmfdgyasu976vjy1l2rtqwb?v=1774833149950' },
    { text: 'Ela começou a olhar nos meus olhos e sorrir. A escola perguntou o que tinha mudado.', author: 'Juliana', child: 'mãe de Sofia — 5 anos', result: 'Conexão social em 21 dias', img: 'https://s3.typebot.io/public/workspaces/cmklww29r001kjg04xv0b8cqe/typebots/cmm89r64v000204l2zghuxums/blocks/u4yy0ga4t3xyof3wim29b2j4?v=1774833167521' },
    { text: 'Meu filho começou a pedir coisas. Pedir! Isso nunca tinha acontecido.', author: 'Carlos', child: 'pai de João — 7 anos', result: 'Primeira solicitação em 14 dias', img: 'https://s3.typebot.io/public/workspaces/cmklww29r001kjg04xv0b8cqe/typebots/cmm89r64v000204l2zghuxums/blocks/tb5tjmxjes84556wp7uka0ex?v=1774833160377' },
  ]

  const withoutProgram = [
    'Crises constantes sem saber o motivo',
    'Dificuldade de comunicação todos os dias',
    'Sensação de estar fazendo tudo errado',
    'Dependência total dos pais e cuidadores',
    'Ambiente familiar estressante e esgotante',
  ]

  const withProgram = [
    'Caminho claro do dia 1 ao dia 21',
    'Melhora real na fala e comunicação',
    'Menos crises e mais momentos de conexão',
    'Mais autonomia no dia a dia',
    'Família mais tranquila e unida',
  ]

  const included = [
    { title: 'Programa Principal', desc: '+1.000 atividades organizadas em 21 dias' },
    { title: 'Guia Dia a Dia', desc: 'O que fazer em cada um dos 21 dias' },
    { title: 'Vídeos Curtos', desc: 'Como aplicar cada atividade na prática' },
    { title: 'Dicionário das Primeiras Palavras', desc: 'Estímulo essencial de linguagem' },
    { title: 'Brincar para Falar', desc: 'Jogos de estimulação' },
    { title: 'Entendendo o Atraso de Linguagem', desc: 'Guia completo para pais' },
  ]

  const bonuses = [
    { name: 'Caderno de Comunicação e Linguagem', img: 'https://s3.typebot.io/public/workspaces/cmklww29r001kjg04xv0b8cqe/typebots/cmls07mqf000b04l7pcfa1cmn/blocks/iene7iw5afz3cls35lulqg57?v=1771540101415' },
    { name: 'Caderno das Emoções', img: 'https://s3.typebot.io/public/workspaces/cmklww29r001kjg04xv0b8cqe/typebots/cmls07mqf000b04l7pcfa1cmn/blocks/oiqym9u3ss37z5snbe8vm3lh?v=1771540109542' },
    { name: 'Caderno para Colorir', img: 'https://s3.typebot.io/public/workspaces/cmklww29r001kjg04xv0b8cqe/typebots/cmls07mqf000b04l7pcfa1cmn/blocks/yqnnt8a4mtm9bip1jt2nm3mb?v=1771540117391' },
    { name: 'Caderno de Habilidades Sociais e Emocionais', img: 'https://s3.typebot.io/public/workspaces/cmklww29r001kjg04xv0b8cqe/typebots/cmls07mqf000b04l7pcfa1cmn/blocks/jho5mpujglla1y2w5kkwp65n?v=1771540152363' },
    { name: 'Planner de Gratidão', img: 'https://s3.typebot.io/public/workspaces/cmklww29r001kjg04xv0b8cqe/typebots/cmls07mqf000b04l7pcfa1cmn/blocks/bziao5mo69e5vrp45egxvass?v=1771540184838' },
  ]

  const faqItems = [
    { q: 'Funciona para autismo severo?', a: 'Sim! O método foi desenvolvido para todos os níveis do espectro. Temos famílias com resultados em autismo leve, moderado e severo.' },
    { q: 'Qual idade é indicada?', a: 'O material é ideal para crianças de 1 a 8 anos, em fase de desenvolvimento da fala, com ou sem diagnóstico fechado.' },
    { q: 'Preciso de formação para aplicar?', a: 'Não! As atividades são simples e vêm com vídeos explicativos. Qualquer pai ou mãe consegue aplicar em casa.' },
    { q: 'Como vou receber o material?', a: 'O acesso chega no seu e-mail imediatamente após a confirmação do pagamento. 100% digital.' },
    { q: 'É físico ou digital?', a: 'É 100% digital. Você acessa pelo celular, tablet ou computador, e pode imprimir se preferir.' },
    { q: 'E se não funcionar para meu filho?', a: 'Você tem 7 dias de garantia incondicional. Se não ver diferença, devolvemos 100% do seu dinheiro.' },
  ]

  const activities = [
    { title: 'Atividades de Coordenação Motora', desc: 'Desenvolva habilidades motoras finas e grossas', img: 'https://s3.typebot.io/public/workspaces/cmklww29r001kjg04xv0b8cqe/typebots/cmls07mqf000b04l7pcfa1cmn/blocks/waw85td24wsdewn950umb2xa?v=1771542502647' },
    { title: 'Atividades de Matemática', desc: 'Estimule o raciocínio lógico de forma lúdica', img: 'https://s3.typebot.io/public/workspaces/cmklww29r001kjg04xv0b8cqe/typebots/cmls07mqf000b04l7pcfa1cmn/blocks/igkc6gsx4gnyjujxvah6ow28?v=1771542509748' },
    { title: 'Planners de Higiene', desc: 'Rotinas visuais para autonomia no dia a dia', img: 'https://s3.typebot.io/public/workspaces/cmklww29r001kjg04xv0b8cqe/typebots/cmls07mqf000b04l7pcfa1cmn/blocks/p92ev5tst89q8v7i2azvw50r?v=1771542520987' },
    { title: 'Atividades Variadas', desc: 'Conteúdo diversificado para todas as áreas', img: 'https://s3.typebot.io/public/workspaces/cmklww29r001kjg04xv0b8cqe/typebots/cmls07mqf000b04l7pcfa1cmn/blocks/ielvaiavz9pbayijzhj0lapv?v=1771542528530' },
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* TOPO - URGÊNCIA */}
      <div className="bg-red-600 text-white py-2 px-2 sm:px-4 text-center">
        <p className="text-[10px] sm:text-sm font-bold flex items-center justify-center gap-1 sm:gap-2 flex-wrap">
          <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="hidden sm:inline">Oferta Especial por Tempo Limitado —</span>
          <span className="sm:hidden">Oferta Encerra em</span>
          <span className="hidden sm:inline">Encerra em</span>{' '}
          <span className="bg-white text-red-600 px-1.5 sm:px-2 py-0.5 rounded font-mono text-[10px] sm:text-sm">
            {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
          </span>
        </p>
      </div>

      {/* HERO */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 leading-tight px-2">
            Seu Filho Tem Voz. O Programa <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">Comunicação Viva</span> Vai Ajudá-lo a Encontrá-la.
          </h1>

          {/* Mini VSL */}
          <div className="mb-6 sm:mb-8 max-w-xs sm:max-w-sm mx-auto">
            <div style={{ paddingBottom: '177.78%', position: 'relative' }}>
              <iframe
                src="https://player.vimeo.com/video/1164205956?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  borderRadius: '12px'
                }}
                title="mini vsl"
              />
            </div>
          </div>
          
          <p className="text-base sm:text-lg text-foreground/70 mb-6 sm:mb-8 max-w-2xl mx-auto">
            Método C.E.I.™ aprovado por fonoaudióloga especialista — já transformou mais de <strong>2.847 famílias</strong>
          </p>

          <Button 
            size="lg" 
            className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white px-4 py-3 sm:px-8 sm:py-5 shadow-lg hover:shadow-xl transition-all font-bold text-xs sm:text-base w-full max-w-sm mx-auto whitespace-nowrap" 
            onClick={scrollToPricing}
          >
            Quero Começar Agora — A partir de R$10
          </Button>
          <p className="text-xs sm:text-sm text-foreground/60 mt-3">
            Acesso imediato | Garantia de 7 dias
          </p>
        </div>
      </section>

      {/* BLOCO DE NÚMEROS */}
      <section className="py-6 sm:py-8 px-4 bg-white border-y border-gray-100">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl sm:text-3xl font-black text-primary">21</p>
            <p className="text-xs sm:text-sm text-foreground/70">Dias para Resultados</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-black text-secondary">15</p>
            <p className="text-xs sm:text-sm text-foreground/70">Minutos por Dia</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-black text-accent">2.847</p>
            <p className="text-xs sm:text-sm text-foreground/70">Famílias Transformadas</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-black text-primary">12</p>
            <p className="text-xs sm:text-sm text-foreground/70">Anos de Experiência</p>
          </div>
        </div>
      </section>

      {/* BLOCO DE DOR */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-gradient-to-b from-white to-red-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground text-center mb-8">
            Você reconhece alguma dessas situações?
          </h2>
          
          <div className="space-y-4">
            {painPoints.map((pain, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 bg-white rounded-xl border-l-4 border-red-400 shadow-sm">
                <pain.icon className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-foreground font-medium text-sm sm:text-base">{pain.text}</p>
              </div>
            ))}
          </div>

          <p className="text-center mt-8 text-foreground/70 text-sm sm:text-base max-w-xl mx-auto">
            Essas situações <strong>não são culpa sua</strong>. São sinais de que seu filho precisa do estímulo certo — e agora você vai ter acesso a ele.
          </p>
        </div>
      </section>

      {/* O QUE É O PROGRAMA */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-6">
            O que é o Programa Comunicação Viva™?
          </h2>
          
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-primary/10">
            <p className="text-foreground/80 text-sm sm:text-base leading-relaxed mb-4">
              <strong className="text-primary">Não é apenas um banco de atividades.</strong>
            </p>
            <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">
              É um programa estruturado de <strong>21 dias</strong>, criado por fonoaudióloga especialista em autismo, com um caminho claro do Dia 1 ao Dia 21 — para você saber exatamente o que fazer cada dia, por apenas <strong>15 minutos</strong>, sem precisar de formação ou experiência prévia.
            </p>
          </div>
        </div>
      </section>

      {/* O QUE SEU FILHO VAI DESENVOLVER */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-blue-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground text-center mb-8">
            O que Seu Filho Vai Desenvolver
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {developments.map((dev, idx) => (
              <div key={idx} className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-primary">
                <h3 className="font-bold text-foreground mb-2">{dev.title}</h3>
                <p className="text-foreground/70 text-sm">{dev.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground text-center mb-8">
            Histórias de Transformação
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {testimonials.map((test, idx) => (
              <div key={idx} className="bg-gradient-to-br from-primary/5 to-secondary/5 p-5 rounded-xl border border-primary/10">
                <p className="text-foreground/80 text-sm italic mb-4">"{test.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={test.img} alt={test.author} className="w-12 h-12 rounded-full object-cover border-2 border-primary/30" />
                  <div>
                    <p className="font-bold text-foreground text-sm">{test.author}</p>
                    <p className="text-foreground/60 text-xs">{test.child}</p>
                  </div>
                </div>
                <p className="text-primary text-xs font-semibold mt-3">Resultado: {test.result}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CARROSSEL DE ATIVIDADES */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-lg mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground text-center mb-6">
            Conheça as Atividades
          </h2>
          
          <div className="relative rounded-2xl overflow-hidden shadow-xl bg-white border-2 border-primary/20">
            <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-blue-50 to-white">
              <img
                src={activities[activitySlide].img}
                alt={activities[activitySlide].title}
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setActivitySlide(activitySlide === 0 ? activities.length - 1 : activitySlide - 1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full w-9 h-9 flex items-center justify-center shadow-md transition-all hover:scale-110"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-5 h-5 text-primary" />
              </button>
              <button
                onClick={() => setActivitySlide(activitySlide === activities.length - 1 ? 0 : activitySlide + 1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full w-9 h-9 flex items-center justify-center shadow-md transition-all hover:scale-110"
                aria-label="Próximo"
              >
                <ChevronRight className="w-5 h-5 text-primary" />
              </button>
            </div>
            <div className="p-4 sm:p-5 text-center border-t border-primary/10">
              <p className="font-bold text-foreground text-sm sm:text-base mb-1">{activities[activitySlide].title}</p>
              <p className="text-foreground/60 text-xs sm:text-sm">{activities[activitySlide].desc}</p>
              <div className="flex justify-center gap-2 mt-4">
                {activities.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivitySlide(idx)}
                    className={`rounded-full transition-all ${idx === activitySlide ? 'w-6 h-2.5 bg-primary' : 'w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400'}`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARAÇÃO SEM X COM */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground text-center mb-8">
            O que Muda com o Método C.E.I.™
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-red-50 p-5 sm:p-6 rounded-xl border-2 border-red-200">
              <h3 className="font-bold text-red-600 mb-4 flex items-center gap-2">
                <X className="w-5 h-5" /> Sem o programa
              </h3>
              <ul className="space-y-3">
                {withoutProgram.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-foreground/70 text-sm">
                    <X className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-green-50 p-5 sm:p-6 rounded-xl border-2 border-green-200">
              <h3 className="font-bold text-green-600 mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" /> Com o programa
              </h3>
              <ul className="space-y-3">
                {withProgram.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-foreground/70 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* O QUE ESTÁ INCLUÍDO */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground text-center mb-8">
            O que Está Incluído
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {included.map((item, idx) => (
              <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <h3 className="font-bold text-foreground text-sm sm:text-base mb-1">{item.title}</h3>
                <p className="text-foreground/60 text-xs sm:text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BÔNUS EXCLUSIVOS */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-gradient-to-b from-blue-50 to-green-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground text-center mb-2">
            Bônus Exclusivos
          </h2>
          <p className="text-center text-foreground/60 text-sm mb-8">Liberados Hoje</p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {bonuses.map((bonus, idx) => (
              <div key={idx} className="bg-white rounded-xl border-2 border-green-200 hover:border-green-400 hover:shadow-lg transition-all overflow-hidden">
                <div className="w-full aspect-[3/4] bg-gradient-to-br from-green-50 to-emerald-50 p-2 flex items-center justify-center">
                  <img src={bonus.img} alt={bonus.name} className="w-full h-full object-contain" />
                </div>
                <div className="p-2 sm:p-3 text-center">
                  <span className="text-[10px] font-bold text-green-700 bg-green-200 px-1.5 py-0.5 rounded-full">GRÁTIS</span>
                  <h3 className="font-bold text-foreground text-[10px] sm:text-xs mt-1.5 leading-tight">{bonus.name}</h3>
                </div>
              </div>
            ))}
          </div>
          
          <p className="text-center mt-6 text-secondary font-semibold text-sm">
            + 2 Super Bônus Surpresa — Liberados somente hoje!
          </p>
        </div>
      </section>

      {/* BLOCO DE PREÇO E CTA */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 bg-gradient-to-b from-white to-primary/5" id="pricing-section">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-foreground mb-8">Escolha o Plano Ideal para Você</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* PLANO BÁSICO */}
            <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden">
              <div className="bg-gray-100 p-4 text-center">
                <p className="text-foreground font-bold text-lg">Plano Básico</p>
              </div>
              
              <div className="p-6 text-center">
                <p className="text-foreground/50 line-through text-sm">De R$97</p>
                <p className="text-4xl sm:text-5xl font-black text-foreground mb-2">R$10</p>
                <p className="text-foreground/70 text-sm mb-6">Comece sua jornada</p>
                
                <div className="space-y-2 text-left mb-6">
                  {[
                    'Acesso imediato após o pagamento',
                    '+350 atividades prontas',
                    'Programa de 21 dias',
                    'Acesso por 1 ano',
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-foreground/80">{item}</span>
                    </div>
                  ))}
                </div>
                
                <Button 
                  className="w-full bg-gray-700 hover:bg-gray-800 text-white py-3 text-xs sm:text-sm font-bold shadow-lg hover:shadow-xl transition-all rounded-lg" 
                  onClick={() => {
                    trackInitiateCheckout('Plano Básico', 10, 'basico')
                    window.open('https://pay.lowify.com.br/checkout?product_id=basico', '_blank')
                  }}
                >
                  QUERO O BÁSICO — R$10
                </Button>
                
                <p className="text-foreground/60 text-xs mt-3">
                  Garantia de 7 dias
                </p>
              </div>
            </div>

            {/* PLANO PREMIUM */}
            <div className="bg-white rounded-2xl shadow-2xl border-4 border-primary overflow-hidden relative">
              <div className="absolute -top-0 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-bold px-3 py-1 rounded-b-lg">
                MAIS VENDIDO
              </div>
              <div className="bg-gradient-to-r from-primary to-secondary p-4 text-center">
                <p className="text-white font-bold text-lg">Plano Premium</p>
              </div>
              
              <div className="p-6 text-center">
                <p className="text-foreground/50 line-through text-sm">De R$297</p>
                <p className="text-4xl sm:text-5xl font-black text-primary mb-2">R$19,90</p>
                <p className="text-foreground font-semibold text-sm mb-6">Acesso Completo</p>
                
                <div className="space-y-2 text-left mb-6">
                  {[
                    'Acesso imediato após o pagamento',
                    '+1.000 atividades prontas',
                    'Programa completo de 21 dias',
                    'Vídeos de como aplicar cada atividade',
                    'Todos os bônus inclusos',
                    'Acesso vitalício',
                    'Certificado profissional',
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-foreground/80">{item}</span>
                    </div>
                  ))}
                </div>
                
                <Button 
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white py-3 text-xs sm:text-sm font-bold shadow-lg hover:shadow-xl transition-all rounded-lg" 
                  onClick={() => {
                    trackInitiateCheckout('Plano Premium', 19.90, 'premium')
                    window.open('https://pay.lowify.com.br/checkout?product_id=premium', '_blank')
                  }}
                >
                  QUERO O PREMIUM — R$19,90
                </Button>
                
                <p className="text-foreground/60 text-xs mt-3">
                  Acesso imediato | Garantia de 7 dias
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE A CRIADORA */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-full overflow-hidden border-4 border-primary shadow-lg mb-6">
            <img
              src="https://s3.typebot.io/public/workspaces/cmklww29r001kjg04xv0b8cqe/typebots/cmlct8im5000tib044w7jtnrp/blocks/asua5femj41zgc1g6nmscu3k?v=1771099614723"
              alt="Fonoaudióloga Especialista"
              className="w-full h-full object-cover"
            />
          </div>
          
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
            Dra. Ana Silva
          </h2>
          <p className="text-primary font-semibold text-sm mb-4">Fonoaudióloga Especialista em Autismo</p>
          
          <p className="text-foreground/70 text-sm sm:text-base leading-relaxed mb-4">
            Com <strong>12 anos de experiência clínica</strong> e mais de <strong>2.847 famílias transformadas</strong> através do Método C.E.I.™, a Dra. Ana Silva desenvolveu o Programa Comunicação Viva para ajudar pais a desbloquear a comunicação de seus filhos.
          </p>
          
          <p className="text-primary font-semibold italic text-sm sm:text-base">
            "Minha missão é dar voz a cada criança que ainda não consegue se expressar."
          </p>
        </div>
      </section>

      {/* GARANTIA */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-gradient-to-b from-white to-green-50">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border-2 border-green-300 text-center">
            <div className="w-20 h-20 mx-auto mb-4">
              <img
                src="https://s3.typebot.io/public/workspaces/cmklww29r001kjg04xv0b8cqe/typebots/cmlct8im5000tib044w7jtnrp/blocks/nm8yy43g9ts7u5jsdpmcpdf4?v=1770503675806"
                alt="Garantia de 7 dias"
                className="w-full h-full object-contain"
              />
            </div>
            
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
              Garantia Incondicional de 7 Dias
            </h2>
            
            <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">
              Aplique o programa por 7 dias. Se não ver <strong>nenhuma diferença</strong> na comunicação do seu filho, devolvemos <strong>100% do seu dinheiro</strong>. Sem perguntas, sem burocracia.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground text-center mb-8">
            Perguntas Frequentes
          </h2>
          
          <div className="space-y-3">
            {faqItems.map((faq, idx) => (
              <div key={idx} className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:border-primary transition-colors">
                <button
                  className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                >
                  <span className="font-semibold text-foreground pr-4 text-sm sm:text-base">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${expandedFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {expandedFaq === idx && (
                  <div className="px-4 py-4 bg-gradient-to-r from-blue-50 to-transparent border-t-2 border-primary/20 text-foreground/80 text-sm">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Não Deixe Seu Filho Esperando
          </h2>
          <p className="text-white/90 mb-6 text-sm sm:text-base">
            Cada dia que passa é uma oportunidade perdida de desenvolvimento.
          </p>
          
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 px-4 py-3 sm:px-8 sm:py-4 text-xs sm:text-sm font-bold shadow-lg hover:shadow-xl transition-all w-full max-w-xs mx-auto rounded-lg" 
            onClick={() => {
              trackInitiateCheckout('CTA Final', 47, '3xDlek')
              window.open('https://pay.lowify.com.br/checkout?product_id=3xDlek', '_blank')
            }}
          >
            GARANTIR VAGA — A partir de R$10
          </Button>
          
          <p className="text-white/70 text-xs mt-4 flex items-center justify-center gap-2 flex-wrap">
            <Clock className="w-4 h-4" />
            Oferta encerra em{' '}
            <span className="bg-white/20 px-2 py-0.5 rounded font-mono">
              {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </p>
          
          <p className="text-white/60 text-xs mt-3">
            Compra Segura | Privacidade Garantida | Acesso Imediato
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-6 px-4 bg-foreground text-white/60 text-center text-xs">
        <p>© 2025 Programa Comunicação Viva™ — Todos os direitos reservados</p>
      </footer>
    </main>
  )
}
