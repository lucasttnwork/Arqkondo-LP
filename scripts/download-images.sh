#!/bin/bash

# Script para baixar imagens do site original
# Uso: ./scripts/download-images.sh

echo "🖼️  Script de Download de Imagens - Arkcondo LP"
echo "================================================"
echo ""

# Cores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Criar diretório de imagens se não existir
mkdir -p public/images

echo "📁 Diretório public/images/ criado/verificado"
echo ""

# Lista de imagens necessárias
declare -a images=(
  "academias.jpg"
  "brinquedoteca.jpg"
  "sala-jogos.jpg"
  "salao-festas.jpg"
  "lounges.jpg"
  "fachadas.jpg"
  "salao-infantil.jpg"
  "piscina.jpg"
  "churrasqueiras.jpg"
)

echo "📋 Imagens necessárias:"
for img in "${images[@]}"
do
  echo "   - $img"
done
echo ""

# Verificar se wget está instalado
if ! command -v wget &> /dev/null
then
    echo -e "${YELLOW}⚠️  wget não está instalado${NC}"
    echo ""
    echo "Opções de instalação:"
    echo ""
    echo "  macOS:"
    echo "    brew install wget"
    echo ""
    echo "  Linux (Ubuntu/Debian):"
    echo "    sudo apt-get install wget"
    echo ""
    echo "  Alternativa: use curl ou baixe manualmente"
    echo "  Veja IMAGES_GUIDE.md para mais instruções"
    exit 1
fi

echo -e "${YELLOW}⚠️  IMPORTANTE:${NC}"
echo "Este script é um template. Você precisa:"
echo "1. Visitar https://www.arqkondo.com.br/"
echo "2. Usar o DevTools para encontrar as URLs das imagens"
echo "3. Atualizar este script com as URLs corretas"
echo "4. Executar novamente"
echo ""
echo "Ou siga o guia manual em IMAGES_GUIDE.md"
echo ""

# Template para download (descomente e adicione URLs reais)
# echo "⬇️  Baixando imagens..."
# 
# wget -O public/images/academias.jpg "URL_REAL_AQUI"
# wget -O public/images/brinquedoteca.jpg "URL_REAL_AQUI"
# wget -O public/images/sala-jogos.jpg "URL_REAL_AQUI"
# wget -O public/images/salao-festas.jpg "URL_REAL_AQUI"
# wget -O public/images/lounges.jpg "URL_REAL_AQUI"
# wget -O public/images/fachadas.jpg "URL_REAL_AQUI"
# wget -O public/images/salao-infantil.jpg "URL_REAL_AQUI"
# wget -O public/images/piscina.jpg "URL_REAL_AQUI"
# wget -O public/images/churrasqueiras.jpg "URL_REAL_AQUI"
# 
# echo -e "${GREEN}✅ Download concluído!${NC}"

echo "💡 Dica: Use placeholders temporariamente:"
echo "   Em Services.tsx, substitua os caminhos de imagem por:"
echo "   'https://picsum.photos/800/1000?random=X'"
echo ""

