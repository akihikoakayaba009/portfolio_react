import React from 'react';
import { FaFileDownload } from 'react-icons/fa';

const AndamentoFaculdade = () => {
  return (
    <section id="Andamento_Faculdade" className="document-section">
      <h2 className="document-title">Andamento da faculdade</h2>
      <p className="document-description">Visualize ou baixe o documento acadêmico.</p>
      <div className="document-card">
        <iframe
          src="/andamento_faculdade.pdf"
          className="document-viewer"
          title="Visualizar andamento da faculdade"
        />
        <a
          href="/andamento_faculdade.pdf"
          download="Andamento_Faculdade.pdf"
          className="button document-action"
        >
          <FaFileDownload /> Baixar documento
        </a>
      </div>
    </section>
  );
};
export default AndamentoFaculdade;
