import { Mail, Phone } from 'lucide-react'

export const Footer = () => {
  const navSections = [
    { title: 'Home', href: '#home' },
    { title: 'Serviços', href: '#servicos' },
    { title: 'Incorporadoras', href: '#incorporadoras' },
    { title: 'Condomínios', href: '#condominios' },
    { title: 'Sobre nós', href: '#sobre' },
    { title: 'Fale Conosco', href: '#contato' },
  ]

  return (
    <footer className="bg-black text-white py-16 px-4 border-t border-gray-800">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-white">Kabbani</h3>
            <p className="text-gray-300 leading-relaxed">
              Kabbani para Incorporadoras e Condomínios: Arquitetura autoral e
              execução premium para quem quer vender mais e viver melhor.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Navegação</h4>
            <ul className="space-y-2">
              {navSections.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-gray-300 hover:text-gray-200 transition-colors duration-300 inline-block relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gradient-to-r after:from-gray-400 after:to-gray-200 after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Fale Conosco</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-300 group">
                <Mail className="w-5 h-5 text-gray-400 group-hover:text-gray-200 transition-colors duration-300" />
                <a
                  href="mailto:contato@kabbani.com.br"
                  className="hover:text-gray-200 transition-colors duration-300"
                >
                  contato@kabbani.com.br
                </a>
              </li>
              <li className="flex items-center gap-2 text-gray-300 group">
                <Phone className="w-5 h-5 text-gray-400 group-hover:text-gray-200 transition-colors duration-300" />
                <a
                  href="tel:+5511991549130"
                  className="hover:text-gray-200 transition-colors duration-300"
                >
                  +55 (11) 99154-9130
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400">
            Todos os direitos reservados © {new Date().getFullYear()}{' '}
            <span className="text-gray-200 font-semibold">Kabbani</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

