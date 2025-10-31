import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { MessageCircle, Clock, Target, Users, Calendar, Heart, Dumbbell, Phone, MapPin, Instagram, Facebook } from 'lucide-react'
import './App.css'

// Importar imagens
import logoFull from './assets/Group86.pdf.png'
import logoText from './assets/3.png'
import logoIcon from './assets/1.png'
import gymPhoto from './assets/WhatsAppImage2025-10-12at10.56.59.jpeg'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  const whatsappNumber = '5535997742332' // WhatsApp Oásis Centro de Treinamento
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Olá! Gostaria de saber mais sobre os planos da Oásis Centro de Treinamento.`

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(sectionId)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-yellow-500/20">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logoIcon} alt="Oásis" className="h-10 w-10" />
              <img src={logoText} alt="Oásis Centro de Treinamento" className="h-8" />
            </div>
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('home')} className="text-white hover:text-yellow-400 transition-colors">Início</button>
              <button onClick={() => scrollToSection('about')} className="text-white hover:text-yellow-400 transition-colors">Sobre</button>
              <button onClick={() => scrollToSection('methodology')} className="text-white hover:text-yellow-400 transition-colors">Metodologia</button>
              <button onClick={() => scrollToSection('classes')} className="text-white hover:text-yellow-400 transition-colors">Aulas</button>
              <button onClick={() => scrollToSection('plans')} className="text-white hover:text-yellow-400 transition-colors">Planos</button>
              <button onClick={() => scrollToSection('events')} className="text-white hover:text-yellow-400 transition-colors">Eventos</button>
              <button onClick={() => scrollToSection('contact')} className="text-white hover:text-yellow-400 transition-colors">Contato</button>
            </div>
            <Button 
              onClick={() => window.open(whatsappLink, '_blank')}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              WhatsApp
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={gymPhoto} 
            alt="Oásis Centro de Treinamento" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 z-10 text-white">
          <div className="max-w-3xl">
            <img src={logoFull} alt="Oásis" className="h-32 mb-8 animate-fade-in" />
            <h1 className="text-6xl font-bold mb-6 animate-fade-in-up">
              Transforme Seu <span className="text-yellow-400">Corpo</span> e <span className="text-yellow-400">Mente</span>
            </h1>
            <p className="text-xl mb-8 text-gray-300 animate-fade-in-up animation-delay-200">
              Bem-vindo ao seu refúgio de saúde e bem-estar. No Oásis, cada treino é uma jornada de transformação.
            </p>
            <div className="flex gap-4 animate-fade-in-up animation-delay-400">
              <Button 
                onClick={() => window.open(whatsappLink, '_blank')}
                size="lg"
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-lg px-8 py-6"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Comece Agora
              </Button>
              <Button 
                onClick={() => scrollToSection('about')}
                size="lg"
                variant="outline"
                className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-bold text-lg px-8 py-6"
              >
                Saiba Mais
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">Nosso <span className="text-yellow-400">Propósito</span></h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
            <p className="text-xl text-gray-700 leading-relaxed">
              No Oásis Centro de Treinamento, acreditamos que o fitness vai além do físico. Nossa missão é criar um ambiente acolhedor onde cada pessoa encontra motivação, suporte e as ferramentas necessárias para alcançar seus objetivos. Somos mais do que uma academia - somos uma comunidade comprometida com a transformação integral de nossos alunos.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-2 border-yellow-400/20 hover:border-yellow-400 transition-all hover:shadow-xl">
              <CardHeader>
                <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Target className="h-8 w-8 text-black" />
                </div>
                <CardTitle className="text-2xl text-center">Resultados Reais</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-gray-600">
                  Metodologia comprovada e acompanhamento personalizado para garantir que você alcance seus objetivos.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-yellow-400/20 hover:border-yellow-400 transition-all hover:shadow-xl">
              <CardHeader>
                <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Users className="h-8 w-8 text-black" />
                </div>
                <CardTitle className="text-2xl text-center">Comunidade</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-gray-600">
                  Faça parte de uma família que se apoia mutuamente e celebra cada conquista juntos.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-yellow-400/20 hover:border-yellow-400 transition-all hover:shadow-xl">
              <CardHeader>
                <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Dumbbell className="h-8 w-8 text-black" />
                </div>
                <CardTitle className="text-2xl text-center">Excelência</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-gray-600">
                  Equipamentos de última geração e profissionais qualificados para oferecer o melhor treinamento.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">Nossa <span className="text-yellow-400">Metodologia</span></h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 leading-relaxed">
              Desenvolvemos uma abordagem única que combina ciência do exercício, nutrição e bem-estar mental. Cada programa é cuidadosamente elaborado para atender às necessidades individuais, garantindo progresso sustentável e duradouro.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-900 p-8 rounded-lg border border-yellow-400/20 hover:border-yellow-400 transition-all">
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">Avaliação Completa</h3>
              <p className="text-gray-300">
                Iniciamos com uma avaliação física detalhada, análise de composição corporal e entendimento dos seus objetivos pessoais para criar um plano totalmente personalizado.
              </p>
            </div>

            <div className="bg-gray-900 p-8 rounded-lg border border-yellow-400/20 hover:border-yellow-400 transition-all">
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">Treino Personalizado</h3>
              <p className="text-gray-300">
                Programas de treinamento adaptados ao seu nível, com progressão gradual e ajustes constantes baseados na sua evolução e feedback.
              </p>
            </div>

            <div className="bg-gray-900 p-8 rounded-lg border border-yellow-400/20 hover:border-yellow-400 transition-all">
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">Acompanhamento Contínuo</h3>
              <p className="text-gray-300">
                Monitoramento regular do seu progresso com ajustes no treino, orientação nutricional e suporte motivacional para manter você no caminho certo.
              </p>
            </div>

            <div className="bg-gray-900 p-8 rounded-lg border border-yellow-400/20 hover:border-yellow-400 transition-all">
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">Resultados Sustentáveis</h3>
              <p className="text-gray-300">
                Focamos em criar hábitos saudáveis de longo prazo, não apenas resultados temporários. Sua transformação é para a vida toda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">Nossos <span className="text-yellow-400">Horários</span></h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
          </div>

          <div className="max-w-3xl mx-auto">
            <Card className="border-2 border-yellow-400/20">
              <CardContent className="p-8">
                <div className="flex items-center justify-center mb-8">
                  <Clock className="h-12 w-12 text-yellow-400" />
                </div>
                <div className="space-y-4 text-center">
                  <div className="flex justify-between items-center py-4 border-b border-gray-200">
                    <span className="font-semibold text-lg">Segunda a Sexta</span>
                    <span className="text-xl text-yellow-400 font-bold">05:00 - 22:00</span>
                  </div>
                  <div className="flex justify-between items-center py-4 border-b border-gray-200">
                    <span className="font-semibold text-lg">Sábado</span>
                    <span className="text-xl text-yellow-400 font-bold">08:00 - 12:00</span>
                  </div>
                  <div className="flex justify-between items-center py-4">
                    <span className="font-semibold text-lg">Domingo e Feriados</span>
                    <span className="text-xl text-yellow-400 font-bold">09:00 - 12:00</span>
                  </div>
                </div>
                <div className="mt-8 text-center">
                  <p className="text-gray-600 mb-4">Horários flexíveis para se adaptar à sua rotina</p>
                  <Button 
                    onClick={() => window.open(whatsappLink, '_blank')}
                    className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Agende sua Visita
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Classes Section */}
      <section id="classes" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">Aulas em <span className="text-yellow-400">Grupo</span></h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
            <p className="text-xl text-gray-700 leading-relaxed">
              Nossas aulas em grupo combinam energia, motivação e resultados. Treine com pessoas que compartilham seus objetivos e descubra o poder da comunidade.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { name: 'Musculação', description: 'Treino completo com equipamentos modernos e acompanhamento profissional', icon: '💪' },
              { name: 'Spinning', description: 'Pedale rumo aos seus objetivos com aulas energizantes e motivadoras', icon: '🚴' },
              { name: 'Mat Pilates', description: 'Fortalecimento do core, melhora da postura e flexibilidade no solo', icon: '🧘' },
              { name: 'Jump', description: 'Aula dinâmica no mini-trampolim para queimar calorias e se divertir', icon: '🤸' },
              { name: 'Step Dance', description: 'Coreografias no step combinando dança, ritmo e condicionamento', icon: '💃' }
            ].map((classItem, index) => (
              <Card key={index} className="border-2 border-yellow-400/20 hover:border-yellow-400 transition-all hover:shadow-xl">
                <CardHeader>
                  <div className="text-5xl mb-4 text-center">{classItem.icon}</div>
                  <CardTitle className="text-2xl text-center">{classItem.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-gray-600">{classItem.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              onClick={() => window.open(whatsappLink, '_blank')}
              size="lg"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-lg px-8 py-6"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Conheça os Horários das Aulas
            </Button>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">Nossos <span className="text-yellow-400">Planos</span></h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 leading-relaxed">
              Temos o plano perfeito para você. Entre em contato e descubra qual se encaixa melhor nos seus objetivos e rotina.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { 
                name: 'Mensal', 
                features: [
                  'Treino todos os dias da semana',
                  'Um acesso por dia',
                  'Consultoria física personalizada',
                  'Treino montado por treinador',
                  'App de acompanhamento',
                  'Todas as aulas em grupo',
                  'Maquinários modernos',
                  'Vestiários com duchas quentes',
                  'Secador de cabelo',
                  'Armários disponíveis',
                  'Área de cardio completa',
                  'Revisão mensal de treino'
                ],
                highlight: false
              },
              { 
                name: 'Mensal Recorrente', 
                features: [
                  'Todos os benefícios do Mensal',
                  'Catraca livre (múltiplos acessos/dia)',
                  'Pagamento automático no cartão',
                  'Treino todos os dias',
                  'Consultoria física personalizada',
                  'App de acompanhamento',
                  'Todas as aulas em grupo',
                  'Maquinários modernos',
                  'Vestiários completos',
                  'Área de cardio',
                  'Revisão mensal de treino'
                ],
                highlight: true
              },
              { 
                name: 'Anual', 
                features: [
                  'Todos os benefícios anteriores',
                  'Catraca livre (múltiplos acessos/dia)',
                  '4 avaliações físicas com bioimpedância',
                  'Melhor custo-benefício',
                  'Acompanhamento anual completo',
                  'Treino todos os dias',
                  'Consultoria física personalizada',
                  'App de acompanhamento',
                  'Todas as aulas em grupo',
                  'Maquinários modernos',
                  'Vestiários completos',
                  'Revisão mensal de treino',
                  'Economia garantida'
                ],
                highlight: false
              }
            ].map((plan, index) => (
              <Card key={index} className={`${plan.highlight ? 'border-4 border-yellow-400 scale-105 shadow-2xl' : 'border-2 border-yellow-400/20'} bg-gray-900`}>
                <CardHeader>
                  {plan.highlight && (
                    <div className="bg-yellow-400 text-black text-sm font-bold py-1 px-3 rounded-full w-fit mx-auto mb-4">
                      MAIS POPULAR
                    </div>
                  )}
                  <CardTitle className="text-3xl text-center text-yellow-400">{plan.name}</CardTitle>
                  <CardDescription className="text-center text-gray-400 mt-4">
                    {plan.name === 'Mensal' ? 'Flexibilidade para começar' : plan.name === 'Mensal Recorrente' ? 'Praticidade e liberdade' : 'Melhor investimento no seu bem-estar'}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-8 max-h-96 overflow-y-auto">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-yellow-400 mr-2 mt-1">✓</span>
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    onClick={() => window.open(whatsappLink, '_blank')}
                    className={`w-full ${plan.highlight ? 'bg-yellow-400 hover:bg-yellow-500 text-black' : 'bg-gray-800 hover:bg-gray-700 text-white'} font-bold`}
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Consultar Valores
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 text-lg">
              Entre em contato para conhecer condições especiais e formas de pagamento
            </p>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">Nossos <span className="text-yellow-400">Eventos</span></h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
            <p className="text-xl text-gray-700 leading-relaxed">
              No Oásis, acreditamos que fitness também é diversão e comunidade. Participamos e organizamos eventos que unem nossos alunos e promovem um estilo de vida saudável.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 border-yellow-400/20 hover:border-yellow-400 transition-all">
              <CardHeader>
                <Users className="h-12 w-12 text-yellow-400 mb-4" />
                <CardTitle className="text-2xl">Aulões em Grupo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Aulas especiais com grupos maiores, energia contagiante e motivação em dobro. Momentos únicos de integração e superação coletiva.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-yellow-400/20 hover:border-yellow-400 transition-all">
              <CardHeader>
                <Dumbbell className="h-12 w-12 text-yellow-400 mb-4" />
                <CardTitle className="text-2xl">Corridas de Rua</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Organizamos corridas de rua abertas para toda a comunidade. Promovendo saúde, bem-estar e integração social através do esporte.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-yellow-400/20 hover:border-yellow-400 transition-all">
              <CardHeader>
                <Heart className="h-12 w-12 text-yellow-400 mb-4" />
                <CardTitle className="text-2xl">Datas Temáticas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Comemoramos datas especiais com eventos temáticos, decoração, atividades diferenciadas e muita diversão. Celebre conosco!
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-yellow-400/20 hover:border-yellow-400 transition-all">
              <CardHeader>
                <Calendar className="h-12 w-12 text-yellow-400 mb-4" />
                <CardTitle className="text-2xl">Eventos Comunitários</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Participamos ativamente da comunidade com eventos que promovem saúde, bem-estar e integração social. Juntos somos mais fortes!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Causes Section */}
      <section id="causes" className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">Causas que <span className="text-yellow-400">Apoiamos</span></h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 leading-relaxed">
              Acreditamos que uma comunidade forte vai além das paredes da academia. Por isso, apoiamos causas que fazem a diferença na vida das pessoas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="bg-gray-900 border-2 border-yellow-400/20 hover:border-yellow-400 transition-all">
              <CardHeader>
                <div className="text-5xl mb-4 text-center">❤️</div>
                <CardTitle className="text-2xl text-center text-yellow-400">Saúde para Todos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-gray-300">
                  Oferecemos bolsas de treinamento para pessoas em situação de vulnerabilidade, promovendo saúde e bem-estar para todos.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-2 border-yellow-400/20 hover:border-yellow-400 transition-all">
              <CardHeader>
                <div className="text-5xl mb-4 text-center">🌱</div>
                <CardTitle className="text-2xl text-center text-yellow-400">Sustentabilidade</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-gray-300">
                  Comprometidos com o meio ambiente, adotamos práticas sustentáveis e apoiamos projetos de preservação ambiental.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-2 border-yellow-400/20 hover:border-yellow-400 transition-all">
              <CardHeader>
                <div className="text-5xl mb-4 text-center">🎓</div>
                <CardTitle className="text-2xl text-center text-yellow-400">Educação Física</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-gray-300">
                  Apoiamos programas de educação física em escolas públicas, levando conhecimento sobre saúde e exercício para crianças e jovens.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 text-lg mb-6">
              Quer saber mais sobre nossas iniciativas sociais?
            </p>
            <Button 
              onClick={() => window.open(whatsappLink, '_blank')}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Entre em Contato
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-yellow-400 to-yellow-500">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-black">Entre em <span className="text-white">Contato</span></h2>
            <div className="w-24 h-1 bg-black mx-auto mb-8"></div>
            <p className="text-xl text-black leading-relaxed">
              Estamos prontos para ajudar você a começar sua jornada de transformação. Fale conosco agora!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 border-black/20">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-3">
                  <Phone className="h-6 w-6 text-yellow-600" />
                  Telefone e WhatsApp
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">Entre em contato direto conosco:</p>
                <Button 
                  onClick={() => window.open(whatsappLink, '_blank')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold"
                  size="lg"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Chamar no WhatsApp
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-black/20">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-3">
                  <MapPin className="h-6 w-6 text-yellow-600" />
                  Localização
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-2">Venha nos visitar:</p>
                <p className="font-semibold text-lg mb-4">
                  Rua Exemplo, 123<br />
                  Bairro Centro<br />
                  São Paulo - SP
                </p>
                <Button 
                  variant="outline"
                  className="w-full border-black hover:bg-black hover:text-white"
                >
                  Ver no Mapa
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center gap-6 mt-12">
            <Button 
              variant="outline" 
              size="lg"
              className="border-black hover:bg-black hover:text-white rounded-full w-16 h-16"
            >
              <Instagram className="h-6 w-6" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-black hover:bg-black hover:text-white rounded-full w-16 h-16"
            >
              <Facebook className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-6 md:mb-0">
              <img src={logoIcon} alt="Oásis" className="h-12 w-12" />
              <div>
                <img src={logoText} alt="Oásis Centro de Treinamento" className="h-8 mb-2" />
                <p className="text-gray-400 text-sm">Transformando vidas desde 2020</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-400 text-sm">© 2025 Oásis Centro de Treinamento</p>
              <p className="text-gray-400 text-sm">Todos os direitos reservados</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button
        onClick={() => window.open(whatsappLink, '_blank')}
        className="fixed bottom-8 right-8 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl z-50 animate-bounce hover:animate-none transition-all"
        aria-label="WhatsApp"
      >
        <MessageCircle className="h-8 w-8" />
      </button>
    </div>
  )
}

export default App

