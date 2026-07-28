import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Stars from './components/Stars'
import Sobre from './pages/Sobre'
import Objetivo from './pages/Objetivo'
import Metas from './pages/Metas'
import Roadmap from './pages/Roadmap'
import SoftSkills from './pages/SoftSkills'

export default function App() {
  return (
    <>
      <Stars />
      <Nav />
      <Routes>
        <Route path="/" element={<Sobre />} />
        <Route path="/objetivo" element={<Objetivo />} />
        <Route path="/metas" element={<Metas />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/soft-skills" element={<SoftSkills />} />
      </Routes>
      <Footer />
    </>
  )
}
