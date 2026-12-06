import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Home from './components/home';
import Curriculo from './components/Curriculo';
import SkillsSection from './components/ProgrammingLanguages';
import Footer from './components/Footer';
import Projects from './components/Projects';
import ExperiencesAndEducation from './components/experiencias/ExperiencesAndEducation';
import CertificadoPython from './components/VerCertificadoPython';
import CertificadoDevExpress from './components/VerCertificadoDevExpress';
import AndamentoFaculdade from './components/ver_andamento';
import Admin from './components/Admin';
const App = () => {
  return (
    <Router>
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/curriculo" element={<Curriculo />} />
          <Route path="/skills" element={<SkillsSection />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/experience" element={<ExperiencesAndEducation />} />
          <Route path="/Certificado_Python" element={<CertificadoPython />} />
          <Route path="/CertificadoDevExpress" element={<CertificadoDevExpress />} />
          <Route path="/Andamento_Faculdade" element={<AndamentoFaculdade />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};
export default App;
