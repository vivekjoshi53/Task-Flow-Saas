import { useState } from 'react';
import { Layers, Send, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
      setEmail('');

      // Confetti pop
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#6366f1', '#a855f7'],
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#6366f1', '#a855f7'],
      });
    }, 1000);
  };

  return (
    <footer className="footer-section">
      <div className="container">
        
        {/* Top Grid */}
        <div className="footer-top-grid">
          
          {/* Brand Info */}
          <div className="footer-brand-info">
            <a href="#" className="footer-logo">
              <div className="logo-icon-wrapper">
                <Layers className="logo-icon" />
              </div>
              <span>TaskFlow</span>
            </a>
            <p className="footer-desc">
              The modern workspace hub for engineering, design, and product management. Simplify tasks, collaborate in real time, and scale with security.
            </p>
            <div className="footer-social-links">
              <a href="#" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" aria-label="Github">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
              <a href="#" aria-label="Linkedin">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="footer-links-column">
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#demo">Live Demo</a>
            <a href="#pricing">Pricing Plans</a>
            <a href="#">Roadmap</a>
            <a href="#">Security Center</a>
          </div>

          {/* Links Column 2 */}
          <div className="footer-links-column">
            <h4>Resources</h4>
            <a href="#">Help Center</a>
            <a href="#">Documentation</a>
            <a href="#">API Reference</a>
            <a href="#">System Status</a>
            <a href="#">Community Forum</a>
          </div>

          {/* Newsletter Section */}
          <div className="footer-newsletter">
            <h4>Stay Updated</h4>
            <p>Get tips on optimizing sprint velocity and workflow automations weekly.</p>

            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="newsletter-form">
                <input 
                  type="email" 
                  placeholder="enter your email..." 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  disabled={isSubmitting}
                />
                <button type="submit" className="newsletter-btn" aria-label="Subscribe" disabled={isSubmitting}>
                  <Send size={14} />
                </button>
              </form>
            ) : (
              <div className="newsletter-success">
                <Sparkles size={14} className="text-gradient-purple-blue" />
                <span>Subscribed! Check your inbox.</span>
              </div>
            )}
          </div>

        </div>

        <div className="footer-divider"></div>

        {/* Bottom Rights */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} TaskFlow Technologies Inc. All rights reserved.</p>
          <div className="footer-legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie settings</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
