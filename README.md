# Arkcondo Landing Page

Reconstrução do site da Kabbani (arqkondo.com.br) usando React, Tailwind CSS, Three.js e ShadCN UI.

## 🚀 Tecnologias

- **React 18** - Biblioteca JavaScript para construção de interfaces
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Tailwind CSS** - Framework CSS utilitário
- **Three.js** - Biblioteca JavaScript 3D
- **@react-three/fiber** - Renderizador React para Three.js
- **@react-three/drei** - Helpers úteis para React Three Fiber
- **Framer Motion** - Biblioteca de animações para React
- **Vite** - Build tool e dev server ultra-rápido
- **ShadCN UI** - Componentes reutilizáveis

## 📦 Instalação

1. Instale as dependências:

```bash
npm install
```

## 🎨 Sobre as Imagens

O projeto está configurado com placeholders para as seguintes imagens que devem ser baixadas do site original:

- `/public/images/academias.jpg`
- `/public/images/brinquedoteca.jpg`
- `/public/images/sala-jogos.jpg`
- `/public/images/salao-festas.jpg`
- `/public/images/lounges.jpg`
- `/public/images/fachadas.jpg`
- `/public/images/salao-infantil.jpg`
- `/public/images/piscina.jpg`
- `/public/images/churrasqueiras.jpg`

**Para baixar as imagens do site original:**

1. Acesse https://www.arqkondo.com.br/
2. Abra o DevTools do navegador (F12)
3. Vá para a aba "Network" > "Img"
4. Navegue pelo site para carregar todas as imagens
5. Clique com o botão direito nas imagens e salve-as na pasta `public/images/`

**Ou use uma ferramenta de download de sites como:**
- HTTrack Website Copier
- Wget (linha de comando)

```bash
# Exemplo com wget (requer instalação)
wget -r -A jpg,jpeg,png -nd -P public/images/ https://www.arqkondo.com.br/
```

## 🎯 Desenvolvimento

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O site estará disponível em `http://localhost:5173`

## 🏗️ Build

Para criar uma versão de produção:

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

## 📝 Preview da Build

Para visualizar a versão de produção localmente:

```bash
npm run preview
```

## 🎨 Estrutura do Projeto

```
arkcondo-lp/
├── public/
│   └── images/          # Imagens do site
├── src/
│   ├── components/      # Componentes React
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── CTASection.tsx
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── Background3D.tsx
│   ├── lib/
│   │   └── utils.ts     # Utilitários
│   ├── App.tsx          # Componente principal
│   ├── main.tsx         # Ponto de entrada
│   └── index.css        # Estilos globais
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## ✨ Características

- ✅ Design responsivo e moderno
- ✅ Animações suaves com Framer Motion
- ✅ Background 3D interativo com Three.js
- ✅ Navegação suave entre seções
- ✅ Otimizado para performance
- ✅ Componentes reutilizáveis
- ✅ TypeScript para type safety
- ✅ Tailwind CSS para estilização rápida

## 📱 Responsividade

O site é totalmente responsivo e otimizado para:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1440px+)

## 🎭 Componentes

### Header
Navegação fixa com menu responsivo

### Hero
Seção principal com título impactante e CTA

### Services
Grid de serviços com cards interativos

### CTASection
Seções de call-to-action para incorporadoras e condomínios

### About
Estatísticas e informações sobre a empresa

### Contact
Formulário de contato e botão WhatsApp

### Footer
Rodapé com links e informações de contato

### Background3D
Campo de partículas 3D animado

## 🔧 Customização

Para customizar cores, fontes e outros estilos, edite:
- `tailwind.config.js` - Configurações do Tailwind
- `src/index.css` - Estilos globais e variáveis CSS

## 📄 Licença

Este é um projeto de demonstração/portfólio.

## 🤝 Contato

Para dúvidas sobre o projeto original: contato@kabbani.com.br

