import React from 'react';
import { FaLinkedin, FaGithub, FaWhatsapp } from 'react-icons/fa'; // Importando ícones

const Footer = () => {
  const links = [
    ['https://www.linkedin.com/in/marcos-eleandro-pedroso-008b78270/', 'LinkedIn', <FaLinkedin />],
    ['https://github.com/akihikoakayaba009', 'GitHub', <FaGithub />],
    ['https://wa.me/54996073269', 'WhatsApp', <FaWhatsapp />],
  ];

  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-links" aria-label="Redes sociais">
          {links.map(([href, label, icon]) => (
            <a key={label} className="footer-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>
              {icon}
            </a>
          ))}
        </div>
        <p className="footer-text">&copy; {new Date().getFullYear()} Marcos Pedroso</p>
      </div>
    </footer>
  );
};
export default Footer;
