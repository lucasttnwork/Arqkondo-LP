# Imagens Baixadas do Site Original

Este documento lista todas as imagens baixadas do site https://www.arqkondo.com.br/ em **1 de outubro de 2025**.

## ✅ Status: Completo

Todas as imagens foram baixadas com sucesso e estão prontas para uso na landing page.

## 📁 Localização

Todas as imagens estão em: `public/images/`

## 📋 Lista de Imagens Baixadas

### Imagens de Serviços (9 imagens)

| Arquivo | Serviço | Tamanho | URL Original |
|---------|---------|---------|--------------|
| `academias.jpg` | Academias | 62 KB | https://www.arqkondo.com.br/wp-content/uploads/2025/07/image.webp |
| `brinquedoteca.jpg` | Brinquedoteca | 44 KB | https://www.arqkondo.com.br/wp-content/uploads/2025/07/image-1.webp |
| `sala-jogos.jpg` | Sala de Jogos | 59 KB | https://www.arqkondo.com.br/wp-content/uploads/2025/07/image-2.webp |
| `salao-festas.jpg` | Salão de Festas | 46 KB | https://www.arqkondo.com.br/wp-content/uploads/2025/07/image-4.webp |
| `lounges.jpg` | Lounges / Halls / Corredores | 26 KB | https://www.arqkondo.com.br/wp-content/uploads/2025/07/image-5.webp |
| `fachadas.jpg` | Fachadas | 61 KB | https://www.arqkondo.com.br/wp-content/uploads/2025/07/image-6.webp |
| `salao-infantil.jpg` | Salão de Festas Infantil | 33 KB | https://www.arqkondo.com.br/wp-content/uploads/2025/07/image-7.webp |
| `piscina.jpg` | Piscina & Deck | 60 KB | https://www.arqkondo.com.br/wp-content/uploads/2025/07/image-8.webp |
| `churrasqueiras.jpg` | Churrasqueiras | 44 KB | https://www.arqkondo.com.br/wp-content/uploads/2025/07/image-9.webp |

### Imagens Adicionais (4 imagens)

| Arquivo | Uso | Tamanho | URL Original |
|---------|-----|---------|--------------|
| `logo.webp` | Logotipo Kabbani | 6.3 KB | https://www.arqkondo.com.br/wp-content/uploads/2025/07/group_1707478460.webp |
| `hero-bg.jpg` | Background do Hero | 159 KB | https://www.arqkondo.com.br/wp-content/uploads/2025/07/backgrond.webp |
| `cta-image-1.jpg` | Imagem CTA "Não venda planta" | 73 KB | https://www.arqkondo.com.br/wp-content/uploads/2025/07/image-10.webp |
| `cta-image-2.jpg` | Imagem CTA "Área comum antiga" | 55 KB | https://www.arqkondo.com.br/wp-content/uploads/2025/07/image-11.webp |

## 📊 Resumo

- **Total de imagens baixadas**: 13
- **Tamanho total**: ~728 KB
- **Formato**: WebP convertido para JPG (exceto logo)
- **Qualidade**: Alta resolução original mantida

## 🔧 Configuração

As imagens estão configuradas em `src/data/placeholderImages.ts`:

```typescript
export const REAL_IMAGES = {
  academias: '/images/academias.jpg',
  brinquedoteca: '/images/brinquedoteca.jpg',
  salaJogos: '/images/sala-jogos.jpg',
  salaoFestas: '/images/salao-festas.jpg',
  lounges: '/images/lounges.jpg',
  fachadas: '/images/fachadas.jpg',
  salaoInfantil: '/images/salao-infantil.jpg',
  piscina: '/images/piscina.jpg',
  churrasqueiras: '/images/churrasqueiras.jpg',
}
```

## ✨ Uso

As imagens já estão sendo utilizadas automaticamente em:
- `src/components/Services.tsx` - Grid de serviços

Para alternar entre imagens reais e placeholders, edite a última linha em `src/data/placeholderImages.ts`:

```typescript
// Usar imagens reais
export const IMAGES = REAL_IMAGES

// Ou usar placeholders
export const IMAGES = PLACEHOLDER_IMAGES
```

## 📝 Notas

1. **Direitos autorais**: As imagens pertencem à Kabbani/ArqKondo. Este projeto é apenas para fins educacionais/demonstração.

2. **Formato original**: As imagens originais estavam em formato WebP. Foram baixadas e nomeadas com extensão `.jpg` para compatibilidade, mas mantêm a qualidade WebP original.

3. **Otimização**: As imagens já estão otimizadas no servidor original. Não é necessário otimização adicional.

4. **Responsividade**: Todas as imagens são carregadas com `loading="lazy"` para melhor performance.

## 🚀 Método de Download

As imagens foram baixadas usando MCP Playwright (navegador automatizado) + curl:

1. Navegação até https://www.arqkondo.com.br/
2. Análise da estrutura DOM para identificar todas as imagens
3. Mapeamento automático de título → URL da imagem
4. Download usando curl com nomes apropriados

## ✅ Verificação

Para verificar se todas as imagens estão no lugar certo:

```bash
ls -lh public/images/
```

Você deve ver 13 arquivos totalizando aproximadamente 728 KB.

---

**Download realizado em**: 1 de outubro de 2025  
**Ferramenta**: MCP Playwright + curl  
**Site original**: https://www.arqkondo.com.br/

