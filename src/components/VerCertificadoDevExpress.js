import React from 'react';
import { FaFileDownload } from 'react-icons/fa';

const CertificadoDevExpress = () => {
  return (
    <section id="CertificadoDevExpress" className="document-section">
      <h2 className="document-title">Certificado DevExpress</h2>
      <p className="document-description">Visualize ou baixe o certificado.</p>
      <div className="document-card">
        <iframe
          src="/controladores_dev_express.pdf"
          className="document-viewer"
          title="Visualizar Certificado"
        />
        <a
          href="/controladores_dev_express.pdf"
          download="controladores_dev_express.pdf"
          className="button document-action"
        >
          <FaFileDownload /> Baixar certificado
        </a>
      </div>
    </section>
  );
};
export default CertificadoDevExpress;
