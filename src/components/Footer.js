import React from 'react';

function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer" id="app-footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <span>K</span>oshika Singh
        </div>
        
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} Koshika Singh. Built with passion &amp; React.
        </p>

        <button 
          onClick={handleScrollToTop} 
          className="back-to-top-btn"
          aria-label="Scroll back to top"
          id="back-to-top-button"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
        </button>
      </div>
    </footer>
  );
}

export default Footer;
