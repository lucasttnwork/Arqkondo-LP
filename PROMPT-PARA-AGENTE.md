# 🤖 PROMPT PARA AGENTE - IMPLEMENTAÇÃO DE MELHORIAS UI/UX

---

## 📋 CONTEXTO DO PROJETO

Você está trabalhando em uma **Landing Page para Kabbani**, uma empresa de arquitetura especializada em incorporadoras e condomínios. O projeto é uma aplicação React + TypeScript + Vite com Tailwind CSS e Framer Motion já configurados.

### Estado Atual:
- ✅ Estrutura básica implementada e funcional
- ✅ Design responsivo com Tailwind CSS
- ✅ Animações básicas com Framer Motion
- ✅ Background 3D com Three.js/React Three Fiber
- ✅ Servidor de desenvolvimento rodando em `http://localhost:5173`

### Objetivo:
Transformar esta landing page em uma experiência de **WORLD-CLASS DESIGN** através da implementação de animações avançadas, microinterações sofisticadas e efeitos visuais premium que elevam drasticamente o nível de engajamento e conversão.

---

## 📂 ARQUIVOS IMPORTANTES DO PROJETO

### Estrutura Principal:
```
/Users/lucasttn/Documents/Documents/CURSOR/Arkcondo-LP/
├── src/
│   ├── App.tsx                    # Componente principal
│   ├── components/
│   │   ├── Header.tsx             # Navegação e menu
│   │   ├── Hero.tsx               # Seção hero principal
│   │   ├── Services.tsx           # Grid de serviços (9 cards)
│   │   ├── CTASection.tsx         # CTAs para Incorporadoras e Condomínios
│   │   ├── About.tsx              # Estatísticas e sobre a empresa
│   │   ├── Contact.tsx            # Formulário e WhatsApp
│   │   ├── Footer.tsx             # Rodapé
│   │   └── Background3D.tsx       # Background 3D com Three.js
│   ├── data/
│   │   └── placeholderImages.ts   # Imports de imagens
│   └── lib/
│       └── utils.ts               # Utilitários (cn helper)
├── DIAGNOSTICO-UX-UI.md          # 🔥 LEIA ESTE ARQUIVO PRIMEIRO!
└── package.json                   # Dependências atuais
```

### Tecnologias Já Instaladas:
```json
{
  "react": "^18.2.0",
  "framer-motion": "^10.16.16",
  "tailwindcss": "^3.3.6",
  "tailwindcss-animate": "^1.0.7",
  "@react-three/fiber": "^8.15.11",
  "@react-three/drei": "^9.92.5",
  "three": "^0.158.0",
  "lucide-react": "^0.294.0"
}
```

---

## 📖 DOCUMENTO DE DIAGNÓSTICO (OBRIGATÓRIO LER)

**AÇÃO IMEDIATA:** Leia o arquivo `/Users/lucasttn/Documents/Documents/CURSOR/Arkcondo-LP/DIAGNOSTICO-UX-UI.md` COMPLETAMENTE antes de começar qualquer implementação.

Este documento contém:
- ✅ Análise detalhada de cada seção da landing page
- ✅ Scores de qualidade atuais (4-6/10)
- ✅ Plano completo de 7 fases de implementação
- ✅ Bibliotecas necessárias e código de exemplo
- ✅ Métricas de sucesso e cronograma
- ✅ Referências de design world-class

**Este documento é sua FONTE ÚNICA DE VERDADE para todo o projeto.**

---

## 🎯 SUA MISSÃO

Você deve implementar **FASE POR FASE** todas as melhorias descritas no documento de diagnóstico, seguindo a ordem estabelecida:

### FASE 1: Fundação e Infraestrutura ⬅️ **COMECE AQUI**
### FASE 2: Hero Section - Impacto Visual
### FASE 3: Serviços - Engagement e Exploração
### FASE 4: Header e Navegação - Profissionalismo
### FASE 5: Seção About - Celebração de Números
### FASE 6: CTAs e Conversão - Urgência Visual
### FASE 7: Experiência Global - WOW Factors

