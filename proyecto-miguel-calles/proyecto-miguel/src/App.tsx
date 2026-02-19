import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.tsx'
import LoginPage from './pages/LoginPage.tsx'
import ListaPreguntasPage from './pages/Questions/ListaPreguntasPage.tsx'
import PreguntaFormPage from './pages/Questions/PreguntaFormPage.tsx'
import TestStartPage from './pages/Tests/TestStartPage.tsx'
import TestRunPage from './pages/Tests/TestRunPage.tsx'
import TestResultPage from './pages/Tests/TestResultPage.tsx'
import Navbar from './components/Navbar'

function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/questions" element={<ListaPreguntasPage />} />
        <Route path="/questions/new" element={<PreguntaFormPage />} />
        <Route path="/tests" element={<TestStartPage />} />
        <Route path="/tests/run" element={<TestRunPage />} />
        <Route path="/tests/result" element={<TestResultPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App