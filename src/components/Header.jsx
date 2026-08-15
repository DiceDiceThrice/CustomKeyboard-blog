import React from 'react';

function Header() {
  return (
    <header className="blog-header">
      <div className="header-badge">Integrative Programming 2 Activity</div>
      <h1 className="blog-title">Custom Keyboard Blog</h1>
      <p className="blog-subtitle">
        An IT student's journey into custom mechanical keyboards, switch modding, and late-night coding setups.
      </p>
      <div className="author-bio-card">
        <div className="avatar">FG</div>
        <div className="author-info">
          <strong>Filbert Gonzales</strong>
          <span>IT Major • Keyboard Enthusiast</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
