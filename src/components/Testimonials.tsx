import { Quote, Star } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarBg: string;
  rating: number;
}

function TestimonialCard({ quote, author, role, company, avatarBg, rating }: TestimonialCardProps) {
  return (
    <div className="glass-card testimonial-card">
      <div className="testimonial-stars">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={14} 
            className={i < rating ? "star-filled" : "star-empty"} 
          />
        ))}
      </div>
      
      <p className="testimonial-quote">"{quote}"</p>
      
      <div className="testimonial-author-wrapper">
        <div className="author-avatar" style={{ backgroundColor: avatarBg }}>
          {author.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <h4 className="author-name">{author}</h4>
          <p className="author-role">{role}, <span className="author-company">{company}</span></p>
        </div>
      </div>

      <Quote className="testimonial-quote-icon" size={24} />
    </div>
  );
}

export default function Testimonials() {
  const testimonials = [
    {
      quote: "TaskFlow completely transformed our engineering sprint velocity. We went from chaotic Slack threads to a perfectly structured board that updates in real time. Absolute game changer.",
      author: "Sarah Jenkins",
      role: "VP of Engineering",
      company: "CloudTech",
      avatarBg: "var(--accent-indigo)",
      rating: 5,
    },
    {
      quote: "The workflow automation builder is so simple, our non-technical managers set up their own integrations with Slack and Figma. We save over 10 hours a week on status updates alone.",
      author: "Marcus Aurelius",
      role: "Lead Product Designer",
      company: "Apex Design",
      avatarBg: "var(--accent-purple)",
      rating: 5,
    },
    {
      quote: "We evaluated Jira and Monday.com, but our developers hated the heavy UI. TaskFlow is ultra-fast, feels like a native desktop app, and the interactive Kanban board is incredibly smooth.",
      author: "Alex Rivera",
      role: "Co-Founder",
      company: "Vector Inc",
      avatarBg: "var(--accent-pink)",
      rating: 5,
    },
  ];

  return (
    <section className="testimonials-section">
      <div className="container">
        
        <div className="testimonials-header">
          <span className="badge">SOCIAL PROOF</span>
          <h2>Loved by Teams Worldwide</h2>
          <p>
            Here is what engineering leaders, product designers, and founders say about using TaskFlow daily.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, idx) => (
            <TestimonialCard 
              key={idx}
              quote={t.quote}
              author={t.author}
              role={t.role}
              company={t.company}
              avatarBg={t.avatarBg}
              rating={t.rating}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
