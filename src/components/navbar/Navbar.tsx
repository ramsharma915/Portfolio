import { useEffect, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

interface Menuitemprop {
  id: string
  label: string
}

function Navbar() {
  const [isopen, setopen] = useState(false)
  const [isActive, setActive] = useState('')
  const [isscroll, setscroll] = useState(false)

  const menuItems: Menuitemprop[] = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ]

  useEffect(() => {
    const scrollhandler = () => {
      setscroll(window.scrollY > 50)

      menuItems.forEach((item) => {
        const section = document.getElementById(item.id)

        if (section) {
          const top = section.offsetTop - 120
          const bottom = top + section.offsetHeight

          if (window.scrollY >= top && window.scrollY < bottom) {
            setActive(item.id)
          }
        }
      })
    }

    window.addEventListener('scroll', scrollhandler)
    scrollhandler()

    return () => {
      window.removeEventListener('scroll', scrollhandler)
    }
  }, [])

  const navHandler = (itemId: string) => {
    setActive(itemId)
    setopen(false)

    const section = document.getElementById(itemId)

    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }

  return (
    <nav className={`fixed top-0 left-0 z-50 w-full max-w-full transition-all duration-300 px-4 sm:px-6 md:px-8 lg:px-[10vw] ${isscroll ? 'bg-[#050414]/80 backdrop-blur-lg shadow-lg' : 'bg-[#050414]/20 backdrop-blur-sm'}`}>

      {/* ================= NAVBAR ================= */}

      <div className="w-full h-16 flex items-center justify-between min-w-0">

        {/* ================= LOGO ================= */}

        <button onClick={() => navHandler('about')} className="shrink-0 text-lg sm:text-xl font-bold cursor-pointer whitespace-nowrap">
          <span className="text-blue-500">&lt;</span>
          <span className="text-white">Ram</span>
          <span className="text-blue-500">/</span>
          <span className="text-white">Sharma</span>
          <span className="text-blue-500">&gt;</span>
        </button>

        {/* ================= DESKTOP MENU ================= */}

        <ul className="hidden md:flex items-center justify-center gap-5 lg:gap-7 text-gray-300">

          {menuItems.map((item) => (
            <li key={item.id}>

              <button onClick={() => navHandler(item.id)} className={`relative py-2 text-sm lg:text-base font-medium transition-colors duration-300 hover:text-[#8245ec] ${isActive === item.id ? 'text-[#8245ec]' : 'text-gray-300'} after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#8245ec] after:rounded-full after:transition-all after:duration-300 ${isActive === item.id ? 'after:w-full' : 'after:w-0 hover:after:w-full'}`}>
                {item.label}
              </button>

            </li>
          ))}

        </ul>

        {/* ================= SOCIAL ICONS ================= */}

        <div className="hidden md:flex items-center gap-4 shrink-0">

          <a href="https://github.com/ramsharma915" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-gray-300 hover:text-[#8245ec] hover:-translate-y-1 transition-all duration-300">
            <FaGithub size={23} />
          </a>

          <a href="https://www.linkedin.com/in/ram-sharma-2b21093b2/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-300 hover:text-[#8245ec] hover:-translate-y-1 transition-all duration-300">
            <FaLinkedin size={23} />
          </a>

        </div>

        {/* ================= MOBILE BUTTON ================= */}

        <button type="button" aria-label={isopen ? 'Close menu' : 'Open menu'} onClick={() => setopen(!isopen)} className="md:hidden shrink-0 w-10 h-10 flex items-center justify-center rounded-lg text-[#8245ec] bg-white/5 border border-white/10 hover:bg-[#8245ec]/10 transition-all duration-300">
          {isopen ? <FiX size={27} /> : <FiMenu size={27} />}
        </button>

      </div>

      {/* ================= MOBILE MENU ================= */}

      {isopen && (
        <div className="md:hidden w-full max-w-full pb-4">

          <div className="w-full rounded-2xl border border-white/10 bg-[#100a29]/95 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.4)] overflow-hidden">

            {/* Menu */}

            <ul className="flex flex-col py-2">

              {menuItems.map((item) => (
                <li key={item.id}>

                  <button onClick={() => navHandler(item.id)} className={`w-full px-5 py-3.5 text-left text-sm font-medium transition-all duration-300 ${isActive === item.id ? 'text-[#8245ec] bg-[#8245ec]/10' : 'text-gray-300 hover:text-[#8245ec] hover:bg-white/5'}`}>
                    {item.label}
                  </button>

                </li>
              ))}

            </ul>

            {/* Mobile Social */}

            <div className="border-t border-white/10 flex items-center justify-center gap-6 py-4">

              <a href="https://github.com/ramsharma915" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-gray-300 hover:text-[#8245ec] transition">
                <FaGithub size={23} />
              </a>

              <a href="https://www.linkedin.com/in/ram-sharma-2b21093b2/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-300 hover:text-[#8245ec] transition">
                <FaLinkedin size={23} />
              </a>

            </div>

          </div>

        </div>
      )}

    </nav>
  )
}

export default Navbar
