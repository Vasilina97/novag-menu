import React from 'react';
import { useLocation } from 'react-router-dom';
import './Menu.css';

const Menu = () => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/', label: 'Главная' },
    { path: '/drift', label: 'Дрифт-такси' },
    { path: '/timeattack', label: 'Time Attack' },
    { path: '/forza', label: 'Forza Karting' }
  ];

  return (
    <nav className="menu">
      {menuItems.map((item) => (
        <a
          key={item.path}
          className={`menu__item ${location.pathname === item.path ? 'menu__item-active' : ''}`}
          href={item.path}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
};

export default Menu;