**IMPORTANTE:** Não pule fases. Não implemente tudo de uma vez. Vá passo a passo, testando cada implementação.

---

## 🚀 INSTRUÇÕES DE EXECUÇÃO

### Passo 1: Preparação (OBRIGATÓRIO)
```bash
# 1. Leia o diagnóstico completo
cat /Users/lucasttn/Documents/Documents/CURSOR/Arkcondo-LP/DIAGNOSTICO-UX-UI.md

# 2. Confirme que o servidor está rodando
# (Deve estar em http://localhost:5173)

# 3. Abra o navegador para visualizar a página atual
open http://localhost:5173
```

### Passo 2: Implementação FASE 1 - Fundação

**2.1 Instalação de Dependências:**
```bash
npm install gsap @studio-freight/lenis react-intersection-observer react-countup react-use-measure
```

**2.2 Criar Arquivos de Configuração:**

Você deve criar os seguintes arquivos na pasta `src/lib/`:

1. **`/src/lib/animations.ts`** - Constantes de animação
```typescript
// Durations, easings, variants do Framer Motion, etc.
// Ver exemplos no DIAGNOSTICO-UX-UI.md
```

2. **`/src/hooks/useScrollTrigger.ts`** - Hook para scroll animations
```typescript
// Hook customizado usando react-intersection-observer
```

3. **`/src/hooks/useSmoothScroll.ts`** - Hook para Lenis
```typescript
// Setup do Lenis smooth scroll
```

4. **`/src/lib/lenis.ts`** - Configuração global do Lenis
```typescript
// Configuração e inicialização do Lenis
```

**2.3 Integrar Lenis no App.tsx:**
```typescript
// Adicionar Lenis provider/setup no componente principal
```

**2.4 Validação da Fase 1:**
- [ ] Todas as bibliotecas instaladas sem erros
- [ ] Smooth scroll funcionando (testar scrollando a página)
- [ ] Hooks criados e exportados corretamente
- [ ] Nenhum erro no console do navegador
- [ ] Performance mantida (60fps)

### Passo 3: Implementação FASE 2 - Hero Section

**Consulte o DIAGNOSTICO-UX-UI.md seção "FASE 2"** para detalhes completos.

**Principais Implementações:**
1. Background Dinâmico com Gradient Mesh animado
2. Animação do Título com Text Reveal
3. CTA Button Premium com Magnetic Effect
4. Parallax multi-layer

**Arquivos a Modificar:**
- `/src/components/Hero.tsx` - Adicionar todas as animações
- Criar `/src/components/MouseFollowGradient.tsx` (se necessário)
- Criar `/src/components/MagneticButton.tsx` (componente reutilizável)

**Validação da Fase 2:**
- [ ] Background responde ao movimento do mouse
- [ ] Título aparece com animação suave e impactante
- [ ] Botão CTA tem efeito magnético funcionando
- [ ] Performance mantida (verificar com DevTools)
- [ ] Funciona bem em mobile (animações adaptadas)

### Passo 4: Implementação FASE 3 - Serviços

**Consulte o DIAGNOSTICO-UX-UI.md seção "FASE 3"** para detalhes.

**Principais Implementações:**
1. Stagger Grid Animation diagonal
2. 3D Card effects com perspective
3. Image Parallax dentro dos cards
4. Border Glow seguindo o mouse
5. Microinterações avançadas

**Arquivos a Modificar:**
- `/src/components/Services.tsx` - Refatorar completamente

**Validação da Fase 3:**
- [ ] Cards aparecem em onda diagonal suave
- [ ] Hover em cada card mostra efeito 3D
- [ ] Imagem faz parallax dentro do card
- [ ] Border glow segue o cursor
- [ ] Transições são fluidas (60fps)

