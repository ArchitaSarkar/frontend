import React from "react";

export default function Brokerage() {
  return (
    <div className="container">
      <div className="row p-4 mt-5 text-center border-top">
        {/* Left Section */}
        <div className="col-12 col-md-8 p-3">
          <a href="#" style={{ textDecoration: "none" }}>
            <h3 className="fs-5 fw-semibold mb-3">Brokerage calculator</h3>
          </a>
          <ul
            className="text-muted"
            style={{
              textAlign: "left",
              lineHeight: "1.8",
              fontSize: "14px",
              paddingLeft: "20px",
            }}
          >
            <li>
              Call & Trade and RMS auto-squareoff: Additional charges of ₹50 +
              GST per order.
            </li>
            <li>Digital contract notes will be sent via e-mail.</li>
            <li>
              Physical copies of contract notes, if required, shall be charged
              ₹20 per contract note. Courier charges apply.
            </li>
            <li>
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for
              equity (whichever is lower).
            </li>
            <li>
              For NRI account (PIS), 0.5% or ₹200 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              If the account is in debit balance, any order placed will be
              charged ₹40 per executed order instead of ₹20 per executed order.
            </li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="col-12 col-md-4 p-3 d-flex flex-column justify-content-center align-items-center">
          <a href="#" style={{ textDecoration: "none" }}>
            <h3 className="fs-5 fw-semibold mb-3">List of charges</h3>
          </a>
          <p className="text-muted small">
            Explore detailed list of all brokerage and related charges.
          </p>
        </div>
      </div>
    </div>
  );
}
