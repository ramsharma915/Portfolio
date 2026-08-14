import { education } from '../../Constant'

function Education() {
  return (
    <section id="education" className="relative w-full max-w-full overflow-hidden py-24 px-5 sm:px-8 md:px-[8vw] lg:px-[12vw]">

      {/* ================= TITLE ================= */}

      <div className="text-center mb-16">
        <p className="text-[#9b6cff] text-sm font-semibold tracking-[4px] mb-3">
          MY JOURNEY
        </p>

        <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
          EDUCATION
        </h2>

        <div className="w-28 h-1 bg-[#8245ec] rounded-full mx-auto mt-4" />

        <p className="max-w-2xl mx-auto text-gray-400 mt-5 text-sm sm:text-base leading-7">
          My education has been a journey of learning and development. Here are the details of my academic background.
        </p>
      </div>

      {/* ================= TIMELINE ================= */}

      <div className="relative w-full max-w-6xl mx-auto">

        {/* Center line - desktop */}

        <div className="absolute hidden md:block left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#8245ec] via-[#8245ec]/60 to-transparent" />

        {/* Mobile line */}

        <div className="absolute md:hidden left-[19px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#8245ec] via-[#8245ec]/60 to-transparent" />

        {/* ================= ITEMS ================= */}

        <div className="space-y-14 md:space-y-20">

          {education.map((item, index) => {

            const isLeft = index % 2 === 0

            return (
              <div key={item.id} className="relative w-full md:grid md:grid-cols-2 md:gap-14 items-center">

                {/* ================= DOT ================= */}

                <div className="absolute left-[19px] md:left-1/2 top-8 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-20 w-10 h-10 md:w-14 md:h-14 rounded-full p-1 bg-[#090612] border-2 border-[#8245ec] shadow-[0_0_25px_rgba(130,69,236,0.45)]">

                  <div className="w-full h-full rounded-full overflow-hidden bg-white">
                    <img src={item.img} alt={item.board} className="w-full h-full object-contain" />
                  </div>

                </div>

                {/* ================= CARD ================= */}

                <div className={`w-full pl-16 md:pl-0 ${isLeft ? 'md:col-start-1 md:pr-0' : 'md:col-start-2 md:pl-0'}`}>

                  <div className="w-full rounded-2xl border border-white/10 bg-[#0d0a1b] p-5 sm:p-6 shadow-[0_0_25px_rgba(130,69,236,0.08)] transition-all duration-300 hover:border-[#8245ec]/40 hover:shadow-[0_0_30px_rgba(130,69,236,0.15)] hover:-translate-y-1">

                    {/* Header */}

                    <div className="flex items-center gap-4">

                      <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl bg-white p-1 overflow-hidden">
                        <img src={item.img} alt={item.board} className="w-full h-full object-contain" />
                      </div>

                      <div className="min-w-0">

                        <h3 className="text-white font-bold text-base sm:text-xl leading-tight">
                          {item.degree}
                        </h3>

                        <p className="text-[#a875ff] text-sm font-semibold mt-1">
                          {item.board}
                        </p>

                        <p className="text-gray-500 text-xs mt-1">
                          {item.date}
                        </p>

                      </div>

                    </div>

                    {/* Grade */}

                    <div className="mt-5">

                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#8245ec]/30 bg-[#8245ec]/10 text-gray-400 text-xs font-medium">
                        Grade

                        <span className="text-[#b084ff] font-bold">
                          {item.grade}
                        </span>
                      </span>

                    </div>

                    {/* Description */}

                    <p className="text-gray-400 text-sm leading-7 mt-5">
                      {item.desc}
                    </p>

                    {/* Bottom label */}

                    <div className="mt-5 pt-4 border-t border-white/10 text-gray-600 text-xs tracking-widest uppercase">
                      Academic Journey
                    </div>

                  </div>

                </div>

              </div>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default Education
