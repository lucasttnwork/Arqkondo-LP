# 🚀 Guia Rápido de Início

## Instalação Rápida

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev
```

Pronto! O site estará rodando em `http://localhost:5173`

## ⚡ Comandos Rápidos

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento

# Build
npm run build        # Cria versão de produção
npm run preview      # Visualiza versão de produção

# Linting
npm run lint         # Verifica erros de código
```

## 📸 Próximos Passos

### 1. Adicionar Imagens

O site está funcionando, mas você precisa adicionar as imagens:

**Opção A: Usar Placeholders (Rápido)**
```typescript
// Em src/components/Services.tsx, altere:
image: '/images/academias.jpg',
// Para:
image: 'https://picsum.photos/800/1000?random=1',
```

**Opção B: Baixar Imagens Originais (Recomendado)**
- Veja o arquivo `IMAGES_GUIDE.md` para instruções detalhadas
- Coloque as imagens na pasta `public/images/`

### 2. Personalizar Conteúdo

Edite os seguintes arquivos para personalizar:

- **Cores e Estilos**: `tailwind.config.js` e `src/index.css`
- **Textos do Header**: `src/components/Header.tsx`
- **Seção Hero**: `src/components/Hero.tsx`
- **Serviços**: `src/components/Services.tsx`
- **Informações da Empresa**: `src/components/About.tsx`
- **Contato**: `src/components/Contact.tsx`
- **Rodapé**: `src/components/Footer.tsx`

### 3. Ajustar Links

Atualize os links de WhatsApp e email nos componentes:
- `Hero.tsx`: Botão "Fale com nosso Diretor"
- `Contact.tsx`: Botão WhatsApp
- `Footer.tsx`: Email e telefone

## 🎨 Estrutura Visual

O site possui as seguintes seções (em ordem):

1. **Header** - Navegação fixa (sempre visível)
2. **Hero** - Seção principal com título e CTA
3. **Services** - Grid de 9 serviços com cards interativos
4. **CTA Incorporadoras** - "Não venda planta. Venda desejo."
5. **CTA Condomínios** - "Área comum antiga, vale menos."
6. **About** - Estatísticas e informações da empresa
7. **Contact** - Formulário e botão WhatsApp
8. **Footer** - Links e informações de contato

## 🔥 Recursos Implementados

✅ Navegação suave entre seções
✅ Menu mobile responsivo
✅ Animações com Framer Motion
✅ Background 3D com partículas (Three.js)
✅ Cards de serviços interativos
✅ Design responsivo completo
✅ Formulário de contato funcional
✅ Botões de WhatsApp integrados
✅ TypeScript para type safety

## 🐛 Problemas Comuns

### O site não inicia

```bash
# Limpe cache e reinstale
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Imagens não aparecem

- Verifique se as imagens estão em `public/images/`
- Confirme que os nomes dos arquivos estão corretos
- Limpe o cache do navegador (`Ctrl+Shift+R`)

### Erro de TypeScript

```bash
# Execute o linter para ver detalhes
npm run lint
```

## 📱 Testando Responsividade

1. Abra `http://localhost:5173`
2. Pressione `F12` para abrir DevTools
3. Clique no ícone de dispositivo móvel (ou `Ctrl+Shift+M`)
4. Teste em diferentes tamanhos:
   - Mobile: 375px
   - Tablet: 768px
   - Desktop: 1440px

## 🚀 Deploy

### Vercel (Recomendado)

```bash
# Instale a CLI da Vercel
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build
npm run build

# A pasta dist/ pode ser arrastada para netlify.com
```

### GitHub Pages

```bash
# Adicione no package.json:
"homepage": "https://seu-usuario.github.io/arkcondo-lp",

# Instale gh-pages
npm install --save-dev gh-pages

# Adicione scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

## 💡 Dicas

1. **Performance**: As imagens devem ser otimizadas (use TinyPNG)
2. **SEO**: Atualize `index.html` com meta tags apropriadas
3. **Analytics**: Adicione Google Analytics se necessário
4. **Favicon**: Substitua `public/vite.svg` por um favicon personalizado

## 🆘 Precisa de Ajuda?

- Documentação do React: https://react.dev/
- Documentação do Tailwind: https://tailwindcss.com/
- Documentação do Three.js: https://threejs.org/
- Documentação do Framer Motion: https://www.framer.com/motion/

---

**Bom desenvolvimento! 🎉**

