import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import StarField from './components/StarField'
import HomePage from './pages/HomePage'
import Installation from './pages/Installation'
import Docs from './pages/Docs'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <StarField />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="/docs/installation" element={<Installation />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
