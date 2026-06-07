import React from "react";

export default function RightImage({ imageURL, productName, productDesription, learnMore }) {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        
        {/* Text Section */}
        <div className="col-12 col-md-6 order-2 order-md-1 text-center text-md-start p-4">
          <h2 className="fw-bold">{productName}</h2>
          <p className="text-muted">{productDesription}</p>
          {learnMore && (
            <a href={learnMore} className="text-decoration-none fw-semibold">
              Learn More
            </a>
          )}
        </div>

        {/* Image Section */}
        <div className="col-12 col-md-6 order-1 order-md-2 text-center mb-4 mb-md-0">
          {imageURL && (
            <img
              src={imageURL}
              alt={productName}
              className="img-fluid"
              style={{ maxWidth: "90%", height: "auto" }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
