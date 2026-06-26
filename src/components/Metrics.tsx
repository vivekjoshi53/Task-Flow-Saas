import { TrendingUp, Award, Clock, Activity } from 'lucide-react';

export default function Metrics() {
  const metricsList = [
    {
      icon: <TrendingUp className="metric-icon text-gradient-purple-blue" />,
      value: '147%',
      label: 'Sprint Velocity Increase',
      sub: 'Measured across 2,000+ teams',
    },
    {
      icon: <Clock className="metric-icon text-gradient-pink-orange" />,
      value: '14 hrs',
      label: 'Saved Weekly Per Employee',
      sub: 'Through custom workflow triggers',
    },
    {
      icon: <Activity className="metric-icon" style={{ color: 'var(--accent-indigo)' }} />,
      value: '280k+',
      label: 'Daily Completed Tasks',
      sub: 'Fast, secure execution pipelines',
    },
    {
      icon: <Award className="metric-icon" style={{ color: 'var(--accent-emerald)' }} />,
      value: '99.99%',
      label: 'Platform Uptime SLA',
      sub: 'Enterprise-grade reliability',
    },
  ];

  return (
    <section id="metrics" className="metrics-section">
      <div className="ambient-emerald"></div>
      <div className="container">
        
        <div className="metrics-grid-layout">
          {/* Text Content */}
          <div className="metrics-text-content">
            <span className="badge">PRODUCTIVITY METRICS</span>
            <h2>Proven to Boost Team Performance</h2>
            <p>
              By automating manual handoffs and clarifying task ownership, TaskFlow eliminates administrative overhead. Your team spends less time in meetings and more time building.
            </p>

            <div className="metrics-cards-grid">
              {metricsList.map((metric, i) => (
                <div key={i} className="metric-card glass-card">
                  <div className="metric-header">
                    {metric.icon}
                    <span className="metric-value">{metric.value}</span>
                  </div>
                  <h4 className="metric-label">{metric.label}</h4>
                  <p className="metric-sub">{metric.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Graph Showcase */}
          <div className="metrics-visual-panel">
            <div className="visual-panel-card glass-card">
              <div className="visual-panel-header">
                <div>
                  <h4>Team Output & Efficiency</h4>
                  <p>Daily throughput comparison (standard vs. TaskFlow)</p>
                </div>
                <span className="live-badge"><span className="pulse-dot"></span> LIVE METRIC</span>
              </div>

              {/* Custom SVG Line Graph */}
              <div className="svg-graph-container">
                <svg viewBox="0 0 500 240" className="svg-graph">
                  <defs>
                    <linearGradient id="glow-purple-gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--accent-purple)" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="var(--accent-purple)" stopOpacity="0.0" />
                    </linearGradient>
                    <linearGradient id="line-purple-gradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="var(--accent-indigo)" />
                      <stop offset="50%" stopColor="var(--accent-purple)" />
                      <stop offset="100%" stopColor="var(--accent-pink)" />
                    </linearGradient>
                  </defs>

                  {/* Grid Lines */}
                  <line x1="50" y1="40" x2="480" y2="40" className="grid-line" />
                  <line x1="50" y1="90" x2="480" y2="90" className="grid-line" />
                  <line x1="50" y1="140" x2="480" y2="140" className="grid-line" />
                  <line x1="50" y1="190" x2="480" y2="190" className="grid-line" />

                  {/* Graph Labels */}
                  <text x="25" y="45" className="graph-y-label">100k</text>
                  <text x="25" y="95" className="graph-y-label">75k</text>
                  <text x="25" y="145" className="graph-y-label">50k</text>
                  <text x="25" y="195" className="graph-y-label">25k</text>

                  <text x="50" y="220" className="graph-x-label">Mon</text>
                  <text x="136" y="220" className="graph-x-label">Tue</text>
                  <text x="222" y="220" className="graph-x-label">Wed</text>
                  <text x="308" y="220" className="graph-x-label">Thu</text>
                  <text x="394" y="220" className="graph-x-label">Fri</text>
                  <text x="480" y="220" className="graph-x-label">Sat</text>

                  {/* Standard Process Path (Red/Grey dash) */}
                  <path 
                    d="M 50 180 Q 100 170 136 175 T 222 165 T 308 170 T 394 158 T 480 162" 
                    fill="none" 
                    stroke="var(--text-muted)" 
                    strokeWidth="2" 
                    strokeDasharray="4 4"
                    opacity="0.6"
                  />
                  
                  {/* TaskFlow Process Area Fill */}
                  <path 
                    d="M 50 180 Q 100 140 136 110 T 222 90 T 308 70 T 394 48 T 480 35 L 480 190 L 50 190 Z" 
                    fill="url(#glow-purple-gradient)" 
                  />

                  {/* TaskFlow Process Path (Glowing gradient) */}
                  <path 
                    d="M 50 180 Q 100 140 136 110 T 222 90 T 308 70 T 394 48 T 480 35" 
                    fill="none" 
                    stroke="url(#line-purple-gradient)" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                    className="graph-draw-path"
                  />

                  {/* Interactive Nodes */}
                  <circle cx="222" cy="90" r="5" fill="var(--accent-purple)" stroke="#fff" strokeWidth="2" />
                  <circle cx="480" cy="35" r="6" fill="var(--accent-pink)" stroke="#fff" strokeWidth="2" />
                </svg>
              </div>

              {/* Legend */}
              <div className="graph-legend">
                <div className="legend-item">
                  <span className="legend-line legend-taskflow"></span>
                  <span>With TaskFlow</span>
                </div>
                <div className="legend-item">
                  <span className="legend-line legend-standard"></span>
                  <span>Standard Process</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
