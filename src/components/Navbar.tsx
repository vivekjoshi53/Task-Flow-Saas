import { useState, useEffect } from 'react';
import { Layers, Sun, Moon, ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (mode: boolean) => void;
}

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container container">
        <a href="#" className="navbar-logo">
          <div className="logo-icon-wrapper">
            <Layers className="logo-icon" />
          </div>
          <span>TaskFlow</span>
        </a>

        {/* Desktop Menu */}
        <div className="navbar-links">
          <a href="#features" className="nav-link">Features</a>
          <a href="#demo" className="nav-link">Interactive Demo</a>
          <a href="#metrics" className="nav-link">Impact</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#faq" className="nav-link">FAQ</a>
        </div>

        <div className="navbar-actions">
          <button 
            className="theme-toggle-btn" 
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <a href="#pricing" className="btn btn-secondary btn-nav-cta">
            Login
          </a>
          <a href="#demo" className="btn btn-primary btn-nav-cta">
            Get Started <ArrowRight size={16} />
          </a>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#demo" onClick={() => setMobileMenuOpen(false)}>Interactive Demo</a>
          <a href="#metrics" onClick={() => setMobileMenuOpen(false)}>Impact</a>
          <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
          <div className="mobile-menu-divider"></div>
          <div className="mobile-menu-actions">
            <button 
              className="theme-toggle-btn" 
              onClick={() => { setDarkMode(!darkMode); setMobileMenuOpen(false); }}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />} Toggle Theme
            </button>
            <a href="#pricing" className="btn btn-secondary" onClick={() => setMobileMenuOpen(false)}>
              Login
            </a>
            <a href="#demo" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>
              Get Started <ArrowRight size={16} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
