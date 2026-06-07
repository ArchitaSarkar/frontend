import React from 'react';

export default function Pricing() {
  return (
    <div className="container mt-5 mb-5 py-5">
      <div className="row">
        {/* Left Column */}
        <div className="col-md-4">
          <h2 className="mb-4">Unbeatable Pricing</h2>
          <p>
            We pioneered the concept of discount broking and price transparency in India. 
            Flat fees and no hidden charges.
          </p>
          <a href="#" style={{ textDecoration: 'none', fontWeight: 'bold' }}>
            See pricing <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>

        {/* Spacer */}
        <div className="col-md-2"></div>

        {/* Right Column */}
        <div className="col-md-6">
          <div className="row">
            <div className="col text-center p-3 border">
              <h1>
                <i className="fa fa-inr" aria-hidden="true"></i>0
              </h1>
              <p>Free account opening</p>
            </div>
            <div className="col text-center p-3 border">
              <h1>
                <i className="fa fa-inr" aria-hidden="true"></i>0
              </h1>
              <p>Free equity delivery and direct mutual funds</p>
            </div>
            <div className="col text-center p-3 border">
              <h1>
                <i className="fa fa-inr" aria-hidden="true"></i>20
              </h1>
              <p>Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
