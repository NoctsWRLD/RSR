import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import StoritvePage from './pages/StoritvePage'
import StoritevDetailPage from './pages/StoritevDetailPage'
import ActivityPage from './pages/ActivityPage'
import InformationPage from './pages/InformationPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <>
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/storitve" element={<StoritvePage />} />
        <Route path="/storitve/:id" element={<StoritevDetailPage />} />
        <Route path="/dejavnost" element={<ActivityPage />} />
        <Route path="/informacije" element={<InformationPage />} />
        <Route path="/kontakt" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
