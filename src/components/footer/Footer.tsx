import { FaGithub, FaInstagram, FaLinkedin, FaRegCopyright } from 'react-icons/fa'

interface MenuProps {
  id: string
  label: string
}

function Footer() {
  const menuItems: MenuProps[] = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ]

  const handleNav = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-[#050414] px-5 sm:px-8 md:px-[8vw] lg:px-[12vw] pt-12 pb-6">

      {/* Purple glow */}

      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-72 h-40 rounded-full bg-[#8245ec]/10 blur-[100px]" />

      {/* Main Footer */}

      <div className="relative z-10 w-full max-w-6xl mx-auto">

        {/* Top */}

        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 pb-10">

          {/* Logo */}

          <div className="text-center md:text-left">

            <button onClick={() => handleNav('about')} className="text-2xl font-bold text-white hover:text-[#a875ff] transition">
              <span className="text-[#8245ec]">&lt;</span>
              Ram Sharma
              <span className="text-[#8245ec]">/&gt;</span>
            </button>

            <p className="mt-3 max-w-xs text-gray-500 text-sm leading-6">
              MERN Stack Developer passionate about building modern, responsive, and interactive full-stack web applications using React, Node.js, Express.js, and MongoDB.
            </p>

          </div>

          {/* Navigation */}

          <div className="text-center md:text-right">

            <p className="text-xs font-semibold uppercase tracking-[3px] text-gray-500 mb-4">
              Navigation
            </p>

            <div className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-3">

              {menuItems.map((item) => (
                <button key={item.id} onClick={() => handleNav(item.id)} className="text-sm text-gray-400 hover:text-[#a875ff] transition">
                  {item.label}
                </button>
              ))}

            </div>

          </div>

        </div>

        {/* Divider */}

        <div className="w-full h-px bg-white/10" />

        {/* Bottom */}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 pt-6">

          {/* Copyright */}

          <p className="flex items-center gap-1.5 text-xs text-gray-500">
            <FaRegCopyright size={11} />
            {new Date().getFullYear()} Ram Sharma. All rights reserved.
          </p>

          {/* Social */}

          <div className="flex items-center gap-3">

            <a href="https://github.com/ramsharma915" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-gray-500 hover:text-white hover:border-[#8245ec] hover:bg-[#8245ec]/10 transition">
              <FaGithub size={16} />
            </a>

            <a href="https://www.linkedin.com/in/ram-sharma-2b21093b2/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-gray-500 hover:text-white hover:border-[#8245ec] hover:bg-[#8245ec]/10 transition">
              <FaLinkedin size={16} />
            </a>

            <a href="https://www.instagram.com/ram.sharma.910/" aria-label="Instagram" className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-gray-500 hover:text-white hover:border-[#8245ec] hover:bg-[#8245ec]/10 transition">
              <FaInstagram size={16} />
            </a>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer
