import "./CollectionPointsPage.css";

const CollectionPointsPage = ({ userPoints }) => {
  const dropOffLocations = [
    {
      id: 1,
      name: "Enugu Tech Hub Drop-off",
      address: "12 Independence Layout, Enugu",
      hours: "Mon-Sat, 9am - 5pm",
      mapEmbed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126844.0622954848!2d7.4056!3d6.4483!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1044a3d6263152d5%3A0x8e83b40d6e2e4e08!2sEnugu!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng",
    },
    {
      id: 2,
      name: "UNN Campus Collection Center",
      address: "Faculty of Engineering Quad, Nsukka",
      hours: "Mon-Fri, 10am - 4pm",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.390000000000!2d7.4000!3d6.8667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1044e90000000000%3A0x0!2sUniversity%20of%20Nigeria%2C%20Nsukka!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
    },
    {
      id: 3,
      name: "Lagos Mainland Recycling Hub",
      address: "Ikeja City Mall Plaza, Lagos",
      hours: "Mon-Sun, 9am - 8pm",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.389000000000!2d3.3500!3d6.6000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b920000000000%3A0x0!2sIkeja%20City%20Mall!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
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
        <h3 className="h3">How to Earn Points</h3>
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
        <h3 className="h3">Find a Collection Point</h3>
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
              <div className="map-container" style={{ marginTop: "1rem" }}>
                <iframe
                  title={`Map showing ${loc.name}`}
                  src={loc.mapEmbed}
                  width="100%"
                  height="200"
                  style={{ border: 0, borderRadius: "0.5rem" }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CollectionPointsPage;
