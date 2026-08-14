
import './App.css'
import About from './components/about/About'
import Contact from './components/contact/Contact'
import Education from './components/education/Education'
import Footer from './components/footer/Footer'
import Navbar from './components/navbar/Navbar'
import Skills from './components/skills/Skills'
import Project from './components/project/Project'
import BlurBlob from './components/BlurBlob'


function App() {

  return (
    <div className="bg-[#050414] ">
      <BlurBlob position={{ top: '35%', left: '20%' }} size={{ width: '30%', height: '35%' }} />
      <div
        className="
    absolute inset-0
    bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)]
    bg-[size:10px_20px]
    [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]
  "
      ></div>
      <div className="relative pt-14">
        <Navbar />
        <About />
        <Skills />
        <Project />
        <Education />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}

export default App
