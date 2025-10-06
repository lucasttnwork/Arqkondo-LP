#!/bin/bash

# Script de setup inicial do projeto
# Uso: ./scripts/setup.sh

echo "🚀 Configuração Inicial - Arkcondo LP"
echo "====================================="
echo ""

# Cores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null
then
    echo -e "${RED}❌ Node.js não está instalado${NC}"
    echo "Por favor, instale Node.js em https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✅ Node.js instalado:${NC} $(node --version)"
echo -e "${GREEN}✅ npm instalado:${NC} $(npm --version)"
echo ""

# Instalar dependências
echo -e "${BLUE}📦 Instalando dependências...${NC}"
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Dependências instaladas com sucesso!${NC}"
else
    echo -e "${RED}❌ Erro ao instalar dependências${NC}"
    exit 1
fi

echo ""

# Criar estrutura de pastas
echo -e "${BLUE}📁 Criando estrutura de pastas...${NC}"
mkdir -p public/images
echo -e "${GREEN}✅ Pasta public/images/ criada${NC}"

echo ""

# Tornar scripts executáveis
chmod +x scripts/*.sh
echo -e "${GREEN}✅ Scripts marcados como executáveis${NC}"

echo ""
echo "========================================="
echo -e "${GREEN}✨ Setup concluído com sucesso!${NC}"
echo "========================================="
echo ""
echo "📋 Próximos passos:"
echo ""
echo "1. Adicione as imagens:"
echo "   ${YELLOW}Veja IMAGES_GUIDE.md para instruções${NC}"
echo ""
echo "2. Inicie o servidor de desenvolvimento:"
echo "   ${BLUE}npm run dev${NC}"
echo ""
echo "3. Acesse o site em:"
echo "   ${BLUE}http://localhost:5173${NC}"
echo ""
echo "📚 Documentação completa: README.md"
echo "⚡ Guia rápido: QUICKSTART.md"
echo ""

