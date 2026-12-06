import React from 'react';
import { FaFileDownload } from 'react-icons/fa';

const CertificadoPython = () => {
  return (
    <section id="certificadoPython" className="document-section">
      <h2 className="document-title">Certificado de Python</h2>
      <p className="document-description">Visualize ou baixe o certificado.</p>
      <div className="document-card">
        <iframe
          src="/certificado_Python.pdf"
          className="document-viewer"
          title="Visualizar Certificado"
        />
        <a
          href="/certificado_Python.pdf"
          download="Certificado_Python.pdf"
          className="button document-action"
        >
          <FaFileDownload /> Baixar certificado
        </a>
      </div>
    </section>
  );
};
export default CertificadoPython;
