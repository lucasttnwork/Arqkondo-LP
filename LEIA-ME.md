# 🏢 Arkcondo Landing Page - Reconstrução Completa

Reconstrução moderna do site https://www.arqkondo.com.br/ usando **React, Tailwind CSS, Three.js e ShadCN**.

---

## 🚀 Início Rápido

### 1️⃣ Instalar Dependências

```bash
npm install
```

### 2️⃣ Iniciar o Projeto

```bash
npm run dev
```

### 3️⃣ Acessar no Navegador

Abra: **http://localhost:5173**

---

## 📸 Sobre as Imagens

O projeto está configurado com **imagens placeholder** temporárias. O site já funciona perfeitamente!

### Opção 1: Usar Imagens Reais (Recomendado)

1. Baixe as imagens do site original (veja `IMAGES_GUIDE.md`)
2. Coloque-as na pasta `public/images/`
3. Em `src/data/placeholderImages.ts`, a linha **23** já está configurada para usar imagens reais:

```typescript
export const IMAGES = REAL_IMAGES
```

### Opção 2: Continuar com Placeholders

As imagens já estão configuradas! Basta deixar como está.

Para trocar o tipo de placeholder, edite `src/data/placeholderImages.ts` linha **23**:

```typescript
export const IMAGES = PLACEHOLDER_IMAGES  // Lorem Picsum
// ou
export const IMAGES = UNSPLASH_IMAGES     // Unsplash temático
```

---

## 📁 Estrutura do Projeto

```
arkcondo-lp/
├── src/
│   ├── components/       # Componentes React
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── CTASection.tsx
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── Background3D.tsx
│   ├── data/
│   │   └── placeholderImages.ts
│   └── lib/
│       └── utils.ts
├── public/
│   └── images/           # Coloque suas imagens aqui
├── README.md             # Documentação completa (inglês)
├── LEIA-ME.md           # Este arquivo
└── QUICKSTART.md         # Guia rápido
```

---

## 🎨 Tecnologias Utilizadas

- ✅ **React 18** - Framework UI moderno
- ✅ **TypeScript** - JavaScript com tipos
- ✅ **Tailwind CSS** - Estilização moderna
- ✅ **Three.js** - Efeitos 3D (partículas no fundo)
- ✅ **Framer Motion** - Animações suaves
- ✅ **Vite** - Build ultra-rápido
- ✅ **ShadCN UI** - Componentes reutilizáveis

---

## 📋 Comandos Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor (localhost:5173)

# Build
npm run build        # Cria versão de produção
npm run preview      # Visualiza versão de produção

# Código
npm run lint         # Verifica erros
```

---

## 🎯 Funcionalidades Implementadas

### ✨ Componentes
- [x] Header com navegação responsiva
- [x] Hero section com título impactante
- [x] Grid de 9 serviços com hover effects
- [x] Seções CTA para incorporadoras e condomínios
- [x] Estatísticas da empresa
- [x] Formulário de contato + WhatsApp
- [x] Rodapé completo
- [x] Background 3D animado

### 📱 Responsividade
- [x] Mobile (320px+)
- [x] Tablet (768px+)
- [x] Desktop (1024px+)
- [x] Large Desktop (1440px+)

### 🎭 Animações
- [x] Scroll suave entre seções
- [x] Animações de entrada
- [x] Hover effects
- [x] Transições fluidas

### 🚀 Performance
- [x] Code splitting
- [x] Lazy loading
- [x] CSS otimizado
- [x] Imagens com loading="lazy"

---

## 🎨 Personalização

### Alterar Cores

Edite `tailwind.config.js` e `src/index.css`

### Alterar Textos

Cada componente em `src/components/` contém seus próprios textos.

### Alterar Links do WhatsApp

**Hero.tsx** (linha ~22):
```typescript
href="https://wa.me/5511991549130"
```

**Contact.tsx** (linha ~49):
```typescript
href="https://wa.me/5511991549130"
```

### Alterar Email

**Footer.tsx** (linha ~44):
```typescript
contato@kabbani.com.br
```

---

## 📱 Seções do Site

1. **Home** - Hero principal
2. **Serviços** - 9 tipos de projetos
3. **Incorporadoras** - CTA "Não venda planta"
4. **Condomínios** - CTA "Área comum antiga"
5. **Sobre nós** - Estatísticas e história
6. **Contato** - Formulário e WhatsApp

---

## 🐛 Resolução de Problemas

### Site não inicia?

```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Imagens não aparecem?

- Verifique se estão em `public/images/`
- Limpe o cache: `Ctrl+Shift+R` (ou `Cmd+Shift+R` no Mac)
- Verifique os nomes dos arquivos

### Erro de compilação?

```bash
npm run lint
```

---

## 📚 Documentação Adicional

- **README.md** - Documentação técnica completa
- **QUICKSTART.md** - Guia rápido em inglês
- **IMAGES_GUIDE.md** - Como baixar imagens originais
- **PROJECT_SUMMARY.md** - Resumo técnico do projeto

---

## 🚀 Deploy (Publicar o Site)

### Vercel (Mais Fácil)

1. Crie conta em https://vercel.com
2. Conecte seu repositório GitHub
3. Deploy automático! ✨

### Netlify

1. Execute: `npm run build`
2. Arraste a pasta `dist/` para https://app.netlify.com/drop

### Outros Serviços

- GitHub Pages
- AWS S3
- Firebase Hosting
- DigitalOcean

---

## ✅ Checklist de Finalização

Antes de publicar:

- [ ] Adicionar imagens reais (ou deixar placeholders)
- [ ] Atualizar links do WhatsApp
- [ ] Atualizar email de contato
- [ ] Testar em mobile
- [ ] Testar formulário de contato
- [ ] Otimizar imagens (se usar reais)
- [ ] Fazer build de produção: `npm run build`
- [ ] Fazer deploy

---

## 💡 Dicas

1. **Performance**: Otimize imagens antes de adicionar (use TinyPNG.com)
2. **SEO**: Atualize meta tags em `index.html`
3. **Analytics**: Adicione Google Analytics se necessário
4. **Favicon**: Substitua `public/vite.svg` por um favicon personalizado

---

## 📞 Suporte

**Dúvidas sobre o projeto original:**
- Email: contato@kabbani.com.br
- WhatsApp: +55 (11) 99154-9130
- Site: https://www.arqkondo.com.br/

**Documentação das tecnologias:**
- React: https://react.dev/
- Tailwind: https://tailwindcss.com/
- Three.js: https://threejs.org/
- Framer Motion: https://www.framer.com/motion/

---

## 🎉 Pronto!

Seu site está funcionando! Execute `npm run dev` e acesse http://localhost:5173

**Bom desenvolvimento! 🚀**

---

*Projeto criado com React, TypeScript, Tailwind CSS, Three.js e muito ❤️*

