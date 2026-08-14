import { SkillInfo } from '../../Constant'
import Tilt from 'react-parallax-tilt'

function Skills() {
  return (
    <section id='skills'>
      {/* Section Title */}
      <div className="text-center mb-14">
        <h3 className="font-extrabold text-3xl md:text-4xl text-white tracking-wider">SKILLS</h3>
        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-3 rounded-full" />
        <p className="text-gray-400 mt-5 text-sm md:text-lg font-semibold max-w-2xl mx-auto leading-7">A collection of my technical skills and expertise, developed through various projects and hands-on experience.</p>
      </div>

      {/* Skills Categories */}
      <div className="w-full px-5 sm:px-8 md:px-[8vw] lg:px-[12vw] grid grid-cols-1 md:grid-cols-2 gap-8">
        {SkillInfo.map((category, index) => (
          <Tilt key={index} tiltMaxAngleX={8} tiltMaxAngleY={8} perspective={1000} scale={1.02} transitionSpeed={1200} className="w-full">
            <div className="group relative w-full h-full rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 overflow-hidden transition-all duration-500 hover:border-[#8245ec]/50 hover:shadow-[0_0_35px_rgba(130,69,236,0.20)]">
              
              {/* Glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#8245ec]/10 rounded-full blur-3xl group-hover:bg-[#8245ec]/20 transition-all duration-500" />

              {/* Category Header */}
              <div className="relative flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#8245ec]/10 border border-[#8245ec]/30 text-[#a875ff] font-bold">
                  {index + 1}
                </div>

                <div>
                  <h4 className="text-xl font-bold text-white">{category.title}</h4>
                  <div className="w-10 h-[2px] bg-[#8245ec] mt-1 rounded-full" />
                </div>
              </div>

              {/* Skills */}
              <div className="relative flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="group/skill flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-2 cursor-default transition-all duration-300 hover:border-[#8245ec]/60 hover:bg-[#8245ec]/10 hover:-translate-y-1 hover:shadow-[0_5px_20px_rgba(130,69,236,0.15)]">
                    {/* Logo */}
                    <img src={skill.logo} alt={`${skill.name} logo`} className="w-7 h-7 object-contain rounded-lg transition-transform duration-300 group-hover/skill:scale-110" />

                    {/* Name */}
                    <span className="text-sm text-gray-300 font-medium group-hover/skill:text-white transition-colors">{skill.name}</span>
                  </div>
                ))}
              </div>

            </div>
          </Tilt>
        ))}
      </div>
    </section>
  )
}

export default Skills