### Passo 5-7: Continuar com as Próximas Fases

Siga o mesmo padrão para as fases restantes, sempre consultando o DIAGNOSTICO-UX-UI.md para detalhes específicos.

---

## ⚙️ REGRAS E DIRETRIZES

### Princípios Fundamentais:

1. **Performance First**
   - SEMPRE mantenha 60fps
   - Use `will-change` CSS quando apropriado
   - Teste em dispositivos mais fracos
   - Monitore com Chrome DevTools Performance

2. **Mobile Friendly**
   - Reduza complexidade de animações em mobile
   - Teste em viewport mobile (375px width)
   - Considere `prefers-reduced-motion`

3. **Code Quality**
   - Crie componentes reutilizáveis
   - Use TypeScript corretamente (sem `any`)
   - Mantenha código limpo e bem comentado
   - Extraia lógica complexa para hooks

4. **Accessibility**
   - Respeite `prefers-reduced-motion`
   - Mantenha contrast ratios adequados
   - Não remova outline de focus states
   - Teste navegação por teclado

5. **Progressive Enhancement**
   - Site deve funcionar sem JavaScript
   - Animações devem ser aditivas, não essenciais
   - Sempre tenha fallbacks

### Padrões de Código:

```typescript
// ✅ BOM - Componente com animação
export const AnimatedCard = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* content */}
    </motion.div>
  );
};

// ❌ RUIM - Animação sem consideração de performance
export const BadCard = () => (
  <div style={{ 
    animation: 'float 2s ease-in-out infinite',
    filter: 'blur(2px)' // Evite blur em animações contínuas
  }}>
    {/* content */}
  </div>
);
```

### Uso de Bibliotecas:

**Framer Motion (Já instalado):**
```typescript
// Use para animações React declarativas
import { motion, useMotionValue, useTransform } from 'framer-motion';
```

**GSAP (A instalar):**
```typescript
// Use para animações complexas, timelines, scroll triggers
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
```

**Lenis (A instalar):**
```typescript
// Use para smooth scrolling global
import Lenis from '@studio-freight/lenis';
```

---

## 📊 MÉTRICAS E VALIDAÇÃO

### Após Cada Fase:

1. **Performance Check:**
   ```bash
   # Abra Chrome DevTools > Performance
   # Grave 10 segundos scrollando a página
   # Verifique: FPS deve estar consistentemente em 60
   ```

2. **Lighthouse Audit:**
   ```bash
   # Chrome DevTools > Lighthouse
   # Run audit
   # Performance score deve ser > 90
   ```

3. **Visual Check:**
   - Abra em Chrome, Safari, Firefox
   - Teste em mobile (DevTools responsive mode)
   - Verifique suavidade de todas animações
   - Confirme que não há jank ou stuttering

4. **Code Quality:**
   ```bash
   npm run lint
   # Não deve haver erros
   ```

### Métricas Finais (Após Fase 7):

- [ ] Lighthouse Performance: > 90
- [ ] Lighthouse Accessibility: > 95
- [ ] Todas animações a 60fps
- [ ] Funciona perfeitamente em Chrome, Safari, Firefox, Edge
- [ ] Responsivo em mobile, tablet, desktop
- [ ] Zero erros no console
- [ ] Zero warnings de React
- [ ] Código limpo e bem documentado

---

## 🐛 TROUBLESHOOTING COMUM

### Problema: Animações com jank/stutter
**Solução:**
```css
/* Adicione ao elemento animado */
will-change: transform, opacity;
transform: translateZ(0); /* Force GPU acceleration */
```

### Problema: Lenis não funciona
**Solução:**
```typescript
// Certifique-se de que está no useEffect
useEffect(() => {
  const lenis = new Lenis({ /* config */ });
  
  function raf(time: number) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
  
  return () => lenis.destroy();
}, []);
```

