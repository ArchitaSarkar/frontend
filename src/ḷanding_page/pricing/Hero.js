import React from "react";

function Hero() {
  return (
    <div className="container">
      {/* Header Section */}
      <div className="row p-5 mt-5 border-bottom text-center">
        <h1 className="fw-bold">Pricing</h1>
        <h3 className="text-muted mt-3 fs-5">
          Free equity investments and flat ₹20 intraday and F&O trades
        </h3>
      </div>

      {/* Pricing Cards Section */}
      <div className="row p-4 mt-5 text-center">
        {/* Card 1 */}
        <div className="col-12 col-md-4 p-4">
          <img
            src="media/pricingEquity.svg"
            alt="Free equity delivery"
            className="img-fluid mb-3"
            style={{ maxHeight: "120px" }}
          />
          <h1 className="fs-4 fw-semibold">Free equity delivery</h1>
          <p className="text-muted mt-2">
            All equity delivery investments (NSE, BSE) are absolutely free — ₹0 brokerage.
          </p>
        </div>

        {/* Card 2 */}
        <div className="col-12 col-md-4 p-4">
          <img
            src="media/intradayTrades.svg"
            alt="Intraday and F&O"
            className="img-fluid mb-3"
            style={{ maxHeight: "120px" }}
          />
          <h1 className="fs-4 fw-semibold">Intraday and F&O trades</h1>
          <p className="text-muted mt-2">
            Flat ₹20 or 0.03% (whichever is lower) per executed order across equity, currency, and commodity trades.
          </p>
        </div>

        {/* Card 3 */}
        <div className="col-12 col-md-4 p-4">
          <img
            src="media/pricingEquity.svg"
            alt="Free direct mutual funds"
            className="img-fluid mb-3"
            style={{ maxHeight: "120px" }}
          />
          <h1 className="fs-4 fw-semibold">Free direct MF</h1>
          <p className="text-muted mt-2">
            All direct mutual fund investments are absolutely free — ₹0 commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
