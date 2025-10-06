import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import { DURATIONS, EASINGS } from '../lib/animations'
import { IMAGES } from '../data/placeholderImages'
import { LiquidButton } from './ui/liquid-glass-button'
import { RaycastAnimatedBackground } from './ui/raycast-animated-background'

export const CTASection = () => {
  const [ref1, inView1] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  const [ref2, inView2] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  return (
    <>
      {/* First CTA Section - Incorporadoras */}
      <section
        id="incorporadoras"
        ref={ref1}
        className="py-32 px-4 relative overflow-hidden"
      >
        {/* Background shader animado */}
        <div className="absolute inset-0 z-0">
          <RaycastAnimatedBackground />
          {/* Overlay sutil para melhorar contraste do texto */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/30" />
        </div>

        {/* Elementos decorativos com profundidade e silver */}
        <motion.div
          className="absolute top-20 right-0 w-96 h-96 bg-silver/10 rounded-full blur-3xl pointer-events-none z-10 liquid-blob"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <div className="container mx-auto max-w-4xl text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView1 ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: DURATIONS.slow,
              ease: EASINGS.easeOutQuart,
            }}
          >
            {/* Badge/Tag */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView1 ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: DURATIONS.medium,
                delay: 0.2,
              }}
              className="inline-block mb-6"
            >
              <span className="px-4 py-2 glass silver-border text-silver-light text-sm font-semibold rounded-full">
                Para Incorporadoras
              </span>
            </motion.div>

            {/* Título */}
            <motion.h2
              className="text-4xl md:text-6xl font-bold mb-8 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-silver-light via-white to-silver-light"
              initial={{ opacity: 0, y: 20 }}
              animate={inView1 ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: DURATIONS.medium,
                delay: 0.3,
              }}
            >
              Não venda planta.{' '}
              <span className="italic font-light">Venda desejo.</span>
            </motion.h2>

            {/* Descrição */}
            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={inView1 ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: DURATIONS.medium,
                delay: 0.4,
              }}
            >
              Criamos espaços que fazem seu cliente comprar antes mesmo de ver o
              decorado. Com arquitetura autoral, branding integrado e execução sob
              controle total,{' '}
              <strong>
                transformamos sua área comum em diferencial competitivo.
              </strong>
            </motion.p>

            {/* CTA Button com Liquid Glass Effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView1 ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: DURATIONS.medium,
                delay: 0.6,
              }}
              className="flex justify-center"
            >
              <LiquidButton
                href="#contato"
                size="xxl"
                className="text-lg font-semibold text-white inline-flex items-center gap-2"
              >
                <span>Entre em Contato</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="inline-flex"
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.span>
              </LiquidButton>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Second CTA Section - Condomínios */}
      <section
        id="condominios"
        ref={ref2}
        className="py-32 px-4 text-white relative overflow-hidden"
      >
        {/* Imagem de fundo */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${IMAGES.condominios})`,
            }}
          />
          {/* Gradiente forte para legibilidade dos textos à direita */}
          <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/40 to-transparent" />
        </div>

        <div className="container mx-auto relative z-20">
          <div className="max-w-2xl ml-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView2 ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: DURATIONS.slow,
                ease: EASINGS.easeOutQuart,
              }}
              className="flex flex-col items-start text-left p-8 rounded-2xl bg-black/30 backdrop-blur-sm"
            >
              {/* Badge/Tag */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView2 ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: DURATIONS.medium,
                  delay: 0.2,
                }}
                className="mb-6"
              >
                <span className="px-4 py-2 glass silver-border text-silver-light text-sm font-semibold rounded-full">
                  Para Condomínios
                </span>
              </motion.div>

              {/* Título */}
              <motion.h2
                className="text-4xl md:text-6xl font-bold mb-8 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-silver-light via-white to-silver-light"
                initial={{ opacity: 0, y: 20 }}
                animate={inView2 ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: DURATIONS.medium,
                  delay: 0.3,
                }}
              >
                Área comum antiga,{' '}
                <span className="italic font-light">vale menos.</span>
              </motion.h2>

              {/* Descrição */}
              <motion.p
                className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={inView2 ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: DURATIONS.medium,
                  delay: 0.4,
                }}
              >
                Não dá mais para competir com lançamentos entregando ambientes
                antigos, mal equipados e sem identidade.
                <br />
                <br />
                Nossos projetos de retrofit devolvem relevância ao seu patrimônio.
              </motion.p>

              {/* CTA Button com Liquid Glass Effect */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView2 ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: DURATIONS.medium,
                  delay: 0.6,
                }}
              >
                <LiquidButton
                  href="#contato"
                  size="xxl"
                  className="text-lg font-semibold text-white inline-flex items-center gap-2"
                >
                  <span>Entre em Contato</span>
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="inline-flex"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.span>
                </LiquidButton>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}

