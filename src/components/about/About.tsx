import { TypeAnimation } from 'react-type-animation'
import Tilt from 'react-parallax-tilt'
import { FiDownload, FiArrowDown } from 'react-icons/fi'
import ProfileImg from '../../assets/ram_sharma_Professional.png'

function About() {
  return (
    <section id="about" className="relative w-full min-h-screen overflow-hidden flex items-center px-5 sm:px-8 md:px-[8vw] lg:px-[12vw] pt-28 pb-16 font-sans">

      {/* Background Glow */}
      <div className="pointer-events-none absolute top-10 left-[-120px] w-72 h-72 rounded-full bg-[#8245ec]/10 blur-[100px]" />

      <div className="pointer-events-none absolute right-[-100px] bottom-10 w-72 h-72 rounded-full bg-blue-600/10 blur-[100px]" />

      {/* Main */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* Left Side */}
        <div className="order-2 lg:order-1 text-center lg:text-left">

          {/* Small Intro */}
          <div className="flex items-center justify-center lg:justify-start gap-2 mb-5">
            <span className="w-8 h-[2px] bg-[#8245ec]" />
            <span className="text-[#a875ff] text-sm font-semibold tracking-widest uppercase">Welcome to my portfolio</span>
          </div>

          {/* Greeting */}
          <p className="text-gray-400 text-lg sm:text-xl font-medium">
            Hi, I am
          </p>

          {/* Name */}
          <h1 className="mt-2 text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-none">
            <span className="text-white">Ram</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8245ec] via-[#b84dff] to-blue-500"> Sharma</span>
          </h1>

          {/* Typing */}
          <div className="mt-6 flex items-center justify-center lg:justify-start gap-2 text-lg sm:text-xl md:text-2xl font-semibold">
            <span className="text-gray-400">I'm a</span>
            <TypeAnimation sequence={['MERN Developer', 1200, 'Frontend Developer', 1200,'Backend Developer', 1200, 'React Developer', 1200,'Node Developer', 1200,]} speed={50} repeat={Infinity} className="text-[#a875ff]" />
          </div>

          {/* Description */}
          <p className="max-w-2xl mx-auto lg:mx-0 mt-7 text-gray-400 text-sm sm:text-base leading-7">
          I'm a MERN Stack Developer passionate about building responsive, interactive, and user-friendly web applications. I enjoy turning ideas into modern digital experiences using MongoDB, Express.js, React.js, and Node.js, focusing on clean code, scalable solutions, and seamless user experiences'
          </p>

          {/* Skills */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-2 mt-6">
            {['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Redux Toolkit', 'Git', 'GitHub'].map((skill) => (
              <span key={skill} className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-gray-400 text-xs hover:border-[#8245ec]/50 hover:text-[#b084ff] transition">
                {skill}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8">
            <a href="https://drive.google.com/file/d/1rw7vEHLeg-CS2i3H-4RCyfrNTUe_5Dp-/view?usp=drive_link" download className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#8245ec] to-[#5d32c8] text-white font-semibold text-sm shadow-[0_0_20px_rgba(130,69,236,0.2)] hover:shadow-[0_0_30px_rgba(130,69,236,0.4)] hover:-translate-y-1 transition-all">
              <FiDownload size={17} />
              Download CV
            </a>

            <a href="#contact" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/15 bg-white/[0.03] text-gray-300 font-semibold text-sm hover:border-[#8245ec] hover:text-white hover:bg-[#8245ec]/10 transition-all">
              Let's Talk
              <FiArrowDown size={16} />
            </a>
          </div>

        </div>

        {/* Right Side */}
        <div className="order-1 lg:order-2 flex justify-center items-center">

          <div className="relative">

            {/* Outer Glow */}
            <div className="absolute inset-0 rounded-full bg-[#8245ec]/20 blur-[70px] scale-75" />

            {/* Decorative Ring */}
            <div className="absolute -inset-5 sm:-inset-7 rounded-full border border-[#8245ec]/20 animate-[spin_15s_linear_infinite]" />

            {/* Second Ring */}
            <div className="absolute -inset-10 sm:-inset-12 rounded-full border border-dashed border-white/10" />

            {/* Image */}
            <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} perspective={1000} transitionSpeed={1000} scale={1.03}>
              <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-br from-[#8245ec] via-[#b84dff] to-blue-600 shadow-[0_0_50px_rgba(130,69,236,0.25)]">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#080611] bg-[#080611]">
                  <img src={ProfileImg} alt="Ram Sharma" className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </Tilt>

            {/* Available Badge */}
            <div className="absolute -bottom-4 -left-5 sm:-left-8 px-4 py-2 rounded-xl border border-white/10 bg-[#0d091c]/90 backdrop-blur-md shadow-xl">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
                <span className="text-gray-300 text-xs font-medium">Available for work</span>
              </div>
            </div>

            {/* Tech Badge */}
            <div className="absolute -top-3 -right-4 sm:-right-8 px-4 py-2 rounded-xl border border-[#8245ec]/20 bg-[#0d091c]/90 backdrop-blur-md">
              <span className="text-[#a875ff] text-xs font-semibold">MERN 🍃</span>
            </div>

          </div>

        </div>

      </div>

      {/* Scroll Indicator */}
      <a href="#skills" className="absolute bottom-7 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-gray-500 hover:text-[#a875ff] transition">
        <span className="text-[10px] tracking-[3px] uppercase">Scroll</span>
        <span className="w-[1px] h-8 bg-gradient-to-b from-[#8245ec] to-transparent" />
      </a>

    </section>
  )
}

export default About
