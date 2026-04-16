import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Cursor from './components/Cursor'
import Nav     from './components/Nav'
import Hero    from './components/Hero'
import ResumePanel from './components/ResumePanel'
import ResumePage  from './pages/ResumePage'
import About   from './components/About'
import Work    from './components/Work'
import Skills  from './components/Skills'
import Contact from './components/Contact'
import CategoryPage from './pages/CategoryPage'

function Home() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <ResumePanel />
        <About />
        <Work />
        <Skills />
        <Contact />
      </main>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/work/3d"    element={<CategoryPage slug="3d" />} />
        <Route path="/work/games" element={<CategoryPage slug="games" />} />
        <Route path="/work/web"   element={<CategoryPage slug="web" />} />
      </Routes>
    </BrowserRouter>
  )
}
