import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Sejour from './pages/Sejour.jsx'
import Adresses from './pages/Adresses.jsx'
import Services from './pages/Services.jsx'
import Histoire from './pages/Histoire.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sejour" element={<Sejour />} />
        <Route path="/adresses" element={<Adresses />} />
        <Route path="/services" element={<Services />} />
        <Route path="/histoire" element={<Histoire />} />
      </Routes>
    </BrowserRouter>
  )
}
