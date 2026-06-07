import React from "react";

export default function Hero() {
  return (
    <div
      className="container-fluid text-center py-5"
      style={{ backgroundColor: "#f8f9fa" }}
    >
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10">
          {/* Hero Image */}
          <img
            src="media/homeHero.png"
            alt="Hero"
            className="img-fluid mb-4"
            style={{ maxWidth: "80%" }}
          />

          {/* Title */}
          <h1 className="fw-bold mb-3">Invest in everything</h1>

          {/* Subtitle */}
          <p className="text-muted fs-5 mb-4">
            Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.
          </p>

          {/* CTA Button */}
          <button
            className="btn btn-primary btn-lg px-5 py-2 rounded-pill"
            style={{ fontWeight: "500" }}
          >
            Sign up for free
          </button>
        </div>
      </div>
    </div>
  );
}
