import React from 'react';
import './Header.css';
import { motion } from 'framer-motion';

function Header() {
  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5 }
    })
  };

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'Shop', href: '#shop' },
    { name: 'Collections', href: '#collections' },
    { name: 'About', href: '#about' },
    { name: 'Features', href: '#features' },
    { name: 'Contact', href: '#contact' },
    { name: 'Login', href: '#login' },
    { name: 'Sign Up', href: '#signup', className: 'signup' }
  ];

  return (
    <motion.header className="header"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}>
      <div className="logo">FurniCraft</div>
      <nav className="nav-links">
        {links.map((link, i) => (
          <motion.a
            key={link.name}
            href={link.href}
            className={link.className || ''}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={navVariants}
          >
            {link.name}
          </motion.a>
        ))}
      </nav>
    </motion.header>
  );
}

export default Header;