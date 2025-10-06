# Guia para Baixar as Imagens do Site Original

Este documento fornece instruções detalhadas sobre como baixar as imagens do site original da Kabbani.

## 📋 Lista de Imagens Necessárias

As seguintes imagens devem ser colocadas na pasta `public/images/`:

1. `academias.jpg` - Imagem da seção de Academias
2. `brinquedoteca.jpg` - Imagem da seção de Brinquedoteca
3. `sala-jogos.jpg` - Imagem da seção de Sala de Jogos
4. `salao-festas.jpg` - Imagem da seção de Salão de Festas
5. `lounges.jpg` - Imagem da seção de Lounges/Halls/Corredores
6. `fachadas.jpg` - Imagem da seção de Fachadas
7. `salao-infantil.jpg` - Imagem da seção de Salão de Festas Infantil
8. `piscina.jpg` - Imagem da seção de Piscina & Deck
9. `churrasqueiras.jpg` - Imagem da seção de Churrasqueiras

## 🔧 Método 1: Download Manual via DevTools

### Passo a Passo:

1. **Abra o site original**
   - Acesse: https://www.arqkondo.com.br/

2. **Abra o DevTools**
   - Chrome/Edge: Pressione `F12` ou `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac)
   - Firefox: Pressione `F12` ou `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac)

3. **Vá para a aba Network**
   - Clique na aba "Network" ou "Rede"
   - Filtre por "Img" para ver apenas imagens

4. **Recarregue a página**
   - Pressione `F5` ou `Ctrl+R` para recarregar
   - Role a página até o final para carregar todas as imagens

5. **Localize e baixe cada imagem**
   - Encontre as imagens das seções mencionadas
   - Clique com o botão direito em cada imagem
   - Selecione "Open in new tab" ou "Abrir em nova guia"
   - Clique com o botão direito na imagem e selecione "Salvar imagem como..."
   - Salve na pasta `public/images/` com o nome correspondente

## 🖥️ Método 2: Inspeção de Elementos

1. **Clique com o botão direito** na imagem que deseja baixar
2. Selecione **"Inspecionar"** ou **"Inspect"**
3. No código HTML, encontre a tag `<img>` ou o elemento com `background-image`
4. Copie a URL da imagem
5. Cole a URL completa no navegador
6. Salve a imagem na pasta `public/images/`

## 🤖 Método 3: Ferramentas Automatizadas

### Usando wget (Linux/Mac):

```bash
# Navegue até a pasta do projeto
cd /Users/lucasttn/Documents/Documents/CURSOR/Arkcondo-LP

# Crie a pasta de imagens se não existir
mkdir -p public/images

# Baixe as imagens (ajuste os URLs conforme necessário)
wget -P public/images/ [URL_DA_IMAGEM]
```

### Usando curl (Linux/Mac/Windows):

```bash
# Navegue até a pasta de imagens
cd public/images

# Baixe cada imagem
curl -O [URL_DA_IMAGEM]
```

### Usando extensões do navegador:

- **Download All Images** (Chrome)
- **Image Downloader** (Firefox)
- **Bulk Image Downloader** (Chrome/Edge)

## 📝 Notas Importantes

1. **Direitos Autorais**: As imagens pertencem à Kabbani. Este projeto é apenas para fins educacionais/demonstração.

2. **Formato e Qualidade**: 
   - Prefira imagens em alta resolução
   - Formatos aceitos: JPG, PNG, WebP
   - Tamanho recomendado: pelo menos 800x1000px para manter a qualidade

3. **Renomeação**:
   - Certifique-se de renomear os arquivos exatamente como listado acima
   - Use letras minúsculas e hífens (não underscores)

4. **Otimização** (opcional):
   - Você pode usar ferramentas como TinyPNG ou Squoosh para otimizar as imagens
   - Isso ajudará a melhorar o desempenho do site

## ✅ Verificação

Após baixar todas as imagens, sua pasta `public/images/` deve conter:

```
public/images/
├── academias.jpg
├── brinquedoteca.jpg
├── sala-jogos.jpg
├── salao-festas.jpg
├── lounges.jpg
├── fachadas.jpg
├── salao-infantil.jpg
├── piscina.jpg
└── churrasqueiras.jpg
```

## 🆘 Problemas Comuns

**As imagens não aparecem no site:**
- Verifique se os nomes dos arquivos estão corretos (case-sensitive)
- Confirme que as imagens estão na pasta `public/images/`
- Limpe o cache do navegador (`Ctrl+Shift+R`)

**Imagens de baixa qualidade:**
- Procure por versões em alta resolução no site original
- Use as ferramentas de DevTools para encontrar URLs de imagens maiores

**Erros 404:**
- Verifique se o servidor de desenvolvimento está rodando
- Confirme que a estrutura de pastas está correta

## 🎨 Alternativa: Imagens Placeholder

Se você preferir testar o site sem baixar as imagens originais, pode usar serviços de placeholder:

- https://picsum.photos/800/1000 (imagens aleatórias)
- https://placeholder.com/ (placeholders customizáveis)
- https://via.placeholder.com/800x1000 (placeholders simples)

Para usar placeholders, atualize os caminhos em `src/components/Services.tsx`:

```typescript
image: 'https://picsum.photos/800/1000?random=1',
```

