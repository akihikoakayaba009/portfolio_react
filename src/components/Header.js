import React from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
  const links = [
    ['/', 'Home'],
    ['/skills', 'Habilidades'],
    ['/curriculo', 'Currículo'],
    ['/projects', 'Projetos'],
    ['/experience', 'Experiência'],
  ];

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Navegação principal">
        <NavLink className="nav-brand" to="/">Marcos <span>Pedroso</span></NavLink>
        <ul className="nav-links">
          {links.map(([path, label]) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
export default Header;
