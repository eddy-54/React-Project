import "./CollectionPointsPage.css";

const CollectionPointsPage = ({ userPoints }) => {
  const dropOffLocations = [
    {
      id: 1,
      name: "Enugu Tech Hub Drop-off",
      address: "12 Independence Layout, Enugu",
      hours: "Mon-Sat, 9am - 5pm",
    },
    {
      id: 2,
      name: "UNN Campus Collection Center",
      address: "Faculty of Engineering Quad, Nsukka",
      hours: "Mon-Fri, 10am - 4pm",
    },
    {
      id: 3,
      name: "Lagos Mainland Recycling Hub",
      address: "Ikeja City Mall Plaza, Lagos",
      hours: "Mon-Sun, 9am - 8pm",
    },
  ];
  return (
    <div className="collection-points">
      {/* SECTION 1: The Balance Hero */}
      <div className="balance-hero">
        <h2>Your Eco-Wallet</h2>
        <div className="points-display">
          <span className="points-number">{userPoints}</span>
          <span className="points-label">Points Available</span>
        </div>
      </div>

      {/* SECTION 2: How It Works */}
      <div className="how-it-works">
        <h3>How to Earn Points</h3>
        <div className="steps-grid">
          <div className="step-card">
            <h4>1. Collect</h4>
            <p>Gather your non-biodegradable clothing and textiles.</p>
          </div>
          <div className="step-card">
            <h4>2. Drop Off</h4>
            <p>Bring your bagged items to any verified collection center.</p>
          </div>
          <div className="step-card">
            <h4>3. Earn</h4>
            <p>
              Our staff will weigh your items and instantly credit your wallet!
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 3: The Locations */}
      <div className="locations-section">
        <h3>Find a Collection Point</h3>
        <div className="locations-list">
          {dropOffLocations.map((loc) => (
            <div className="location-card" key={loc.id}>
              <h4>{loc.name}</h4>
              <p>
                <strong>Address:</strong> {loc.address}
              </p>
              <p>
                <strong>Hours:</strong> {loc.hours}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CollectionPointsPage;
