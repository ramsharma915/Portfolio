import { useEffect, useState } from 'react'
import { Projects } from '../../Constant'
import { GiCrossedAxes } from 'react-icons/gi'
import ProCard from './ProCard'

function Project() {
  const [Click, setClick] = useState<null | string>(null)

  // Background scrolling lock
  useEffect(() => {
    document.body.style.overflow = Click ? 'hidden' : 'auto'

    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [Click])

  return (
    <section id="projects" className="w-full max-w-full overflow-hidden py-24 px-5 sm:px-8 md:px-[8vw] lg:px-[12vw]">

      {/* ================= SECTION TITLE ================= */}

      <div className="text-center mb-14">

        <h3 className="font-extrabold text-3xl md:text-4xl text-white tracking-wider">
          PROJECTS
        </h3>

        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-3 rounded-full" />

        <p className="text-gray-400 mt-5 text-sm md:text-lg font-medium max-w-2xl mx-auto leading-7">
          A showcase of projects I have worked on, highlighting my skills and experience with various technologies.
        </p>

      </div>

      {/* ================= PROJECTS GRID ================= */}

      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-7">

        {Projects.map((card, index) => (

          <div key={card.id} onClick={() => setClick(card.title)} className="group relative min-h-[330px] cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#8245ec]/60 hover:shadow-[0_0_35px_rgba(130,69,236,0.20)]">

            {/* Background Glow */}

            <div className="absolute -top-24 -right-24 w-52 h-52 rounded-full bg-[#8245ec]/10 blur-3xl group-hover:bg-[#8245ec]/20 transition-all duration-500" />

            <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-blue-600/5 blur-3xl" />

            {/* ================= CARD CONTENT ================= */}

            <div className="relative z-10 flex flex-col h-full">

              {/* Top */}

              <div className="flex justify-between items-start mb-6">

                <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#8245ec]/10 border border-[#8245ec]/30 text-[#a875ff] font-bold">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <span className="text-xs text-gray-500 border border-white/10 rounded-full px-3 py-1 group-hover:text-purple-300 group-hover:border-purple-500/30 transition">
                  VIEW PROJECT →
                </span>

              </div>

              {/* Title */}

              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors duration-300">
                {card.title}
              </h2>

              {/* Description */}

              <p className="text-gray-400 text-sm md:text-base leading-7 line-clamp-4 mb-6">
                {card.description}
              </p>

              {/* Tags */}

              <div className="flex flex-wrap gap-2 mt-auto">

                {card.tags.map((tag, i) => (

                  <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-300 bg-white/5 border border-white/10 group-hover:border-purple-500/30 group-hover:text-purple-300 transition-all duration-300">
                    {tag}
                  </span>

                ))}

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* ================= PROJECT MODAL ================= */}

      {Click && (

        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md" onClick={() => setClick(null)}>

          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-purple-500/30 bg-[#12082d] shadow-[0_0_60px_rgba(130,69,236,0.25)] p-6 md:p-8 animate-[fadeIn_0.25s_ease-out]" onClick={(e) => e.stopPropagation()}>

            {/* ================= CLOSE BUTTON ================= */}

            <button onClick={() => setClick(null)} aria-label="Close project" className="absolute top-5 right-5 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-300 hover:bg-red-500/10 hover:border-red-500/40 hover:text-red-400 transition-all duration-300 hover:rotate-90">
              <GiCrossedAxes size={20} />
            </button>

            {/* ================= SELECTED PROJECT ================= */}

            {Projects.map((card) =>
              card.title === Click ? (
                <ProCard key={card.id} card={card} />
              ) : null
            )}

          </div>

        </div>

      )}

    </section>
  )
}

export default Project
