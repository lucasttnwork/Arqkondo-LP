import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { useState, useRef, useEffect } from 'react'
import { Send, MessageCircle } from 'lucide-react'
import { DURATIONS, EASINGS } from '../lib/animations'
import { DottedSurface } from './ui/dotted-surface'

const stats = [
  {
    number: 15,
    label: 'Anos de experiência em arquitetura fitness e corporativa',
    prefix: '+',
  },
  {
    number: 90,
    label: 'Dos clientes retornam com novos projetos ou indicam nossos serviços.',
    suffix: '%',
    prefix: '+',
  },
  {
    number: 50,
    label:
      'Marcas atendidas: Smart Fit, Blue Fit, Bio Ritmo, Paulistano, Hebraica e mais.',
    prefix: '+',
  },
  {
    number: 200,
    label: 'Projetos entregues de alto padrão em todo o Brasil.',
    prefix: '+',
  },
]

const StatCard = ({ stat, index }: { stat: typeof stats[0]; index: number }) => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.1,
        duration: DURATIONS.medium,
        ease: EASINGS.easeOutQuart,
      }}
      whileHover={{
        scale: 1.05,
        y: -5,
        transition: { duration: 0.3 },
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative text-center p-8 rounded-2xl overflow-hidden group border-2 border-white/30 hover:border-white/50 transition-all duration-300"
      style={{ backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }}
    >
      {/* Glass tint layer - tint sutil de vidro */}
      <div className="absolute inset-0 z-0 h-full w-full rounded-2xl bg-white/5" />

      {/* Glass effect shadows - sombras de profundidade */}
      <div className="absolute inset-0 z-[1] h-full w-full rounded-2xl 
          shadow-[0_0_6px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3px_rgba(255,255,255,0.3),inset_-3px_-3px_0.5px_-3px_rgba(0,0,0,0.2),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.2),inset_-1px_-1px_1px_-0.5px_rgba(0,0,0,0.15),inset_0_0_6px_6px_rgba(255,255,255,0.08),inset_0_0_2px_2px_rgba(255,255,255,0.04),0_0_12px_rgba(255,255,255,0.1)] 
      transition-all duration-300
      group-hover:shadow-[0_0_8px_rgba(0,0,0,0.05),0_4px_8px_rgba(0,0,0,0.1),inset_3px_3px_0.5px_-3px_rgba(255,255,255,0.4),inset_-3px_-3px_0.5px_-3px_rgba(0,0,0,0.25),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.3),inset_-1px_-1px_1px_-0.5px_rgba(0,0,0,0.2),inset_0_0_8px_8px_rgba(255,255,255,0.12),inset_0_0_3px_3px_rgba(255,255,255,0.06),0_0_16px_rgba(255,255,255,0.15)]" />

      {/* Glossy highlight effect - subtle glass shine no topo */}
      <div className="absolute inset-0 z-[2] h-full w-full rounded-2xl overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-t-2xl" />
      </div>

      {/* Border que pulsa ao completar contagem */}
      {inView && (
        <motion.div
          className="absolute inset-0 z-[3] rounded-2xl border-2 border-white/30 pointer-events-none"
          initial={{ scale: 1, opacity: 0 }}
          animate={{
            scale: [1, 1.02, 1],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 1,
            delay: 2.5 + index * 0.1,
            ease: 'easeOut',
          }}
        />
      )}

      {/* Conteúdo */}
      <div className="relative z-10">
        <motion.div
          className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-silver-light via-white to-silver-light mb-4"
          initial={{ scale: 0.8 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{
            duration: 0.5,
            delay: index * 0.1 + 0.3,
            type: 'spring',
            stiffness: 200,
          }}
        >
          {stat.prefix}
          {inView ? (
            <CountUp
              start={0}
              end={stat.number}
              duration={2.5}
              useEasing={true}
              separator=","
            />
          ) : (
            0
          )}
          {stat.suffix}
        </motion.div>

        <motion.p
          className="text-gray-300 text-sm leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: DURATIONS.normal,
            delay: index * 0.1 + 0.5,
          }}
        >
          {stat.label}
        </motion.p>
      </div>

      {/* Shine effect no hover - glare animado */}
      <div className="absolute inset-0 z-[5] rounded-2xl overflow-hidden pointer-events-none">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: '-100%', opacity: 0 }}
          animate={isHovered ? { x: '100%', opacity: 1 } : { x: '-100%', opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  )
}

