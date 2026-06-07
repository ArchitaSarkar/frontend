import React from "react";

export default function Universe() {
  const partners = [
    { logo: "media/zerodhaFundhouse.png", desc: "Our asset management venture that is creating simple and transparent index funds to help you save for your goals." },
    { logo: "media/sensibullLogo.svg", desc: "Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more." },
    { logo: "media/streakLogo.png", desc: "Systematic trading platform that allows you to create and backtest strategies without coding." },
    { logo: "media/smallcaseLogo.png", desc: "Thematic investing platformthat helps you invest in diversified baskets of stocks on ETFs." },
    { logo: "media/dittoLogo.png", desc: "Personalized advice on life and health insurance. No spam and no mis-selling." },
  ];

  return (
    <div className="container my-5">
      {/* Heading */}
      <div className="text-center mb-5">
        <h2 className="fw-bold">The Zerodha Universe</h2>
        <p className="text-muted">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      {/* Partner Logos Grid */}
      <div className="row justify-content-center text-center">
        {partners.map((p, index) => (
          <div key={index} className="col-12 col-sm-6 col-md-4 p-4">
            <img
              src={p.logo}
              alt="Partner logo"
              className="img-fluid mb-3"
              style={{ maxHeight: "60px", objectFit: "contain" }}
            />
            <p className="text-muted small">{p.desc}</p>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="text-center mt-4">
        <button className="btn btn-primary px-4 py-2 fs-5">Sign up now</button>
      </div>
    </div>
  );
}
