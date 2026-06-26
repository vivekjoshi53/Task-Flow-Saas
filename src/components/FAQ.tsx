import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className={`faq-item-wrapper ${isOpen ? 'faq-open' : ''}`}>
      <button className="faq-question-btn" onClick={onToggle}>
        <div className="faq-question-title">
          <HelpCircle size={18} className="faq-question-icon" />
          <span>{question}</span>
        </div>
        <ChevronDown size={18} className="faq-chevron" />
      </button>
      <div className="faq-answer-panel">
        <p>{answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqData = [
    {
      question: 'Is there a setup fee or credit card required to start?',
      answer: 'No! The Free Starter plan is 100% free and does not require a credit card. You can invite up to 5 members and start organizing your boards instantly.',
    },
    {
      question: 'How secure is our team’s project data?',
      answer: 'Security is our top priority. We use TLS 1.3 and AES-256 encryption at rest. Our infrastructure is hosted on AWS in secure data centers and we are fully SOC 2 Type II certified.',
    },
    {
      question: 'Can we import data from Jira, Asana, or Trello?',
      answer: 'Yes! We offer a native 1-click importer that handles CSV, JSON, and direct API integrations. You can import all your tasks, history, and users in under 3 minutes.',
    },
    {
      question: 'Can I cancel or upgrade my plan at any time?',
      answer: 'Absolutely. You can change your plan at any time directly from the Workspace billing settings. If you cancel, your premium features will remain active until the end of your billing cycle.',
    },
    {
      question: 'Do you offer academic or non-profit discounts?',
      answer: 'Yes, we support education and social impact! We offer a 50% discount on Workspace Pro for students, educators, and verified non-profit organizations. Reach out to our team.',
    },
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        
        <div className="faq-header">
          <span className="badge">COMMON QUESTIONS</span>
          <h2>Frequently Asked Questions</h2>
          <p>
            Have a question about security, billing, or workflows? Browse our answers below or contact support if you need direct help.
          </p>
        </div>

        <div className="faq-list glass-card">
          {faqData.map((faq, index) => (
            <FAQItem 
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
