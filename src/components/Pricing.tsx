import { useState } from 'react';
import { Check, Sparkles, X, ArrowRight, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  desc: string;
  features: string[];
  ctaText: string;
  isPopular?: boolean;
  onSelect: () => void;
}

function PricingCard({ name, price, period, desc, features, ctaText, isPopular = false, onSelect }: PricingCardProps) {
  return (
    <div className={`glass-card pricing-card ${isPopular ? 'popular-pricing-card' : ''}`}>
      {isPopular && (
        <div className="popular-badge">
          <Sparkles size={12} /> MOST POPULAR
        </div>
      )}
      <div className="pricing-card-header">
        <h3 className="pricing-card-name">{name}</h3>
        <p className="pricing-card-desc">{desc}</p>
        <div className="pricing-value-wrapper">
          <span className="price-symbol">₹</span>
          <span className="price-amount">{price}</span>
          <span className="price-period">/{period}</span>
        </div>
      </div>

      <div className="pricing-card-divider"></div>

      <ul className="pricing-features-list">
        {features.map((feature, idx) => (
          <li key={idx} className="pricing-feature-item">
            <Check size={16} className="pricing-feature-icon" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button 
        onClick={onSelect} 
        className={`btn pricing-card-btn ${isPopular ? 'btn-primary' : 'btn-secondary'}`}
      >
        {ctaText}
      </button>
    </div>
  );
}

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('yearly');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [checkoutEmail, setCheckoutEmail] = useState('');
  const [checkoutName, setCheckoutName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('upi');
  const [upiId, setUpiId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const plans = {
    free: {
      name: 'Free Starter',
      monthlyPrice: '0',
      yearlyPrice: '0',
      desc: 'Organise your task backlog. Ideal for freelancers and micro-teams.',
      features: [
        'Up to 5 team members',
        '3 active projects',
        'Basic list & kanban boards',
        '250MB total cloud storage',
        'Standard email support',
      ],
      cta: 'Start Free Trial',
    },
    pro: {
      name: 'Workspace Pro',
      monthlyPrice: '899',
      yearlyPrice: '699',
      desc: 'Maximize sprint velocity with integrations and workflow automation.',
      features: [
        'Unlimited team members',
        'Unlimited active projects',
        'Gantt, Calendar & Timeline charts',
        '10GB cloud storage per user',
        '500+ automation executions/mo',
        'Priority 24/7 support line',
        'AI bottleneck detection insights',
      ],
      cta: 'Upgrade to Pro',
    },
    enterprise: {
      name: 'Enterprise Scale',
      monthlyPrice: '3,499',
      yearlyPrice: '2,799',
      desc: 'Tailored security, custom integrations, and dedicated SLA for scale-ups.',
      features: [
        'Everything in Workspace Pro',
        'SAML Single Sign-On (SSO)',
        'Unlimited workflow automation runs',
        'SOC 2 Type II audit logs',
        'Custom invoicing & GST details',
        'Dedicated account manager',
        'Custom API query limits',
      ],
      cta: 'Contact Enterprise Sales',
    },
  };

  const handleOpenCheckout = (planName: string) => {
    setSelectedPlan(planName);
    setPaymentSuccess(false);
  };

  const handleCloseCheckout = () => {
    if (!isSubmitting) {
      setSelectedPlan(null);
      setCheckoutEmail('');
      setCheckoutName('');
      setUpiId('');
      setPaymentMethod('upi');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate payment gateway loading (Razorpay / Stripe / RuPay)
    setTimeout(() => {
      setIsSubmitting(false);
      setPaymentSuccess(true);
      
      // Fire confetti
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#6366f1', '#a855f7', '#ec4899'],
      });
    }, 2000);
  };

  const getPlanPrice = (plan: typeof plans.free) => {
    return billingPeriod === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
  };

  return (
    <section id="pricing" className="pricing-section">
      <div className="container">
        
        <div className="pricing-header">
          <span className="badge">FLEXIBLE PLANS</span>
          <h2>Simple, Transparent Pricing</h2>
          <p>
            Choose a plan tailored for Indian workspaces. Save an extra 20% on annual billing cycles. No credit card required to start.
          </p>

          {/* Billing Toggle Switch */}
          <div className="billing-toggle-wrapper">
            <span className={billingPeriod === 'monthly' ? 'active-period' : ''}>Monthly</span>
            <button 
              className={`billing-toggle-switch ${billingPeriod === 'yearly' ? 'toggle-active' : ''}`}
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              aria-label="Toggle billing period"
            >
              <span className="toggle-handle"></span>
            </button>
            <span className={billingPeriod === 'yearly' ? 'active-period' : ''}>
              Yearly <span className="discount-tag">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="pricing-cards-grid">
          <PricingCard 
            name={plans.free.name}
            price={getPlanPrice(plans.free)}
            period={billingPeriod === 'monthly' ? 'mo' : 'mo'}
            desc={plans.free.desc}
            features={plans.free.features}
            ctaText={plans.free.cta}
            onSelect={() => handleOpenCheckout(plans.free.name)}
          />
          <PricingCard 
            name={plans.pro.name}
            price={getPlanPrice(plans.pro)}
            period={billingPeriod === 'monthly' ? 'mo' : 'mo'}
            desc={plans.pro.desc}
            features={plans.pro.features}
            ctaText={plans.pro.cta}
            isPopular={true}
            onSelect={() => handleOpenCheckout(plans.pro.name)}
          />
          <PricingCard 
            name={plans.enterprise.name}
            price={getPlanPrice(plans.enterprise)}
            period={billingPeriod === 'monthly' ? 'mo' : 'mo'}
            desc={plans.enterprise.desc}
            features={plans.enterprise.features}
            ctaText={plans.enterprise.cta}
            onSelect={() => handleOpenCheckout(plans.enterprise.name)}
          />
        </div>

        {/* Checkout Modal Dialog */}
        {selectedPlan && (
          <div className="checkout-modal-backdrop" onClick={handleCloseCheckout}>
            <div className="checkout-modal-card glass-card" onClick={e => e.stopPropagation()}>
              <button className="close-modal-btn" onClick={handleCloseCheckout} aria-label="Close modal">
                <X size={20} />
              </button>

              {!paymentSuccess ? (
                <form onSubmit={handleCheckoutSubmit} className="checkout-form">
                  <div className="checkout-modal-header">
                    <Sparkles size={24} className="text-gradient-purple-blue" />
                    <h3>Complete Workspace Registration</h3>
                    <p>Plan Selected: <strong>{selectedPlan} ({billingPeriod === 'monthly' ? 'Monthly' : 'Yearly'})</strong></p>
                  </div>

                  <div className="checkout-modal-divider"></div>

                  <div className="form-group">
                    <label htmlFor="checkout-name">Full Name</label>
                    <input 
                      id="checkout-name"
                      type="text" 
                      placeholder="Jane Doe" 
                      value={checkoutName}
                      onChange={e => setCheckoutName(e.target.value)}
                      required 
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="checkout-email">Email Address</label>
                    <input 
                      id="checkout-email"
                      type="email" 
                      placeholder="jane@company.in" 
                      value={checkoutEmail}
                      onChange={e => setCheckoutEmail(e.target.value)}
                      required 
                    />
                  </div>

                  {/* Payment Method Selector */}
                  <div className="form-group">
                    <label>Select Payment Method</label>
                    <div className="payment-method-selector">
                      <button 
                        type="button"
                        className={`payment-tab-btn ${paymentMethod === 'upi' ? 'active-tab' : ''}`}
                        onClick={() => setPaymentMethod('upi')}
                      >
                        ⚡ UPI (BHIM / GPay / Paytm)
                      </button>
                      <button 
                        type="button"
                        className={`payment-tab-btn ${paymentMethod === 'card' ? 'active-tab' : ''}`}
                        onClick={() => setPaymentMethod('card')}
                      >
                        💳 Card (Visa / Master / RuPay)
                      </button>
                    </div>
                  </div>

                  {/* Dynamic inputs based on selection */}
                  {paymentMethod === 'upi' ? (
                    <div className="form-group">
                      <label htmlFor="checkout-upi">Enter UPI ID</label>
                      <input 
                        id="checkout-upi"
                        type="text" 
                        placeholder="e.g. jdoe@okaxis" 
                        value={upiId}
                        onChange={e => setUpiId(e.target.value)}
                        required 
                      />
                      <span className="form-help-text">You will receive a simulated collect request on your mobile app.</span>
                    </div>
                  ) : (
                    <div className="form-group">
                      <label htmlFor="checkout-card">Simulated Card Details</label>
                      <div className="simulated-card-input">
                        <input 
                          id="checkout-card"
                          type="text" 
                          placeholder="4242  4242  4242  4242" 
                          maxLength={19}
                          defaultValue="4242 4242 4242 4242"
                          disabled
                        />
                        <span className="card-expiry">12/28</span>
                      </div>
                      <span className="form-help-text">This is a secure checkout simulation. RuPay supported.</span>
                    </div>
                  )}

                  <button 
                    type="submit" 
                    className="btn btn-primary checkout-submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Processing Payment...' : 'Subscribe Workspace'}
                  </button>
                </form>
              ) : (
                <div className="checkout-success-view">
                  <div className="success-icon-wrapper">
                    <ShieldCheck size={48} className="success-icon" />
                  </div>
                  <h3>Workspace Provisioned!</h3>
                  <p>
                    Thank you for subscribing to <strong>{selectedPlan}</strong>. We have sent invite links and custom dashboard credentials to <strong>{checkoutEmail}</strong>.
                  </p>
                  <div className="success-next-steps">
                    <h5>Next Steps:</h5>
                    <ol>
                      <li>Check your mailbox</li>
                      <li>Invite team members to board</li>
                      <li>GST invoices will be generated automatically</li>
                    </ol>
                  </div>
                  <button onClick={handleCloseCheckout} className="btn btn-primary">
                    Go to Workspace Dashboard <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