export const About = () => {
  const [email, setEmail] = useState('')
  const [titleRef, titleInView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  const sectionRef = useRef<HTMLElement>(null)
  const [isSticky, setIsSticky] = useState(false)
  const [backgroundTop, setBackgroundTop] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const section = sectionRef.current
      const rect = section.getBoundingClientRect()
      const windowHeight = window.innerHeight
      
      // A seção está completamente visível ou passou do topo
      const sectionTop = rect.top
      const sectionBottom = rect.bottom
      
      // Ativa sticky quando a seção está completamente visível
      if (sectionTop <= 0 && sectionBottom > windowHeight) {
        setIsSticky(true)
        setBackgroundTop(0)
      } 
      // Quando a seção está entrando
      else if (sectionTop > 0 && sectionTop < windowHeight) {
        setIsSticky(false)
        setBackgroundTop(0)
      }
      // Quando a seção está saindo pela parte inferior
      else if (sectionBottom <= windowHeight && sectionBottom > 0) {
        setIsSticky(false)
        setBackgroundTop(rect.height - windowHeight)
      }
      // Quando a seção está fora da view
      else {
        setIsSticky(false)
        setBackgroundTop(0)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Check initial state

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Email submitted:', email)
    setEmail('')
  }

  return (
    <section ref={sectionRef} id="sobre" className="relative overflow-hidden" data-section="sobre-contato">
      {/* Background com Dots - Efeito Parallax Sticky */}
      <div 
        className="z-0 w-full h-screen pointer-events-none"
        style={{
          position: isSticky ? 'fixed' : 'absolute',
          top: isSticky ? 0 : backgroundTop,
          left: 0,
          right: 0,
        }}
      >
        <DottedSurface />
        {/* Overlay sutil para melhorar contraste com os dots */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-transparent pointer-events-none" />
      </div>
      
      {/* Elementos decorativos de fundo com silver */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-silver/10 rounded-full blur-3xl pointer-events-none liquid-blob z-0"
        animate={{
          y: [0, 50, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-silver/10 rounded-full blur-3xl pointer-events-none liquid-blob z-0"
        animate={{
          y: [0, -50, 0],
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Conteúdo */}
      <div className="relative py-24 md:py-32 px-4 z-10">
        <div className="container mx-auto max-w-6xl">
        {/* Título da Seção */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: DURATIONS.medium,
            ease: EASINGS.easeOutQuart,
          }}
          className="text-center mb-20"
        >
          <motion.h2
            className="text-3xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-silver-light via-white to-silver-light"
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: DURATIONS.medium,
              ease: EASINGS.easeOutQuart,
            }}
          >
            Sobre a <span className="italic font-light">Kabbani</span>
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: DURATIONS.medium,
              delay: 0.2,
              ease: EASINGS.easeOutQuart,
            }}
          >
            Mais que arquitetura: criamos experiências coletivas que encantam e
            valorizam, com foco absoluto na realidade dos moradores e nos
            resultados do síndico ou incorporador.
          </motion.p>
        </motion.div>

        {/* Grid de Estatísticas com Counter Animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>

        {/* CTA Final - Transformar sua ideia */}
        <motion.div
          id="contato"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-24 md:mt-32 mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-silver-light via-white to-silver-light">
            Vamos transformar sua ideia em um espaço que{' '}
            <span className="italic font-light">
              inspira, valoriza e fideliza.
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Mais que arquitetura: criamos experiências coletivas que encantam e
            valorizam, com foco absoluto na realidade dos moradores e nos
            resultados do síndico ou incorporador.
          </p>

          {/* Formulário de Contato */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto mb-8">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-6 py-4 rounded-full glass silver-border bg-black/20 focus:bg-black/30 focus:border-silver-light focus:outline-none text-lg text-white placeholder:text-gray-400"
            />
            <motion.button
              type="submit"
              className="glass-hover silver-border px-8 py-4 rounded-full font-semibold text-silver-light transition-all inline-flex items-center justify-center gap-2 relative group overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-silver/10 via-silver/20 to-silver/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative flex items-center gap-2">
                Enviar
                <Send className="w-5 h-5" />
              </span>
            </motion.button>
          </form>

          {/* Botão WhatsApp */}
          <motion.a
            href="https://wa.me/5511991549130"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition-all shadow-lg hover:shadow-green-600/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle className="w-5 h-5" />
            Fale com um Especialista pelo Whatsapp
          </motion.a>
        </motion.div>
        </div>
      </div>
    </section>
  )
}

