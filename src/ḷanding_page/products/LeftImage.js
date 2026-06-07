import React from "react";

export default function LeftImage({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        {/* Left Image */}
        <div className="col-12 col-md-6 text-center mb-4 mb-md-0">
          {imageURL && (
            <img
              src={imageURL}
              alt={productName}
              className="img-fluid"
              style={{ maxWidth: "90%", height: "auto" }}
            />
          )}
        </div>

        {/* Right Content */}
        <div className="col-12 col-md-6 p-4 text-center text-md-start">
          <h2 className="fw-bold">{productName}</h2>
          <p className="text-muted">{productDesription}</p>

          <div className="mt-3">
            {tryDemo && (
              <a href={tryDemo} className="text-decoration-none fw-semibold me-4">
                Try Demo
              </a>
            )}
            {learnMore && (
              <a href={learnMore} className="text-decoration-none fw-semibold">
                Learn More
              </a>
            )}
          </div>

          <div className="mt-4">
            {googlePlay && (
              <a href={googlePlay}>
                <img
                  src="media/googlePlayBadge.svg"
                  alt="Get it on Google Play"
                  className="img-fluid"
                  style={{ maxWidth: "150px" }}
                />
              </a>
            )}
            {appStore && (
              <a href={appStore} className="ms-3">
                <img
                  src="media/appstoreBadge.svg"
                  alt="Download on App Store"
                  className="img-fluid"
                  style={{ maxWidth: "150px" }}
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
