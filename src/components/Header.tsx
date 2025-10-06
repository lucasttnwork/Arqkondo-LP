import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { DURATIONS, EASINGS, STAGGER } from '../lib/animations'

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)

      // Detectar seção ativa
      const sections = ['home', 'servicos', 'incorporadoras', 'condominios', 'sobre', 'contato']
      const current = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Serviços', href: '#servicos', id: 'servicos' },
    { label: 'Incorporadoras', href: '#incorporadoras', id: 'incorporadoras' },
    { label: 'Condomínios', href: '#condominios', id: 'condominios' },
    { label: 'Sobre nós', href: '#sobre', id: 'sobre' },
    { label: 'Entre em Contato', href: '#contato', id: 'contato' },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: DURATIONS.medium, ease: EASINGS.easeOutQuart }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'glass silver-border shadow-lg shadow-silver/10'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo com Animação */}
          <motion.a
            href="#home"
            className="text-2xl font-bold text-silver-light relative group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Kabbani
            
            {/* Underline animado com silver glow */}
            <motion.div
              className="absolute -bottom-1 left-0 h-0.5 bg-silver silver-glow"
              initial={{ width: 0 }}
              whileHover={{ width: '100%' }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              
              return (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className="relative px-4 py-2 text-gray-300 hover:text-silver-light transition-colors font-medium group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                  
                  {/* Active Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-silver silver-glow"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  
                  {/* Hover Indicator */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-silver-dark"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: isActive ? 0 : 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </motion.a>
              )
            })}
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-silver hover:text-silver-light relative"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Navigation com Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: DURATIONS.normal, ease: EASINGS.easeInOutQuart }}
              className="lg:hidden overflow-hidden border-t silver-border"
            >
              <motion.div
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: STAGGER.fast,
                      delayChildren: 0.1,
                    },
                  },
                }}
                className="py-4 glass"
              >
                {navItems.map((item) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: {
                          duration: DURATIONS.normal,
                          ease: EASINGS.easeOutQuart,
                        },
                      },
                    }}
                    className={`block py-3 px-4 text-gray-300 hover:text-silver-light hover:bg-white/10 transition-all font-medium rounded-lg mx-2 ${
                      activeSection === item.id ? 'bg-white/10 text-silver-light silver-border' : ''
                    }`}
                  >
                    {item.label}
                  </motion.a>
                ))}
              </motion.div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      {/* Backdrop Overlay para Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATIONS.fast }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm -z-10 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </motion.header>
  )
}

