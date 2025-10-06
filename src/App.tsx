import { useEffect } from 'react'
import { ThemeProvider } from 'next-themes'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { CTASection } from './components/CTASection'
import { About } from './components/About'
import { Footer } from './components/Footer'
import { Background3D } from './components/Background3D'
import { ScrollProgressBar } from './components/ScrollProgressBar'
import { BackToTop } from './components/BackToTop'
import { SimpleParticles } from './components/ParticleBackground'

function App() {
  // Smooth scroll nativo do CSS
  useEffect(() => {
    // Adicionar scroll suave nativo via CSS
    document.documentElement.style.scrollBehavior = 'smooth';
    
    console.log('✅ Scroll suave nativo ativado');
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <div className="relative min-h-screen">
        {/* Scroll Progress Bar */}
        <ScrollProgressBar />
        
        {/* Partículas decorativas */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <SimpleParticles count={25} />
        </div>
        
        {/* Background 3D */}
        <Background3D />
        
        {/* Header */}
        <Header />
        
        {/* Main Content */}
        <main>
          <Hero />
          <Services />
          <CTASection />
          <About />
        </main>
        
        {/* Footer */}
        <Footer />
        
        {/* Back to Top Button */}
        <BackToTop />
      </div>
    </ThemeProvider>
  )
}

export default App

