import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import GenerateContent from './pages/generateContent'
import UploadVideo from './pages/uploadVideo'
import Pricing from './pages/Pricing'
import Features from './pages/Features'
import About from './pages/About'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generate" element={<GenerateContent />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/features" element={<Features />} />
        <Route path="/about" element={<About />} />
        <Route path="/upload" element={<UploadVideo />} />
      </Routes>
      <Footer />
    </>
  )
}