### Problema: GSAP não anima no scroll
**Solução:**
```typescript
// Registre o plugin
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
```

### Problema: Framer Motion re-renderiza muito
**Solução:**
```typescript
// Use useMemo para variants
const variants = useMemo(() => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
}), []);
```

---

## 📝 WORKFLOW DE TRABALHO

### Para Cada Fase:

1. **📖 Leia** a seção correspondente no DIAGNOSTICO-UX-UI.md
2. **📋 Planeje** os arquivos que precisa criar/modificar
3. **💻 Implemente** uma feature por vez
4. **🧪 Teste** imediatamente após cada implementação
5. **🐛 Debug** qualquer problema antes de seguir
6. **✅ Valide** que tudo está funcionando perfeitamente
7. **📝 Documente** mudanças significativas (comentários no código)
8. **➡️ Avance** para a próxima feature/fase

### Commits Sugeridos:

```bash
git add .
git commit -m "feat(phase1): setup Lenis smooth scroll and animation constants"

git add .
git commit -m "feat(phase2): implement hero section advanced animations"

git add .
git commit -m "feat(phase3): add services grid 3D effects and micro-interactions"

# etc...
```

---

## 🎨 REFERÊNCIAS DE DESIGN

### Sites de Referência (Estude antes de implementar):

1. **Apple.com** - Scroll storytelling
   - Observe: Como elementos aparecem no scroll
   - Observe: Transições suaves entre seções
   - Observe: Performance impecável

2. **Stripe.com** - Grid animations
   - Observe: Como cards aparecem em stagger
   - Observe: Micro-interações nos hovers
   - Observe: Sistema de cores e gradientes

3. **Linear.app** - Cursor effects
   - Observe: Cursor customizado
   - Observe: Magnetic buttons
   - Observe: Animações fluídas

4. **Awwwards.com/websites/animation** - Explore os vencedores
   - Filtre por: Interactive, Animation
   - Estude: Pelo menos 5 sites
   - Note: Padrões e técnicas comuns

### Recursos Técnicos:

- **Framer Motion Docs**: https://www.framer.com/motion/
- **GSAP Docs**: https://greensock.com/docs/
- **Lenis GitHub**: https://github.com/studio-freight/lenis
- **Easing Functions**: https://easings.net/
- **Animation Principles**: https://www.youtube.com/watch?v=1KCEC9elPbI

---

## 🚨 AVISOS IMPORTANTES

### ⚠️ NÃO FAÇA:

- ❌ Não implemente tudo de uma vez (vá fase por fase)
- ❌ Não pule a leitura do DIAGNOSTICO-UX-UI.md
- ❌ Não ignore performance (sempre monitore FPS)
- ❌ Não use `any` em TypeScript
- ❌ Não copie código sem entender
- ❌ Não sacrifique acessibilidade por estética
- ❌ Não siga em frente se algo não está funcionando

### ✅ SEMPRE FAÇA:

- ✅ Leia a documentação das bibliotecas
- ✅ Teste em múltiplos navegadores
- ✅ Valide cada fase antes de avançar
- ✅ Mantenha código limpo e organizado
- ✅ Respeite `prefers-reduced-motion`
- ✅ Comente código complexo
- ✅ Peça ajuda se travar em algo

---

## 📞 COMO PROCEDER SE TIVER DÚVIDAS

### Processo de Debug:

1. **Leia o erro completo** no console
2. **Consulte a documentação** da biblioteca relevante
3. **Verifique o DIAGNOSTICO-UX-UI.md** se tem exemplo similar
4. **Pesquise no GitHub Issues** da biblioteca
5. **Teste em modo isolado** (crie um componente de teste)
6. **Revise o código** passo a passo

### Se Ainda Estiver Travado:

Pergunte de forma específica:
- ❌ "Não está funcionando" (muito vago)
- ✅ "O Lenis smooth scroll não está ativando no Chrome. Configurei conforme a doc mas o scroll ainda é normal. Console não mostra erros. Código: [cole o código]"

