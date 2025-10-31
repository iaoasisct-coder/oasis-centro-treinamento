# Prompt Descritivo Detalhado - Design do Site Oásis Centro de Treinamento

## 🎨 IDENTIDADE VISUAL E PALETA DE CORES

### Cores Principais
O site utiliza uma paleta de cores sofisticada e energética que transmite força, modernidade e profissionalismo:

- **Amarelo Vibrante (#F4C430)**: Cor primária utilizada como destaque em todos os elementos interativos. Este amarelo dourado aparece em:
  - Títulos e palavras-chave destacadas
  - Todos os botões de call-to-action (CTAs)
  - Ícones e elementos gráficos
  - Bordas de cards em hover
  - Linhas decorativas sob títulos de seção
  - Scrollbar personalizada
  - Logo da academia

- **Preto Profundo (#1a1a1a)**: Utilizado para criar contraste dramático e sofisticação:
  - Fundo do header fixo
  - Seções alternadas (Metodologia, Planos)
  - Texto principal em fundos claros
  - Footer
  - Elementos de navegação

- **Branco Puro (#ffffff)**: Proporciona clareza e respiração visual:
  - Fundos de seções alternadas
  - Texto sobre fundos escuros
  - Cards e containers
  - Elementos de interface

- **Tons de Cinza**: Utilizados para hierarquia visual e elementos secundários:
  - Cinza médio (#6b6b6b): Textos secundários e descrições
  - Cinza claro (#e5e5e5): Bordas sutis e separadores
  - Cinza escuro (#2a2a2a): Variações de fundo

---

## 🏗️ ESTRUTURA E LAYOUT

### Header (Navegação Superior)
**Características:**
- **Posição**: Fixo no topo da página (position: fixed), permanece visível durante o scroll
- **Fundo**: Preto semi-transparente (#000000 com 95% de opacidade) com efeito backdrop-blur para desfoque do conteúdo abaixo
- **Altura**: Aproximadamente 80px
- **Borda inferior**: Linha sutil amarela com 20% de opacidade (#F4C430 20%)
- **Z-index**: 50 (sempre acima do conteúdo)

**Elementos do Header:**
1. **Logo (lado esquerdo)**:
   - Ícone circular amarelo (40x40px) com símbolo de movimento
   - Logo texto "OÁSIS CENTRO DE TREINAMENTO" em amarelo (altura 32px)
   - Espaçamento entre ícone e texto: 12px

2. **Menu de Navegação (centro)**:
   - Links horizontais: Início, Sobre, Metodologia, Aulas, Planos, Eventos, Contato
   - Fonte: Sans-serif moderna, peso normal
   - Cor padrão: Branco (#ffffff)
   - Hover: Transição suave para amarelo (#F4C430) em 0.3s
   - Espaçamento entre itens: 24px
   - Visível apenas em desktop (hidden em mobile)

3. **Botão WhatsApp (lado direito)**:
   - Fundo amarelo (#F4C430)
   - Texto preto em negrito
   - Ícone MessageCircle à esquerda do texto
   - Padding: 12px 24px
   - Border-radius: 8px
   - Hover: Amarelo mais escuro (#e5b520) com transição suave
   - Sombra sutil em hover

---

## 📱 SEÇÃO HERO (TOPO/PRIMEIRA DOBRA)

### Estrutura Visual
**Dimensões**: Altura total da viewport (100vh)
**Background**: Imagem da fachada da academia em tela cheia

**Camadas de Sobreposição:**
1. **Imagem de fundo**: Foto da fachada da Oásis (fachada cinza com letreiro amarelo)
   - Object-fit: cover (preenche toda a área)
   - Posição: center center

2. **Gradient overlay**: Gradiente escuro sobre a imagem
   - Direção: Da esquerda para direita
   - Início: Preto com 90% opacidade
   - Meio: Preto com 70% opacidade
   - Fim: Transparente
   - Efeito: Cria legibilidade para o texto à esquerda

### Conteúdo do Hero
**Posicionamento**: Lado esquerdo, centralizado verticalmente

1. **Logo Grande**:
   - Logo completa com ícone circular e texto
   - Altura: 128px (8rem)
   - Margem inferior: 32px
   - Animação: Fade-in suave (1 segundo)

2. **Headline Principal**:
   - Texto: "Transforme Seu **Corpo** e **Mente**"
   - Tamanho: 60px (text-6xl)
   - Peso: Bold (700)
   - Cor: Branco, com palavras "Corpo" e "Mente" em amarelo
   - Margem inferior: 24px
   - Animação: Fade-in-up (desliza de baixo para cima em 1 segundo)

3. **Subtítulo**:
   - Texto: "Bem-vindo ao seu refúgio de saúde e bem-estar. No Oásis, cada treino é uma jornada de transformação."
   - Tamanho: 20px (text-xl)
   - Cor: Cinza claro (#d1d5db)
   - Margem inferior: 32px
   - Animação: Fade-in-up com delay de 0.2s

4. **Botões de Ação**:
   - **Botão Primário "Comece Agora"**:
     - Fundo: Amarelo (#F4C430)
     - Texto: Preto, negrito
     - Tamanho: Large (text-lg)
     - Padding: 24px 32px
     - Ícone WhatsApp à esquerda
     - Border-radius: 8px
     - Hover: Amarelo mais escuro com elevação (shadow)
   
   - **Botão Secundário "Saiba Mais"**:
     - Fundo: Transparente
     - Borda: 2px sólida amarela
     - Texto: Amarelo, negrito
     - Tamanho: Large (text-lg)
     - Padding: 24px 32px
     - Hover: Fundo amarelo, texto preto (inversão)
   
   - Espaçamento entre botões: 16px
   - Animação: Fade-in-up com delay de 0.4s

---

## 📄 SEÇÕES DE CONTEÚDO

### Padrão Visual das Seções

**Alternância de Fundos:**
- Seções ímpares: Fundo branco (#ffffff) ou cinza claro (#f9fafb)
- Seções pares: Fundo preto (#1a1a1a) ou gradiente escuro

**Estrutura Padrão de Cada Seção:**

1. **Container Principal**:
   - Max-width: 1280px (container)
   - Padding horizontal: 16px
   - Padding vertical: 80px (py-20)
   - Centralizado (margin: auto)

2. **Cabeçalho da Seção**:
   - **Título**:
     - Tamanho: 48px (text-5xl)
     - Peso: Bold (700)
     - Alinhamento: Centro
     - Palavra-chave destacada em amarelo
     - Margem inferior: 24px
   
   - **Linha Decorativa**:
     - Largura: 96px (w-24)
     - Altura: 4px (h-1)
     - Cor: Amarelo (#F4C430)
     - Centralizada
     - Margem inferior: 32px
   
   - **Descrição**:
     - Tamanho: 20px (text-xl)
     - Cor: Cinza (#6b6b6b) ou cinza claro em fundos escuros
     - Max-width: 896px (max-w-4xl)
     - Centralizado
     - Line-height: Relaxed (1.625)
     - Margem inferior: 64px

---

## 🎯 SEÇÃO SOBRE/PROPÓSITO

**Fundo**: Cinza muito claro (#f9fafb)

### Cards de Benefícios
**Layout**: Grid de 3 colunas em desktop, 1 coluna em mobile

**Características de Cada Card:**
- **Container**:
  - Fundo: Branco (#ffffff)
  - Borda: 2px sólida amarela com 20% opacidade
  - Border-radius: 12px
  - Padding: 32px
  - Hover: Borda muda para amarelo sólido (#F4C430)
  - Hover: Sombra elevada (shadow-xl)
  - Transição: Suave em 0.3s

- **Ícone**:
  - Círculo amarelo (#F4C430)
  - Diâmetro: 64px
  - Ícone centralizado (Target, Users, Dumbbell)
  - Cor do ícone: Preto
  - Tamanho do ícone: 32px
  - Margem inferior: 16px
  - Centralizado horizontalmente

- **Título do Card**:
  - Tamanho: 24px (text-2xl)
  - Peso: Bold
  - Cor: Preto
  - Alinhamento: Centro
  - Margem inferior: 16px

- **Descrição**:
  - Tamanho: 16px (text-base)
  - Cor: Cinza médio (#6b6b6b)
  - Alinhamento: Centro
  - Line-height: Normal

**Espaçamento entre cards**: 32px (gap-8)

---

## 🔬 SEÇÃO METODOLOGIA

**Fundo**: Preto sólido (#1a1a1a)
**Texto**: Branco e cinza claro

### Cards de Metodologia
**Layout**: Grid 2x2 (2 colunas, 2 linhas) em desktop

**Características de Cada Card:**
- **Container**:
  - Fundo: Cinza escuro (#111827)
  - Borda: 1px sólida amarela com 20% opacidade
  - Border-radius: 12px
  - Padding: 32px
  - Hover: Borda amarela sólida
  - Transição suave

- **Título**:
  - Tamanho: 24px (text-2xl)
  - Peso: Bold
  - Cor: Amarelo (#F4C430)
  - Margem inferior: 16px

- **Descrição**:
  - Tamanho: 16px
  - Cor: Cinza claro (#d1d5db)
  - Line-height: Relaxed

**Espaçamento**: 32px entre cards

---

## ⏰ SEÇÃO HORÁRIOS

**Fundo**: Cinza claro (#f9fafb)

### Card de Horários
**Container Principal**:
- Max-width: 768px (max-w-3xl)
- Centralizado
- Fundo: Branco
- Borda: 2px amarela com 20% opacidade
- Border-radius: 12px
- Padding: 32px

**Elementos:**

1. **Ícone de Relógio**:
   - Tamanho: 48px
   - Cor: Amarelo
   - Centralizado
   - Margem inferior: 32px

2. **Linhas de Horário**:
   - **Estrutura**: Flexbox com justify-between
   - **Separador**: Borda inferior cinza clara
   - **Padding vertical**: 16px cada linha
   
   - **Dia da Semana** (lado esquerdo):
     - Tamanho: 18px (text-lg)
     - Peso: Semibold (600)
     - Cor: Preto
   
   - **Horário** (lado direito):
     - Tamanho: 20px (text-xl)
     - Peso: Bold (700)
     - Cor: Amarelo (#F4C430)

3. **Texto Adicional**:
   - "Horários flexíveis para se adaptar à sua rotina"
   - Tamanho: 16px
   - Cor: Cinza médio
   - Centralizado
   - Margem: 16px acima e abaixo

4. **Botão CTA**:
   - "Agende sua Visita"
   - Fundo amarelo
   - Texto preto, negrito
   - Ícone WhatsApp
   - Centralizado

---

## 🏋️ SEÇÃO AULAS EM GRUPO

**Fundo**: Branco (#ffffff)

### Grid de Aulas
**Layout**: Grid responsivo
- Desktop: 3 colunas
- Tablet: 2 colunas
- Mobile: 1 coluna

**Características de Cada Card de Aula:**

- **Container**:
  - Fundo: Branco
  - Borda: 2px amarela com 20% opacidade
  - Border-radius: 12px
  - Padding: 24px
  - Hover: Borda amarela sólida
  - Hover: Sombra elevada (shadow-xl)
  - Transição suave em 0.3s

- **Emoji/Ícone**:
  - Tamanho: 80px (text-5xl)
  - Centralizado
  - Margem inferior: 16px
  - Emojis: 💪 (Musculação), 🚴 (Spinning), 🧘 (Mat Pilates), 🤸 (Jump), 💃 (Step Dance)

- **Nome da Aula**:
  - Tamanho: 24px (text-2xl)
  - Peso: Bold
  - Cor: Preto
  - Alinhamento: Centro
  - Margem inferior: 12px

- **Descrição**:
  - Tamanho: 16px
  - Cor: Cinza médio (#6b6b6b)
  - Alinhamento: Centro
  - Line-height: Normal

**Espaçamento**: 24px entre cards (gap-6)

**Botão Final**:
- "Conheça os Horários das Aulas"
- Tamanho: Large
- Fundo: Amarelo
- Texto: Preto, negrito
- Ícone WhatsApp
- Padding: 24px 32px
- Centralizado
- Margem superior: 48px

---

## 💎 SEÇÃO PLANOS

**Fundo**: Gradiente escuro (from-gray-900 via-black to-gray-900)
**Texto**: Branco e cinza claro

### Grid de Planos
**Layout**: 3 colunas em desktop, 1 coluna em mobile

**Características Gerais dos Cards:**
- **Espaçamento**: 32px entre cards
- **Max-width**: 1536px (max-w-6xl)

### Card de Plano Padrão (Mensal e Anual)

**Container**:
- Fundo: Cinza muito escuro (#111827)
- Borda: 2px amarela com 20% opacidade
- Border-radius: 12px
- Padding: 32px
- Transição suave

**Estrutura:**

1. **Título do Plano**:
   - Tamanho: 36px (text-3xl)
   - Peso: Bold
   - Cor: Amarelo (#F4C430)
   - Alinhamento: Centro
   - Margem inferior: 16px

2. **Descrição do Plano**:
   - Tamanho: 16px
   - Cor: Cinza médio (#9ca3af)
   - Alinhamento: Centro
   - Margem inferior: 24px

3. **Lista de Benefícios**:
   - **Container**: Scroll vertical se necessário (max-height: 384px)
   - **Espaçamento**: 8px entre itens (space-y-2)
   
   - **Cada Item**:
     - Flexbox (ícone + texto)
     - **Checkmark**: "✓" amarelo, tamanho 16px, margem-right 8px
     - **Texto**: Cinza claro (#d1d5db), tamanho 14px (text-sm)
     - Alinhamento: Início (items-start)

4. **Botão de Ação**:
   - "Consultar Valores"
   - Largura: 100% (w-full)
   - Fundo: Cinza escuro (#1f2937)
   - Texto: Branco, negrito
   - Hover: Cinza mais claro (#374151)
   - Ícone WhatsApp à esquerda
   - Padding: 12px 16px
   - Border-radius: 8px
   - Margem superior: 32px

### Card de Plano Destaque (Mensal Recorrente)

**Diferenças do Card Padrão:**

1. **Badge "MAIS POPULAR"**:
   - Fundo: Amarelo (#F4C430)
   - Texto: Preto, negrito, uppercase
   - Tamanho: 12px (text-sm)
   - Padding: 4px 12px
   - Border-radius: 9999px (pill shape)
   - Largura: fit-content
   - Centralizado
   - Margem inferior: 16px

2. **Borda do Card**:
   - Espessura: 4px (border-4)
   - Cor: Amarelo sólido (#F4C430)

3. **Escala**:
   - Transform: scale(1.05)
   - Ligeiramente maior que os outros cards

4. **Sombra**:
   - Shadow-2xl (sombra muito pronunciada)
   - Cria efeito de elevação

5. **Botão**:
   - Fundo: Amarelo (#F4C430)
   - Texto: Preto, negrito
   - Hover: Amarelo mais escuro (#e5b520)

**Texto Adicional (abaixo dos cards)**:
- "Entre em contato para conhecer condições especiais e formas de pagamento"
- Tamanho: 18px (text-lg)
- Cor: Cinza médio (#9ca3af)
- Centralizado
- Margem superior: 48px

---

## 🎉 SEÇÃO EVENTOS

**Fundo**: Cinza claro (#f9fafb)

### Grid de Eventos
**Layout**: Grid 2x2 (2 colunas, 2 linhas) em desktop

**Características de Cada Card:**

- **Container**:
  - Fundo: Branco
  - Borda: 2px amarela com 20% opacidade
  - Border-radius: 12px
  - Padding: 32px
  - Hover: Borda amarela sólida
  - Transição suave

- **Ícone**:
  - Tamanho: 48px (h-12 w-12)
  - Cor: Amarelo (#F4C430)
  - Ícones: Users, Dumbbell, Heart, Calendar
  - Margem inferior: 16px

- **Título**:
  - Tamanho: 24px (text-2xl)
  - Peso: Bold
  - Cor: Preto
  - Margem inferior: 16px

- **Descrição**:
  - Tamanho: 16px
  - Cor: Cinza médio (#6b6b6b)
  - Line-height: Normal

**Espaçamento**: 32px entre cards

---

## ❤️ SEÇÃO CAUSAS QUE APOIAMOS

**Fundo**: Preto (#1a1a1a)
**Texto**: Branco e cinza claro

### Grid de Causas
**Layout**: 3 colunas em desktop, 1 coluna em mobile

**Características de Cada Card:**

- **Container**:
  - Fundo: Cinza escuro (#111827)
  - Borda: 2px amarela com 20% opacidade
  - Border-radius: 12px
  - Padding: 32px
  - Hover: Borda amarela sólida
  - Transição suave

- **Emoji**:
  - Tamanho: 80px (text-5xl)
  - Centralizado
  - Margem inferior: 16px
  - Emojis: ❤️ (Saúde), 🌱 (Sustentabilidade), 🎓 (Educação)

- **Título**:
  - Tamanho: 24px (text-2xl)
  - Peso: Bold
  - Cor: Amarelo (#F4C430)
  - Alinhamento: Centro
  - Margem inferior: 16px

- **Descrição**:
  - Tamanho: 16px
  - Cor: Cinza claro (#d1d5db)
  - Alinhamento: Centro
  - Line-height: Normal

**Texto e Botão Final:**
- Texto: "Quer saber mais sobre nossas iniciativas sociais?"
- Tamanho: 18px
- Cor: Cinza médio
- Centralizado
- Margem: 24px inferior

- Botão "Entre em Contato":
  - Fundo: Amarelo
  - Texto: Preto, negrito
  - Ícone WhatsApp
  - Centralizado

---

## 📞 SEÇÃO CONTATO

**Fundo**: Gradiente amarelo (from-yellow-400 to-yellow-500)

### Cabeçalho
- Título: "Entre em **Contato**" (Contato em branco)
- Linha decorativa: Preta
- Descrição: Texto preto

### Grid de Informações
**Layout**: 2 colunas em desktop

**Card de Telefone/WhatsApp:**

- **Container**:
  - Fundo: Branco
  - Borda: 2px preta com 20% opacidade
  - Border-radius: 12px
  - Padding: 32px

- **Título**:
  - "Telefone e WhatsApp"
  - Tamanho: 24px (text-2xl)
  - Ícone Phone amarelo-escuro à esquerda
  - Margem inferior: 16px

- **Texto**:
  - "Entre em contato direto conosco:"
  - Cor: Cinza escuro
  - Margem inferior: 16px

- **Botão WhatsApp**:
  - "Chamar no WhatsApp"
  - Largura: 100%
  - Tamanho: Large
  - Fundo: Verde (#16a34a)
  - Hover: Verde mais escuro (#15803d)
  - Texto: Branco, negrito
  - Ícone WhatsApp

**Card de Localização:**

- **Container**: Mesmo estilo do card anterior

- **Título**:
  - "Localização"
  - Ícone MapPin amarelo-escuro

- **Texto**:
  - "Venha nos visitar:"
  - Endereço em fonte maior e negrito
  - Quebra de linha entre rua, bairro e cidade

- **Botão Mapa**:
  - "Ver no Mapa"
  - Largura: 100%
  - Variante: Outline
  - Borda: Preta
  - Hover: Fundo preto, texto branco

### Ícones de Redes Sociais
**Posicionamento**: Centralizado abaixo dos cards
**Espaçamento**: 24px entre ícones

**Características:**
- **Formato**: Circular (rounded-full)
- **Tamanho**: 64x64px (w-16 h-16)
- **Variante**: Outline
- **Borda**: Preta
- **Hover**: Fundo preto, ícone branco
- **Ícones**: Instagram, Facebook
- **Tamanho dos ícones**: 24px

---

## 🦶 FOOTER

**Fundo**: Preto (#1a1a1a)
**Texto**: Branco e cinza

### Layout
**Estrutura**: Flexbox horizontal (desktop) / Vertical (mobile)
**Padding**: 48px vertical, 16px horizontal

**Lado Esquerdo:**

1. **Logo e Branding**:
   - Ícone circular (48x48px)
   - Logo texto abaixo (altura 32px)
   - Espaçamento: 12px entre elementos

2. **Tagline**:
   - "Transformando vidas desde 2020"
   - Tamanho: 14px (text-sm)
   - Cor: Cinza médio (#9ca3af)

**Lado Direito:**

1. **Copyright**:
   - "© 2025 Oásis Centro de Treinamento"
   - Tamanho: 14px
   - Cor: Cinza médio
   - Alinhamento: Direita (desktop) / Centro (mobile)

2. **Direitos**:
   - "Todos os direitos reservados"
   - Mesmo estilo do copyright

---

## 🔘 BOTÃO FLUTUANTE WHATSAPP

**Características:**

- **Posição**: Fixed
- **Localização**: Canto inferior direito
- **Bottom**: 32px (8)
- **Right**: 32px (8)
- **Z-index**: 50 (sempre visível)

**Estilo:**
- **Formato**: Circular (rounded-full)
- **Tamanho**: 64x64px
- **Fundo**: Verde WhatsApp (#22c55e)
- **Hover**: Verde mais escuro (#16a34a)
- **Ícone**: MessageCircle branco, 32px
- **Sombra**: Shadow-2xl (sombra muito pronunciada)

**Animação:**
- **Padrão**: Bounce (pulando)
- **Hover**: Animação para
- **Transição**: Suave em todas as propriedades

---

## ✨ ANIMAÇÕES E TRANSIÇÕES

### Animações de Entrada (Hero Section)

1. **Fade-in** (Logo):
   - Duração: 1 segundo
   - Easing: ease-out
   - De: opacity 0
   - Para: opacity 1

2. **Fade-in-up** (Textos e botões):
   - Duração: 1 segundo
   - Easing: ease-out
   - De: opacity 0, translateY(30px)
   - Para: opacity 1, translateY(0)
   - Delays progressivos: 0s, 0.2s, 0.4s

### Transições de Hover

**Botões:**
- Propriedade: background-color, transform, box-shadow
- Duração: 0.3s
- Easing: ease-in-out
- Hover: Ligeira elevação (translateY(-2px)) e sombra

**Cards:**
- Propriedade: border-color, box-shadow
- Duração: 0.3s
- Easing: ease-in-out
- Hover: Borda de 20% opacidade para 100% opacidade

**Links de Navegação:**
- Propriedade: color
- Duração: 0.3s
- Easing: ease-in-out
- Hover: Branco para amarelo

### Scroll Suave
- **Comportamento**: smooth
- **Aplicado**: Em toda a página (html)
- **Ativado**: Ao clicar em links de navegação

---

## 📱 RESPONSIVIDADE

### Breakpoints

**Mobile (< 768px):**
- Menu de navegação: Oculto (apenas logo e botão WhatsApp visíveis)
- Hero: Texto menor (text-4xl ao invés de text-6xl)
- Grids: 1 coluna
- Padding reduzido: 16px ao invés de 32px
- Botões: Largura total (w-full)

**Tablet (768px - 1024px):**
- Grids: 2 colunas
- Menu: Ainda oculto ou hamburger menu
- Tamanhos de fonte: Intermediários

**Desktop (> 1024px):**
- Menu completo visível
- Grids: 3 colunas (ou conforme design)
- Tamanhos de fonte: Completos
- Espaçamentos: Máximos

### Ajustes Específicos

**Hero Section (Mobile):**
- Altura: min-height 100vh (ao invés de height 100vh)
- Logo: Altura reduzida para 96px
- Título: 36px (text-4xl)
- Subtítulo: 16px (text-base)
- Botões: Empilhados verticalmente

**Cards (Mobile):**
- Padding: 16px ao invés de 32px
- Ícones: Tamanho reduzido (32px ao invés de 48px)
- Fontes: Reduzidas em 1-2 níveis

**Planos (Mobile):**
- Cards empilhados
- Plano destaque: Sem scale(1.05)
- Lista de benefícios: Sem scroll, altura automática

---

## 🎨 ELEMENTOS VISUAIS ESPECIAIS

### Scrollbar Personalizada

**Largura**: 10px

**Track (trilha)**:
- Fundo: Preto (#1a1a1a)

**Thumb (indicador)**:
- Fundo: Amarelo (#F4C430)
- Border-radius: 5px
- Hover: Amarelo mais escuro (#e5b520)

### Efeitos de Blur

**Header:**
- Backdrop-filter: blur(8px)
- Cria efeito de vidro fosco

### Gradientes

**Hero Overlay:**
- Linear-gradient(to right, rgba(0,0,0,0.9), rgba(0,0,0,0.7), transparent)

**Seção Planos:**
- Linear-gradient(to bottom right, #111827, #000000, #111827)

**Seção Contato:**
- Linear-gradient(to bottom right, #F4C430, #e5b520)

### Sombras

**Níveis de Elevação:**
- **shadow**: Sombra sutil para cards padrão
- **shadow-lg**: Sombra média para hover em botões
- **shadow-xl**: Sombra grande para hover em cards
- **shadow-2xl**: Sombra muito grande para botão flutuante e plano destaque

---

## 🔤 TIPOGRAFIA

### Família de Fontes
**Principal**: System UI / Sans-serif
- Fallbacks: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial

### Hierarquia de Tamanhos

**Títulos de Seção:**
- H2: 48px (text-5xl), Bold (700)

**Títulos de Cards:**
- H3: 24px (text-2xl), Bold (700)

**Títulos de Planos:**
- 36px (text-3xl), Bold (700)

**Hero Headline:**
- 60px (text-6xl), Bold (700)

**Subtítulos:**
- 20px (text-xl), Normal (400)

**Corpo de Texto:**
- 16px (text-base), Normal (400)

**Texto Pequeno:**
- 14px (text-sm), Normal (400)

**Botões:**
- 16px (text-base) ou 18px (text-lg), Bold (700)

### Pesos de Fonte
- **Normal**: 400
- **Semibold**: 600
- **Bold**: 700

### Line-height
- **Tight**: 1.25 (títulos)
- **Normal**: 1.5 (padrão)
- **Relaxed**: 1.625 (parágrafos longos)

---

## 🎯 ELEMENTOS INTERATIVOS

### Botões

**Tipos:**

1. **Primário (Amarelo)**:
   - Fundo: #F4C430
   - Texto: Preto, negrito
   - Hover: #e5b520 + elevação
   - Usado para: CTAs principais

2. **Secundário (Outline Amarelo)**:
   - Fundo: Transparente
   - Borda: 2px #F4C430
   - Texto: Amarelo, negrito
   - Hover: Fundo amarelo, texto preto

3. **Terciário (Cinza Escuro)**:
   - Fundo: #1f2937
   - Texto: Branco, negrito
   - Hover: #374151
   - Usado em: Planos não-destaque

4. **WhatsApp (Verde)**:
   - Fundo: #22c55e
   - Texto: Branco, negrito
   - Hover: #16a34a
   - Usado em: Seção contato

5. **Outline Preto**:
   - Fundo: Transparente
   - Borda: 2px preta
   - Texto: Preto
   - Hover: Fundo preto, texto branco
   - Usado em: Botão mapa

**Tamanhos:**
- **Default**: Padding 12px 24px
- **Large**: Padding 24px 32px

**Ícones em Botões:**
- Posição: Esquerda do texto
- Margem-right: 8px
- Tamanho: 16px (default) ou 20px (large)

### Links de Navegação

**Estado Padrão:**
- Cor: Branco
- Decoração: None
- Cursor: Pointer

**Hover:**
- Cor: Amarelo (#F4C430)
- Transição: 0.3s

**Active/Current:**
- Possível indicador visual (underline ou cor diferente)

### Cards Interativos

**Estado Padrão:**
- Borda: 2px amarela 20% opacidade
- Sombra: Nenhuma ou sutil

**Hover:**
- Borda: 2px amarela 100% opacidade
- Sombra: shadow-xl
- Transição: 0.3s ease-in-out

---

## 🌐 ACESSIBILIDADE

### Contraste de Cores
- Texto preto sobre branco: Ratio 21:1 (AAA)
- Texto branco sobre preto: Ratio 21:1 (AAA)
- Texto cinza sobre branco: Ratio mínimo 4.5:1 (AA)
- Amarelo sobre preto: Ratio adequado para elementos visuais

### Elementos Focáveis
- **Outline**: Anel amarelo com 50% opacidade
- **Offset**: 2px
- **Visível**: Em navegação por teclado

### Aria Labels
- Botão flutuante: aria-label="WhatsApp"
- Ícones sem texto: Descrições apropriadas

### Semântica HTML
- Headers: <header>
- Navegação: <nav>
- Seções: <section> com IDs
- Footer: <footer>
- Botões: <button> (não <div>)
- Links: <a> com href

---

## 📐 ESPAÇAMENTOS E GRID SYSTEM

### Sistema de Espaçamento (baseado em Tailwind)
- **Base**: 4px (0.25rem)
- **Pequeno**: 8px (0.5rem) - gap-2
- **Médio**: 16px (1rem) - gap-4
- **Grande**: 24px (1.5rem) - gap-6
- **Extra Grande**: 32px (2rem) - gap-8
- **Seções**: 80px (5rem) - py-20

### Container
- **Max-width**: 1280px (container)
- **Padding horizontal**: 16px (px-4)
- **Centralizado**: margin auto

### Grid Layouts
**Padrão**:
- Gap: 32px (gap-8) ou 24px (gap-6)
- Colunas: Auto-fit ou definidas
- Min-width: 280px (cards)

---

## 🎬 MICROINTERAÇÕES

### Botão WhatsApp Flutuante
- **Idle**: Animação bounce contínua
- **Hover**: Bounce para, escala ligeiramente maior
- **Click**: Ripple effect (opcional)

### Cards
- **Hover**: Borda acende, sombra cresce
- **Transição**: Suave, 300ms

### Navegação
- **Scroll**: Header permanece fixo
- **Smooth scroll**: Ao clicar em links internos

### Imagens
- **Loading**: Fade-in suave
- **Hover**: Possível zoom sutil (opcional)

---

## 🎨 CONSISTÊNCIA VISUAL

### Bordas
- **Radius padrão**: 8px (rounded-lg)
- **Radius grande**: 12px (rounded-xl)
- **Circular**: 9999px (rounded-full)

### Espaçamento Interno (Padding)
- **Cards pequenos**: 24px
- **Cards médios**: 32px
- **Seções**: 80px vertical, 16px horizontal

### Espaçamento Externo (Margin)
- **Entre elementos**: 16px-32px
- **Entre seções**: 0 (padding das seções cria espaço)
- **Títulos**: 24px inferior

### Ícones
- **Pequenos**: 16px-20px
- **Médios**: 32px-48px
- **Grandes**: 64px-80px
- **Cor padrão**: Amarelo (#F4C430)

---

## 💡 PRINCÍPIOS DE DESIGN APLICADOS

### Hierarquia Visual
1. Hero (maior impacto visual)
2. Títulos de seção (grandes, amarelo destacado)
3. Subtítulos e descrições
4. Conteúdo de cards
5. Texto secundário

### Contraste
- Alternância preto/branco entre seções
- Amarelo como cor de destaque em todos os contextos
- Texto sempre legível sobre fundo

### Alinhamento
- Títulos e descrições: Centralizados
- Conteúdo de cards: Geralmente centralizado
- Listas de benefícios: Alinhadas à esquerda
- Grid: Alinhamento consistente

### Repetição
- Padrão de cabeçalho de seção repetido
- Estilo de card consistente
- Botões com estilo uniforme
- Ícones sempre amarelos

### Proximidade
- Elementos relacionados agrupados
- Espaçamento generoso entre grupos
- Cards com padding interno consistente

### Equilíbrio
- Layout simétrico em desktop
- Peso visual distribuído
- Plano destaque centralizado e elevado

---

## 🔍 DETALHES FINAIS

### Performance Visual
- Imagens otimizadas
- Lazy loading (opcional)
- Transições com GPU (transform, opacity)
- Animações suaves (60fps)

### Consistência de Marca
- Amarelo sempre #F4C430
- Logo sempre visível
- Identidade visual coesa
- Tom de voz: Motivacional, acolhedor, profissional

### Call-to-Actions
- Múltiplos pontos de contato
- Sempre visíveis e acessíveis
- Cor consistente (amarelo)
- Mensagem clara: "Consultar", "Agendar", "Chamar"

---

## 📊 RESUMO DA PALETA COMPLETA

```
Amarelo Primário: #F4C430
Amarelo Hover: #e5b520
Preto Principal: #1a1a1a
Preto Escuro: #000000
Cinza Muito Escuro: #111827
Cinza Escuro: #1f2937
Cinza Médio Escuro: #374151
Cinza Médio: #6b6b6b
Cinza Médio Claro: #9ca3af
Cinza Claro: #d1d5db
Cinza Muito Claro: #e5e5e5
Cinza Background: #f9fafb
Branco: #ffffff
Verde WhatsApp: #22c55e
Verde WhatsApp Hover: #16a34a
```

---

**Este prompt descreve em detalhes minuciosos todos os aspectos visuais, estruturais e interativos do site Oásis Centro de Treinamento, permitindo a recriação fiel do design ou servindo como documentação completa do projeto.**

