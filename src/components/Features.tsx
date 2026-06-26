import { Users, Sparkles, Brain, Shield, Zap, BarChart3 } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
  accentClass: string;
}

function FeatureCard({ icon, title, desc, accentClass }: FeatureCardProps) {
  return (
    <div className={`glass-card feature-card ${accentClass}`}>
      <div className="feature-icon-wrapper">
        {icon}
      </div>
      <h3 className="feature-card-title">{title}</h3>
      <p className="feature-card-desc">{desc}</p>
    </div>
  );
}

export default function Features() {
  const featuresList = [
    {
      icon: <Users size={24} />,
      title: 'Real-Time Sync',
      desc: 'Collaborate with your team instantly. See cursor positions, chat in-context, and watch board updates in real time.',
      accentClass: 'accent-indigo-glow-border',
    },
    {
      icon: <Sparkles size={24} />,
      title: 'Smart Automation',
      desc: 'Ditch the repetitive work. Build custom workflow recipes with triggers and actions in under 60 seconds.',
      accentClass: 'accent-purple-glow-border',
    },
    {
      icon: <Brain size={24} />,
      title: 'Predictive Insights',
      desc: 'Identify project bottlenecks before they arise. Our integrated AI analyzes velocity and warns of delays.',
      accentClass: 'accent-pink-glow-border',
    },
    {
      icon: <Zap size={24} />,
      title: 'Instant Integrations',
      desc: 'Connect seamlessly with Slack, GitHub, Figma, and Google Workspace to sync data across your stack.',
      accentClass: 'accent-amber-glow-border',
    },
    {
      icon: <BarChart3 size={24} />,
      title: 'Custom Dashboards',
      desc: 'Generate rich reports, custom charts, and velocity metrics to show progress to stakeholders easily.',
      accentClass: 'accent-emerald-glow-border',
    },
    {
      icon: <Shield size={24} />,
      title: 'Enterprise Security',
      desc: 'Rest easy with SOC 2 compliance, multi-factor authentication, and granular workspace permission settings.',
      accentClass: 'accent-indigo-glow-border',
    },
  ];

  return (
    <section id="features" className="features-section">
      <div className="ambient-pink"></div>
      <div className="container">
        
        <div className="features-header">
          <span className="badge">POWERFUL FEATURES</span>
          <h2>Everything You Need to Scale</h2>
          <p>
            Say goodbye to multiple fragmented tools. TaskFlow consolidates planning, tracking, reporting, and automation in one ultra-fast interface.
          </p>
        </div>

        <div className="features-grid">
          {featuresList.map((feat, index) => (
            <FeatureCard 
              key={index}
              icon={feat.icon}
              title={feat.title}
              desc={feat.desc}
              accentClass={feat.accentClass}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
