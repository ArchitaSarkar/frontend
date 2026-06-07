import React from 'react';

export default function Education() {
  return (
    <div className="container-fluid py-5" style={{ backgroundColor: "#f8f9fa" }}>
      <div className="row align-items-center px-5">
        {/* Left Image */}
        <div className="col-md-6 text-center">
          <img 
            src="media/education.svg" 
            alt="Varsity education" 
            className="img-fluid" 
            style={{ maxWidth: "90%" }} 
          />
        </div>

        {/* Right Content */}
        <div className="col-md-6 mt-4">
          <h2 className="mb-4">Free and open market education</h2>
          <p>
            <strong>Varsity</strong>, the largest online stock market education platform in the world, 
            covering everything from basics to advanced trading.
          </p>
          <a href="#" className="text-decoration-none fw-semibold text-primary">
            Varsity <i className="fa fa-long-arrow-right ms-1" aria-hidden="true"></i>
          </a>

          <p className="mt-4">
            <strong>TradingQ&A</strong>, the most active trading and investment community in India for all your market-related queries.
          </p>
          <a href="#" className="text-decoration-none fw-semibold text-primary">
            TradingQ&A <i className="fa fa-long-arrow-right ms-1" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
