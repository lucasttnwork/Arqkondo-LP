import { motion } from 'framer-motion'
import { IMAGES } from '../data/placeholderImages'
import { ServiceCard3D } from './ServiceCard3D'
import { useScrollTrigger } from '../hooks/useScrollTrigger'
import { DURATIONS, EASINGS } from '../lib/animations'

const services = [
  {
    title: 'Academias',
    description:
      'Espaços completos para treino e bem-estar, com design de boutique e performance profissional.',
    image: IMAGES.academias,
  },
  {
    title: 'Brinquedoteca',
    description:
      'Ambientes lúdicos, seguros e estimulantes para o desenvolvimento infantil com conforto para os pais.',
    image: IMAGES.brinquedoteca,
  },
  {
    title: 'Sala de Jogos',
    description:
      'Espaços modernos e versáteis para todas as idades com foco em socialização e entretenimento.',
    image: IMAGES.salaJogos,
  },
  {
    title: 'Salão de Festas',
    description:
      'Ambientes com acústica, iluminação e layout planejados para celebrações memoráveis.',
    image: IMAGES.salaoFestas,
  },
  {
    title: 'Lounges / Halls / Corredores',
    description:
      'Experiências visuais marcantes desde o primeiro contato, com identidade e sofisticação.',
    image: IMAGES.lounges,
  },
  {
    title: 'Fachadas',
    description:
      'Reposicionamento estético com impacto imediato na valorização do m².',
    image: IMAGES.fachadas,
  },
  {
    title: 'Salão de Festas Infantil',
    description:
      'Ambientes temáticos e seguros para festas e encontros infantis inesquecíveis.',
    image: IMAGES.salaoInfantil,
  },
  {
    title: 'Piscina & Deck',
    description:
      'Design inteligente que alia lazer, segurança e integração ao paisagismo do empreendimento.',
    image: IMAGES.piscina,
  },
  {
    title: 'Churrasqueiras',
    description:
      'Convivência gourmet com estrutura completa, conforto térmico e estética integrada ao projeto.',
    image: IMAGES.churrasqueiras,
  },
]

export const Services = () => {
  const { ref, inView } = useScrollTrigger({
    threshold: 0.1,
    once: true,
  });

  return (
    <section
      id="servicos"
      ref={ref}
      className="py-12 px-4 relative overflow-hidden"
    >
      {/* Elementos decorativos de fundo com profundidade e silver */}
      <motion.div
        className="absolute top-20 right-0 w-96 h-96 bg-silver/10 rounded-full blur-3xl pointer-events-none z-0 liquid-blob"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-40 left-0 w-96 h-96 bg-silver/10 rounded-full blur-3xl pointer-events-none z-0 liquid-blob"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
          x: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      {/* Elementos decorativos adicionais com silver */}
      <motion.div
        className="absolute top-1/3 left-1/4 w-64 h-64 bg-silver/5 rounded-full blur-3xl pointer-events-none z-0 liquid-blob"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />
      
      {/* Padrão de pontos decorativos em silver */}
      <div className="absolute inset-0 pointer-events-none z-0" style={{
        backgroundImage: `radial-gradient(circle, rgba(192,192,192,0.1) 1px, transparent 1px)`,
        backgroundSize: '50px 50px',
        opacity: 0.2,
      }} />

      <div className="container mx-auto relative z-10">
        {/* Título da Seção */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: DURATIONS.medium,
            ease: EASINGS.easeOutQuart,
          }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-silver-light via-white to-silver-light">
            Nossos <span className="italic font-light">Serviços</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Transformamos espaços comuns em experiências extraordinárias
          </p>
        </motion.div>

        {/* Grid de Serviços com Cards 3D */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <ServiceCard3D
              key={service.title}
              title={service.title}
              description={service.description}
              image={service.image}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

