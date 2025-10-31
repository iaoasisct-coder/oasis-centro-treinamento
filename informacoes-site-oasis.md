# Site Oásis Centro de Treinamento

## 📋 Informações do Projeto

**Nome:** Oásis Centro de Treinamento  
**Tipo:** Site institucional para academia  
**Tecnologia:** React + Vite + Tailwind CSS  
**Status:** ✅ Implantado e pronto para publicação

---

## 🎨 Design e Identidade Visual

### Paleta de Cores
- **Amarelo:** #F4C430 (cor primária - destaque)
- **Preto:** #1a1a1a (fundo e texto)
- **Branco:** #ffffff (texto e fundos claros)
- **Cinza:** #6b6b6b, #e5e5e5 (elementos secundários)

### Logos Utilizadas
- Logo completa com ícone e texto
- Logo apenas texto
- Ícone isolado (usado no header e footer)
- Ícone circular (versão alternativa)

---

## 📱 Estrutura do Site

### 1. **Hero Section (Topo)**
- Imagem de fundo: Fachada da academia
- Logo e nome da academia
- Headline: "Transforme Seu Corpo e Mente"
- Descrição: "Bem-vindo ao seu refúgio de saúde e bem-estar"
- CTAs: "Comece Agora" e "Saiba Mais"

### 2. **Navegação**
Menu fixo no topo com links para:
- Início
- Sobre
- Metodologia
- Aulas
- Planos
- Eventos
- Contato
- Botão WhatsApp (destaque)

### 3. **Seção Sobre/Propósito**
Apresenta a missão e valores da academia com três pilares:
- **Resultados Reais:** Metodologia comprovada
- **Comunidade:** Apoio mútuo e celebração de conquistas
- **Excelência:** Equipamentos modernos e profissionais qualificados

### 4. **Metodologia**
Explica a abordagem única da academia em quatro etapas:
- Avaliação Completa
- Treino Personalizado
- Acompanhamento Contínuo
- Resultados Sustentáveis

### 5. **Horários de Funcionamento**
- Segunda a Sexta: 06:00 - 22:00
- Sábado: 08:00 - 18:00
- Domingo: 09:00 - 14:00
- CTA: "Agende sua Visita"

### 6. **Aulas em Grupo**
Apresenta 6 modalidades:
- 💪 Funcional
- 🔥 HIIT
- 🧘 Yoga
- 🚴 Spinning
- 🤸 Pilates
- 🥊 Boxe

CTA: "Conheça os Horários das Aulas"

### 7. **Planos**
Três opções de planos (SEM valores mostrados):
- **Básico:** Acesso à musculação, treino personalizado, avaliação inicial
- **Premium:** (Destaque) Tudo do Básico + aulas em grupo ilimitadas, avaliação mensal, suporte nutricional
- **VIP:** Tudo do Premium + personal trainer dedicado, plano nutricional completo, acesso 24/7

Todos com CTA: "Consultar Valores" (abre WhatsApp)

### 8. **Eventos**
Quatro tipos de eventos:
- Desafios Mensais
- Treinos ao Ar Livre
- Workshops e Palestras
- Confraternizações

### 9. **Causas que Apoiamos**
Três iniciativas sociais:
- ❤️ Saúde para Todos
- 🌱 Sustentabilidade
- 🎓 Educação Física

### 10. **Contato**
- Botão para WhatsApp
- Endereço: Rua Exemplo, 123 - Bairro Centro - São Paulo/SP
- Botão "Ver no Mapa"
- Ícones de redes sociais (Instagram e Facebook)

### 11. **Footer**
- Logo e informações da academia
- "Transformando vidas desde 2020"
- Copyright © 2025

### 12. **Botão Flutuante WhatsApp**
- Fixo no canto inferior direito
- Animação bounce
- Sempre visível para facilitar contato

---

## 🎯 CTAs (Call-to-Action) para WhatsApp

O site possui múltiplos pontos de contato via WhatsApp:
1. Botão no header (sempre visível)
2. Hero section - "Comece Agora"
3. Horários - "Agende sua Visita"
4. Aulas - "Conheça os Horários das Aulas"
5. Planos - "Consultar Valores" (3 botões)
6. Causas - "Entre em Contato"
7. Contato - "Chamar no WhatsApp"
8. Botão flutuante (sempre visível)

