import React from "react";

function CreateTicket() {
  const ticketCategories = [
    {
      title: "Account Opening",
      topics: [
        "Online Account Opening",
        "Offline Account Opening",
        "NRI Account Opening",
        "Company, Partnership and HUF Account",
        "Getting Started",
      ],
    },
    {
      title: "Charges & Fees",
      topics: [
        "Charges at Zerodha",
        "Demat Account Charges",
        "Trading Account Charges",
        "Brokerage Plans",
      ],
    },
    {
      title: "Trading & Investing",
      topics: [
        "Equity Trading",
        "Derivatives Trading",
        "Mutual Funds",
        "ETFs & Bonds",
      ],
    },
    {
      title: "Funds & Banking",
      topics: [
        "Adding Funds",
        "Withdrawing Funds",
        "Bank Account Linking",
        "UPI Payments",
      ],
    },
    {
      title: "Technical Support",
      topics: [
        "App Issues",
        "Website Errors",
        "Password Reset",
        "2FA Issues",
      ],
    },
    {
      title: "Other Queries",
      topics: [
        "KYC Update",
        "PAN Card Issues",
        "Account Closure",
        "General Questions",
      ],
    },
  ];

  return (
    <div className="container">
      <div className="row py-5 text-center">
        <h1 className="fs-2 mb-4">To create a ticket, select a relevant topic</h1>
      </div>

      <div className="row">
        {ticketCategories.map((category, i) => (
          <div className="col-12 col-md-6 col-lg-4 p-4" key={i}>
            <h4 className="mb-3">
              <i className="fa fa-plus-circle me-2" aria-hidden="true"></i>
              {category.title}
            </h4>
            {category.topics.map((topic, index) => (
              <div key={index}>
                <a
                  href="#"
                  className="d-block text-decoration-none text-muted mb-2"
                >
                  {topic}
                </a>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTicket;
