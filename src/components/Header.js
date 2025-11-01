import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-top">
          <div className="header-left">
            {/* Logo Icon */}
            <div className="logo-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          <div className="header-center">
            <h1 className="site-logo">LOGO</h1>
          </div>

          <div className="header-right">
            <div className="header-icons">
              <button aria-label="Search"><i className="fas fa-search"></i></button>
              <button aria-label="Wishlist"><i className="far fa-heart"></i></button>
              <button aria-label="Cart"><i className="fas fa-shopping-bag"></i></button>
              <button aria-label="Account"><i className="fas fa-user"></i></button>
              <div className="language-selector">
                <span>ENG</span>
                <i className="fas fa-chevron-down"></i>
              </div>
            </div>
          </div>
        </div>

        <nav className="main-nav">
          <ul>
            <li><a href="#shop">SHOP</a></li>
            <li><a href="#skills">SKILLS</a></li>
            <li><a href="#stories">STORIES</a></li>
            <li><a href="#about">ABOUT</a></li>
            <li><a href="#contact">CONTACT US</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;