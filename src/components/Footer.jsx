import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="blog-footer">
      <hr className="footer-divider" />
      <p className="footer-note">
        Built with React & Vite • Crafted with passion for mechanical keyboards
      </p>
    </footer>
  );
}

export default Footer;
