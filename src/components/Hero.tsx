import { ArrowRight, CheckCircle2, Users, Kanban, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        
        {/* Badge & Text Content */}
        <div className="hero-content">
          <div className="badge animated-float">
            <Sparkles size={14} className="badge-icon" /> <span>Introducing TaskFlow 2.0</span>
          </div>
          
          <h1 className="hero-title">
            Simplify Team Workflows.<br />
            <span className="text-gradient-purple-blue">Amplify Results.</span>
          </h1>
          
          <p className="hero-subtitle">
            The all-in-one productivity platform designed for modern teams. Streamline tasks, collaborate in real-time, and automate routine workflows in seconds.
          </p>
          
          <div className="hero-ctas">
            <a href="#demo" className="btn btn-primary">
              Try Interactive Demo <ArrowRight size={18} />
            </a>
            <a href="#pricing" className="btn btn-secondary">
              View Pricing plans
            </a>
          </div>

          <div className="hero-trust">
            <p>Trusted by forward-thinking teams globally</p>
            <div className="trust-logos">
              <span>★ CLOUDTECH</span>
              <span>⚡ INFUSE</span>
              <span>♦ APEX</span>
              <span>▲ VECTOR</span>
            </div>
          </div>
        </div>

        {/* Dashboard Mockup Preview */}
        <div className="hero-preview-wrapper">
          <div className="hero-preview-glow"></div>
          <div className="hero-preview-card glass-card">
            
            {/* Mock Dashboard Topbar */}
            <div className="mock-topbar">
              <div className="mock-window-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="mock-search-bar">
                <span>search team projects...</span>
              </div>
              <div className="mock-profile">
                <Users size={16} />
                <span>6 active members</span>
              </div>
            </div>

            {/* Mock Dashboard Layout */}
            <div className="mock-body">
              {/* Sidebar */}
              <div className="mock-sidebar">
                <div className="sidebar-item active">
                  <Kanban size={14} /> <span>Workspace</span>
                </div>
                <div className="sidebar-item">
                  <CheckCircle2 size={14} /> <span>Completed Tasks</span>
                </div>
                <div className="sidebar-item-divider">PROJECTS</div>
                <div className="sidebar-project-item"><span></span> Aura Landing</div>
                <div className="sidebar-project-item"><span></span> SaaS Platform</div>
                <div className="sidebar-project-item"><span></span> Marketing Campaign</div>
              </div>

              {/* Workspace Content Preview */}
              <div className="mock-main">
                <div className="mock-main-header">
                  <div>
                    <h3>Sprint Dashboard</h3>
                    <p>Current Sprint (Q2 - W10)</p>
                  </div>
                  <div className="mock-avatars">
                    <span className="avatar" style={{ backgroundColor: '#6366f1' }}>JD</span>
                    <span className="avatar" style={{ backgroundColor: '#a855f7' }}>MK</span>
                    <span className="avatar" style={{ backgroundColor: '#10b981' }}>AL</span>
                    <span className="avatar-add">+</span>
                  </div>
                </div>

                {/* Dashboard Stats */}
                <div className="mock-stats-grid">
                  <div className="mock-stat-card">
                    <span className="stat-label">Velocity</span>
                    <span className="stat-value text-gradient-purple-blue">94%</span>
                  </div>
                  <div className="mock-stat-card">
                    <span className="stat-label">Tasks Done</span>
                    <span className="stat-value">28/32</span>
                  </div>
                  <div className="mock-stat-card">
                    <span className="stat-label">Blockers</span>
                    <span className="stat-value text-gradient-pink-orange">1</span>
                  </div>
                </div>

                {/* mini-list preview */}
                <div className="mock-task-preview-list">
                  <div className="mock-task-row">
                    <CheckCircle2 size={16} className="task-check-done" />
                    <span className="task-title">Design layout system for pricing grid</span>
                    <span className="task-badge badge-completed">Done</span>
                  </div>
                  <div className="mock-task-row">
                    <div className="task-check-todo"></div>
                    <span className="task-title">Hook up interactive Stripe webhook</span>
                    <span className="task-badge badge-progress">In Progress</span>
                  </div>
                  <div className="mock-task-row">
                    <div className="task-check-todo"></div>
                    <span className="task-title">Refactor Tailwind styles to raw CSS</span>
                    <span className="task-badge badge-todo">Todo</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
