import React from 'react';

export default function Stats() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        
        {/* Left Column */}
        <div className="col-md-6">
          <h2 className="mb-4">Trust with confidence</h2>

          <h3>Customer-first always</h3>
          <p className="text-muted">
            That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, 
            making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.
          </p>

          <h3>No spam or gimmicks</h3>
          <p className="text-muted">
            No gimmicks, spam, "gamification", or annoying push notifications. 
            High quality apps that you use at your pace, the way you like. Our philosophies.
          </p>

          <h3>The Zerodha universe</h3>
          <p className="text-muted">
            Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.
          </p>

          <h3>Do better with money</h3>
          <p className="text-muted">
            With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.
          </p>
        </div>

        {/* Right Column */}
        <div className="col-md-6 text-center">
          <img 
            src="media/ecosystem.png" 
            alt="Ecosystem" 
            className="img-fluid mb-3"
          />
          <div>
            <a href="#" className="mx-3" style={{ textDecoration: 'none', fontWeight: 'bold' }}>
              Explore our products <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
            <a href="#" style={{ textDecoration: 'none', fontWeight: 'bold' }}>
              Try Kite demo <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
