import React from 'react';
import { Link } from 'react-router-dom';
import Type from './Type';

const About = () => {
  return (
    <section id="about" className="hero-section">
      <div className="hero-content">
        <p className="hero-kicker">Desenvolvedor de software</p>
        <h1 className="hero-title">
          Marcos<br />
          <span className="hero-name">Pedroso.</span>
        </h1>
        <div className="hero-type" aria-label="Especialidades">
          <Type />
        </div>
        <div className="hero-actions">
          <Link className="button" to="/projects">Ver projetos</Link>
          <Link className="button button-secondary" to="/curriculo">Meu currículo</Link>
        </div>
      </div>
    </section>
  );
};
export default About;
