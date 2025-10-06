/**
 * Arquivo de configuração de imagens
 * 
 * Para usar imagens placeholder (desenvolvimento rápido):
 * - Importe este arquivo em Services.tsx
 * - Use as URLs do objeto PLACEHOLDER_IMAGES
 * 
 * Para usar imagens reais:
 * - Coloque as imagens em public/images/
 * - Use as URLs do objeto REAL_IMAGES
 */

// URLs para imagens reais (após download do site original)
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
  condominios: '/images/2149661432.jpg',
}

// URLs de placeholder (para desenvolvimento sem baixar as imagens)
// Usando Lorem Picsum - imagens aleatórias em alta qualidade
export const PLACEHOLDER_IMAGES = {
  academias: 'https://picsum.photos/seed/gym/800/1000',
  brinquedoteca: 'https://picsum.photos/seed/kids/800/1000',
  salaJogos: 'https://picsum.photos/seed/games/800/1000',
  salaoFestas: 'https://picsum.photos/seed/party/800/1000',
  lounges: 'https://picsum.photos/seed/lounge/800/1000',
  fachadas: 'https://picsum.photos/seed/facade/800/1000',
  salaoInfantil: 'https://picsum.photos/seed/kidsparty/800/1000',
  piscina: 'https://picsum.photos/seed/pool/800/1000',
  churrasqueiras: 'https://picsum.photos/seed/bbq/800/1000',
  condominios: 'https://picsum.photos/seed/condo/800/1000',
}

// Alternativa: Unsplash Source (imagens temáticas)
export const UNSPLASH_IMAGES = {
  academias: 'https://source.unsplash.com/800x1000/?gym,fitness',
  brinquedoteca: 'https://source.unsplash.com/800x1000/?kids,playroom',
  salaJogos: 'https://source.unsplash.com/800x1000/?games,entertainment',
  salaoFestas: 'https://source.unsplash.com/800x1000/?party,event',
  lounges: 'https://source.unsplash.com/800x1000/?lounge,luxury',
  fachadas: 'https://source.unsplash.com/800x1000/?building,architecture',
  salaoInfantil: 'https://source.unsplash.com/800x1000/?kids,birthday',
  piscina: 'https://source.unsplash.com/800x1000/?pool,swimming',
  churrasqueiras: 'https://source.unsplash.com/800x1000/?bbq,outdoor',
  condominios: 'https://source.unsplash.com/800x1000/?condominium,building',
}

// Escolha qual usar (altere aqui para mudar globalmente)
export const IMAGES = REAL_IMAGES // Troque para PLACEHOLDER_IMAGES ou UNSPLASH_IMAGES

