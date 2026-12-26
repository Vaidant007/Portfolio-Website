import React, { useState } from 'react';
import './header.css';

const links = [
  { id: 'home', label: 'Home', icon: 'uil-estate' },
  { id: 'about', label: 'About', icon: 'uil-user' },
  { id: 'project', label: 'Projects', icon: 'uil-scenery' },
  { id: 'skills', label: 'Skills', icon: 'uil-briefcase' },
  { id: 'contact', label: 'Contact', icon: 'uil-message' },
];

const Header = () => {
  const [Toggle, showMenu] = useState(false);

  return (
    <header className="header">
      <nav className="nav container">
        <a href="#home" className="nav__logo">Vaidant</a>

        <div className={Toggle ? "nav__menu show-menu" : "nav__menu"}>
          <ul className="nav__list grid">
            {links.map(({ id, label, icon }) => (
              <li className="nav__item" key={id}>
                <a href={`#${id}`} className="nav__link" onClick={() => showMenu(false)}>
                  <i className={`uil ${icon} nav__icon`}></i> {label}
                </a>
              </li>
            ))}
          </ul>

          <i className="uil uil-times nav__close" onClick={() => showMenu(false)}></i>
        </div>

        <div className="nav__toggle" onClick={() => showMenu(!Toggle)}>
          <i className="uil uil-apps"></i>
        </div>
      </nav>
    </header>
  );
};

export default Header;