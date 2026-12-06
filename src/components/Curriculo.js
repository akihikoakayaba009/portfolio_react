import React from 'react';
import { FaFileDownload } from 'react-icons/fa';

const Curriculo = () => {
  return (
    <section id="curriculo" className="document-section">
      <h2 className="document-title">Currículo</h2>
      <p className="document-description">Visualize ou baixe meu currículo em PDF.</p>
      <div className="document-card">
        <iframe 
          src="/marcoscurriculo.PDF" 
          className="document-viewer"
          title="Visualizar Currículo" 
        />
        <a 
          href="/marcoscurriculo.pdf" 
          download="Marcos_Curriculo.pdf" 
          className="button document-action"
        >
          <FaFileDownload /> Baixar currículo
        </a>
      </div>
    </section>
  );
};
export default Curriculo;