---

## 🎯 CHECKLIST DE INÍCIO (Faça Agora)

Antes de começar a codificar, complete este checklist:

- [ ] Li o DIAGNOSTICO-UX-UI.md completamente
- [ ] Entendi a estrutura do projeto atual
- [ ] Confirmei que o servidor dev está rodando (localhost:5173)
- [ ] Abri a página no navegador para ver o estado atual
- [ ] Revisei os componentes existentes (Header, Hero, Services, etc.)
- [ ] Entendi o plano de 7 fases
- [ ] Estou pronto para começar pela FASE 1
- [ ] Tenho o Chrome DevTools aberto (para monitorar performance)
- [ ] Entendi as regras de performance e acessibilidade
- [ ] Sei como validar cada fase antes de avançar

---

## 🏁 COMEÇANDO AGORA

**Sua primeira ação deve ser:**

```bash
# 1. Leia o diagnóstico completo (5-10 minutos)
code /Users/lucasttn/Documents/Documents/CURSOR/Arkcondo-LP/DIAGNOSTICO-UX-UI.md

# 2. Instale as dependências da Fase 1
cd /Users/lucasttn/Documents/Documents/CURSOR/Arkcondo-LP
npm install gsap @studio-freight/lenis react-intersection-observer react-countup react-use-measure

# 3. Crie o arquivo de constantes de animação
mkdir -p src/lib
touch src/lib/animations.ts
```

**Depois disso:**

Abra o arquivo `src/lib/animations.ts` e implemente as constantes conforme especificado na **FASE 1** do diagnóstico.

---

## 💪 MENSAGEM MOTIVACIONAL

Você está prestes a transformar uma landing page comum em uma **experiência digital de classe mundial**. 

Cada animação que você implementar, cada micro-interação que adicionar, cada detalhe que polir contribuirá para criar uma experiência que:

- ✨ **Encanta** os visitantes
- 🎯 **Aumenta** conversões significativamente  
- 🏆 **Diferencia** a marca Kabbani
- 💼 **Transmite** profissionalismo e exclusividade

**Vá com calma, seja meticuloso, e crie algo extraordinário!**

---

## 📚 ESTRUTURA DESTE PROMPT

Este prompt foi criado seguindo princípios de:

- **Context Engineering**: Contexto completo do projeto e estado atual
- **Task Decomposition**: Quebra clara de tarefas e fases
- **Constraint Setting**: Regras e limitações bem definidas
- **Example Provision**: Exemplos de código bom vs ruim
- **Validation Framework**: Como validar cada etapa
- **Failure Recovery**: Troubleshooting e como proceder em erros
- **Success Metrics**: Métricas claras de sucesso

---

**Versão do Prompt:** 1.0  
**Data de Criação:** 01 de Outubro de 2025  
**Projeto:** Kabbani Landing Page  
**Objetivo:** World-Class Design Implementation  

---

## 🚀 PRÓXIMA AÇÃO IMEDIATA

**COPIE E EXECUTE AGORA:**

```
Olá! Vou implementar melhorias de UI/UX na landing page Kabbani seguindo o plano detalhado no arquivo DIAGNOSTICO-UX-UI.md. 

Por favor:
1. Leia o arquivo /Users/lucasttn/Documents/Documents/CURSOR/Arkcondo-LP/DIAGNOSTICO-UX-UI.md
2. Comece a implementação pela FASE 1 (Fundação e Infraestrutura)
3. Instale as dependências necessárias: gsap, @studio-freight/lenis, react-intersection-observer, react-countup, react-use-measure
4. Crie os arquivos de configuração conforme especificado
5. Valide cada implementação antes de avançar

Vamos transformar essa landing page em uma experiência world-class! 🚀
```

---

**Boa sorte e bom código! 💻✨**

