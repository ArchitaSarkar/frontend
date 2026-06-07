import React from "react";

export default function Footer() {
  return (
    <footer className="container-fluid mt-5 pt-4 border-top text-light" style={{ backgroundColor: "#2c2c2c" }}>
      <div className="row gy-4">
        {/* Logo & Copyright */}
        <div className="col-md-3">
          <img src="media/logo.svg" alt="Logo" style={{ width: "80%" }} />
          <p className="text-secondary mt-3 mb-0">
            © 2010 - 2025, Zerodha Broking Ltd.  
            <br />All rights reserved.
          </p>
        </div>

        {/* Account */}
        <div className="col-md-2">
          <h5 className="text-light mb-3">Account</h5>
          <ul className="list-unstyled text-secondary">
            <li><a href="#" className="text-decoration-none text-secondary">Open demat account</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Minor demat account</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">NRI demat account</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Commodity</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Dematerialisation</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Fund transfer</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">MTF</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Referral program</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className="col-md-2">
          <h5 className="text-light mb-3">Support</h5>
          <ul className="list-unstyled text-secondary">
            <li><a href="#" className="text-decoration-none text-secondary">Contact us</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Support portal</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">File a complaint</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Complaint status</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Bulletin</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Circular</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Z-Connect blog</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Downloads</a></li>
          </ul>
        </div>

        {/* Company */}
        <div className="col-md-2">
          <h5 className="text-light mb-3">Company</h5>
          <ul className="list-unstyled text-secondary">
            <li><a href="#" className="text-decoration-none text-secondary">About</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Philosophy</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Press & media</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Careers</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Zerodha Cares (CSR)</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Zerodha.tech</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Open source</a></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="col-md-3">
          <h5 className="text-light mb-3">Quick links</h5>
          <ul className="list-unstyled text-secondary">
            <li><a href="#" className="text-decoration-none text-secondary">Upcoming IPOs</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Brokerage charges</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Market holidays</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Economic calendar</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Calculators</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Markets</a></li>
            <li><a href="#" className="text-decoration-none text-secondary">Sectors</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Text */}
      <div className="row mt-5">
        <div className="col">
          <p className="small text-secondary">
            Zerodha Broking Ltd.: Member of NSE, BSE & MCX – SEBI Registration no.: INZ000031633.  
            CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019.  
            Registered Address: #153/154, 4th Cross, Dollars Colony, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka.
          </p>
          <p className="small text-secondary">
            Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Benefits: Effective Communication, Speedy redressal of grievances.
          </p>
          <p className="small text-secondary">
            Investments in securities market are subject to market risks; read all related documents carefully before investing.
          </p>
          <p className="small text-secondary">
            Prevent unauthorised transactions in your account. Update your mobile/email with your broker.
          </p>
        </div>
      </div>
    </footer>
  );
}