**Número do WhatsApp configurado:** 5511999999999  
⚠️ **IMPORTANTE:** Substituir pelo número real da academia no arquivo `src/App.jsx` (linha 13)

---

## 🚀 Recursos e Funcionalidades

### Design Responsivo
- Adaptado para desktop, tablet e mobile
- Layout fluido e moderno
- Imagens otimizadas

### Animações e Interações
- Fade-in e fade-in-up no hero
- Hover states em botões e cards
- Smooth scroll entre seções
- Transições suaves
- Scrollbar personalizada (amarela)

### Performance
- Build otimizado com Vite
- Imagens comprimidas
- CSS minificado
- JavaScript otimizado

### Acessibilidade
- Navegação por teclado
- Labels descritivos
- Contraste adequado de cores
- Estrutura semântica HTML5

---

## 🔧 Personalizações Necessárias

### 1. Número do WhatsApp
**Arquivo:** `/home/ubuntu/oasis-gym/src/App.jsx`  
**Linha:** 13  
**Alterar de:** `const whatsappNumber = '5511999999999'`  
**Para:** Número real da academia (formato: 55 + DDD + número)

### 2. Endereço
**Arquivo:** `/home/ubuntu/oasis-gym/src/App.jsx`  
**Seção:** Contato (procurar por "Rua Exemplo, 123")  
**Alterar para:** Endereço real da academia

### 3. Links de Redes Sociais
**Arquivo:** `/home/ubuntu/oasis-gym/src/App.jsx`  
**Seção:** Contato e Footer  
**Adicionar:** Links reais do Instagram e Facebook

### 4. Horários (se necessário)
**Arquivo:** `/home/ubuntu/oasis-gym/src/App.jsx`  
**Seção:** Schedule  
**Ajustar:** Horários de funcionamento conforme necessário

### 5. Conteúdos Textuais
Todos os textos podem ser editados no arquivo `src/App.jsx` conforme necessário para refletir melhor a realidade da academia.

---

## 📂 Estrutura de Arquivos

```
/home/ubuntu/oasis-gym/
├── dist/                          # Build de produção (gerado)
├── src/
│   ├── assets/                    # Imagens e recursos
│   │   ├── 1.png                  # Ícone isolado
│   │   ├── 2.png                  # Ícone circular
│   │   ├── 3.png                  # Logo texto
│   │   ├── Group86.pdf.png        # Logo completa
│   │   └── WhatsAppImage...jpeg   # Foto da fachada
│   ├── components/ui/             # Componentes shadcn/ui
│   ├── App.jsx                    # Componente principal
│   ├── App.css                    # Estilos personalizados
│   └── main.jsx                   # Entry point
├── index.html                     # HTML base
└── package.json                   # Dependências
```

---

## 🌐 Implantação

O site foi construído e está pronto para ser publicado. Após clicar no botão de publicação na interface, você receberá uma URL pública permanente.

### Como Atualizar o Site no Futuro

1. Editar os arquivos necessários em `/home/ubuntu/oasis-gym/src/`
2. Executar: `cd /home/ubuntu/oasis-gym && pnpm run build`
3. Usar a ferramenta de deploy novamente

---

## 📞 Próximos Passos Recomendados

1. ✅ Publicar o site clicando no botão de publicação
2. ⚠️ Atualizar o número do WhatsApp no código
3. ⚠️ Atualizar o endereço real da academia
4. ⚠️ Adicionar links das redes sociais
5. 📸 Adicionar mais fotos da academia (opcional)
6. 🗺️ Integrar mapa do Google Maps (opcional)
7. 📊 Adicionar Google Analytics (opcional)
8. 🔍 Configurar SEO e meta tags (opcional)

---

## 💡 Dicas de Uso

- **Atualize regularmente:** Mantenha informações de eventos e horários sempre atualizadas
- **Monitore o WhatsApp:** Com tantos CTAs, espere receber muitas mensagens!
- **Fotos de qualidade:** Considere adicionar uma galeria com mais fotos da academia
- **Depoimentos:** Adicionar seção de depoimentos de alunos pode aumentar conversões
- **Blog:** Considere adicionar um blog com dicas de treino e nutrição

---

## 🎉 Conclusão

O site está completo, moderno, responsivo e otimizado para conversão. Todos os elementos solicitados foram implementados com design profissional e foco na experiência do usuário. O site está pronto para atrair novos alunos e fortalecer a presença online da Oásis Centro de Treinamento!

