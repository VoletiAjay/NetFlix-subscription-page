import { useState } from "react";
import "./Section.css";

function Section() {
  const [billing, setBilling] = useState("monthly");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [status, setStatus] = useState("inactive");

  const plans = [
    {
      name: "Premium",
      monthly: 649,
      annually: 1298,
      quality: "Great",
      features: ["4K Ultra HD", "Spatial audio", "TV, Computer, Mobile", "4 Devices"],
      className: "premium",
    },
    {
      name: "Standard",
      monthly: 499,
      annually: 998,
      quality: "Good",
      features: ["1080p", "TV, Computer, Mobile", "2 Devices", "Downloads Available"],
      className: "standard",
    },
    {
      name: "Basic",
      monthly: 299,
      annually: 598,
      quality: "Best",
      features: ["720p", "TV, Computer, Mobile", "1 Device", "Downloads Available"],
      className: "basic",
    },
  ];

  function handlePlanClick(plan) {
    setSelectedPlan(plan);
    setStatus("active");
  }

  function deactivatePlan() {
    setStatus("inactive");
  }

  return (
    <div className="section">
      <h3 className="step">Step 1 of 2</h3>
      <p className="title">Choose the plan that's right for you</p>

      <div className="toggle-bar">
        <div className={`slider ${billing === "annually" ? "right" : ""}`}></div>

        <button onClick={() => setBilling("monthly")}>Monthly</button>
        <button onClick={() => setBilling("annually")}>Annually</button>
      </div>

      <div className="plans">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`plan-card ${
              selectedPlan?.name === plan.name ? "selected" : ""
            }`}
            onClick={() => handlePlanClick(plan)}
          >
            <div className={`card-top ${plan.className}`}>
              <h2>{plan.name}</h2>
              <p>
                ₹{billing === "monthly" ? plan.monthly : plan.annually} /{" "}
                {billing}
              </p>
            </div>

            <div className="card-body">
              <h4>{plan.quality}</h4>
              <p>Video & sound quality</p>

              {plan.features.map((feature) => (
                <p key={feature}>✓ {feature}</p>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedPlan && (
        <div className="plan-status">
          <h2>{status === "active" ? "✅ Plan Activated" : "❌ Plan Inactive"}</h2>
          <p>Selected Plan: {selectedPlan.name}</p>
          <p>
            Price: ₹
            {billing === "monthly"
              ? selectedPlan.monthly
              : selectedPlan.annually}{" "}
            / {billing}
          </p>

          {status === "active" ? (
            <button onClick={deactivatePlan}>Deactivate Plan</button>
          ) : (
            <button onClick={() => setStatus("active")}>Activate Plan</button>
          )}
        </div>
      )}
    </div>
  );
}

export default Section;