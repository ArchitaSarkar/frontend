import React from "react";

function Hero() {
  return (
    <section
      className="container-fluid text-white"
      id="supportHero"
      style={{
        background: "linear-gradient(135deg, #284e70ff 0%, #2e6a6eff 100%)",
        minHeight: "60vh",
      }}
    >
      {/* Header Bar */}
      <div
        className="d-flex justify-content-between align-items-center p-4 border-bottom flex-wrap"
        id="supportWrapper"
      >
        <h4 className="mb-0 fw-semibold">Support Portal</h4>
        <a href="#" className="text-decoration-none text-white fw-semibold">
          Track Tickets
        </a>
      </div>

      {/* Main Content */}
      <div className="row p-4 p-md-5 m-0">
        {/* Left Column */}
        <div className="col-12 col-md-6 p-3">
          <h1 className="fs-4 fw-semibold mb-3">
            Search for an answer or browse help topics to create a ticket
          </h1>

          <input
            type="text"
            placeholder="Eg. how do I activate F&O"
            className="form-control mb-3 py-2"
          />

          <div className="d-flex flex-wrap gap-3">
            <a href="#" className="text-decoration-none text-white small">
              Track account opening
            </a>
            <a href="#" className="text-decoration-none text-white small">
              Track segment activation
            </a>
            <a href="#" className="text-decoration-none text-white small">
              Intraday margins
            </a>
            <a href="#" className="text-decoration-none text-white small">
              Kite user manual
            </a>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-12 col-md-6 p-3">
          <h1 className="fs-4 fw-semibold mb-3">Featured</h1>
          <ol className="ps-3">
            <li className="mb-2">
              <a href="#" className="text-decoration-none text-white small">
                Current Takeovers and Delisting - January 2024
              </a>
            </li>
            <li>
              <a href="#" className="text-decoration-none text-white small">
                Latest Intraday leverages - MIS & CO
              </a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
