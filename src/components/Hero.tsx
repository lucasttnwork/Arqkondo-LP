import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { MouseFollowGradient } from './MouseFollowGradient'
import { BlurText } from './BlurText'
import { DURATIONS, EASINGS } from '../lib/animations'
import { LiquidButton } from './ui/liquid-glass-button'

export const Hero = () => {

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden"
    >
      {/* Vídeo de Fundo - Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover opacity-20"
        >
          <source
            src="/6034461_Sport_Ground_1920x1080.mp4"
            type="video/mp4"
          />
          Seu navegador não suporta vídeos HTML5.
        </video>
        {/* Overlay escuro para melhor legibilidade do texto */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </div>

      {/* Background Dinâmico que Segue o Mouse */}
      <div className="relative z-[1]">
        <MouseFollowGradient />
      </div>

      {/* Liquid blobs decorativos */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-silver/10 rounded-full blur-3xl liquid-blob pointer-events-none z-[2]" style={{ animationDelay: '0s' }} />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-silver/5 rounded-full blur-3xl liquid-blob pointer-events-none z-[2]" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-silver/3 rounded-full blur-3xl liquid-blob pointer-events-none z-[2]" style={{ animationDelay: '4s' }} />

      <div className="container mx-auto relative z-10">
        <div className="max-w-[60%] flex flex-col items-start">
          {/* Título com Blur Text Effect */}
          <div className="mb-8 flex flex-col gap-2">
            <BlurText
              text="Arquitetura Premium"
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-relaxed tracking-wide hero-gradient-text text-left justify-start"
              delay={50}
              animateBy="words"
              direction="top"
              stepDuration={0.4}
            />
            <BlurText
              text="para Incorporadoras"
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-relaxed tracking-wide hero-gradient-text text-left justify-start"
              delay={200}
              animateBy="words"
              direction="top"
              stepDuration={0.4}
            />
            <BlurText
              text="e Condomínios"
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-relaxed tracking-wide hero-gradient-text text-left justify-start"
              delay={350}
              animateBy="words"
              direction="top"
              stepDuration={0.4}
            />
          </div>

          {/* CTA Button com Efeito Liquid Glass */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 1.5,
              duration: DURATIONS.slow,
              ease: EASINGS.easeOutQuart,
            }}
            className="inline-flex"
          >
            <LiquidButton
              href="https://wa.me/5511991549130"
              target="_blank"
              rel="noopener noreferrer"
              size="xxl"
              className="inline-flex items-center gap-2"
            >
              <span>Fale com nosso Diretor</span>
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
        </div>
      </div>

      {/* Scroll Indicator Melhorado */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: DURATIONS.slow }}
      >
        <motion.div
          className="w-6 h-10 border-2 silver-border rounded-full flex justify-center cursor-pointer hover:border-silver-light transition-colors"
          whileHover={{ scale: 1.1 }}
        >
          <motion.div
            className="w-1.5 h-1.5 bg-silver rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
        
        {/* Texto "Scroll" abaixo do indicador */}
        <motion.p
          className="text-xs text-silver mt-2 tracking-widest uppercase"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          Scroll
        </motion.p>
      </motion.div>

      {/* Elementos Decorativos com silver */}
      <motion.div
        className="absolute top-20 right-10 w-2 h-2 bg-silver rounded-full opacity-30 silver-glow z-[3]"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-40 left-10 w-3 h-3 bg-silver rounded-full opacity-30 silver-glow z-[3]"
        animate={{
          scale: [1, 1.8, 1],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />
      <motion.div
        className="absolute top-1/2 right-1/4 w-2 h-2 bg-silver-light rounded-full opacity-40 z-[3]"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
      />
    </section>
  )
}

