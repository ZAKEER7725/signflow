import React from "react";
import FeatureCard from "../components/FeatureCard";

const Home: React.FC = () => {
  return (
    <>
      {/* HERO */}
      <section className="section">
        <div className="container" style={styles.hero}>
          <div>
            <h1 style={styles.heading}>
              Sign Documents Online — Fast & Secure
            </h1>
            <p style={styles.subtext}>
              Upload, sign, and send legally binding documents in seconds.
            </p>

            <button className="btn-primary" style={{ marginTop: 20 }}>
              Start Signing
            </button>
          </div>

          <div style={styles.preview}>
            📄 Document Preview
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section" style={{ background: "#f3f4f6" }}>
        <div className="container">
          <h2 style={{ textAlign: "center", marginBottom: 40 }}>
            Why Choose Us
          </h2>

          <div style={styles.grid}>
            <FeatureCard
              title="Secure Encryption"
              description="All documents are protected with enterprise-grade security."
            />
            <FeatureCard
              title="Legally Binding"
              description="Compliant with global e-signature regulations."
            />
            <FeatureCard
              title="Real-time Tracking"
              description="Know exactly when documents are opened and signed."
            />
          </div>
        </div>
      </section>
    </>
  );
};

const styles: Record<string, React.CSSProperties> = {
  hero: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 40,
    alignItems: "center",
  },
  heading: {
    fontSize: 42,
    fontWeight: 700,
  },
  subtext: {
    marginTop: 16,
    fontSize: 18,
    color: "#555",
  },
  preview: {
    height: 260,
    borderRadius: 12,
    border: "2px dashed #cbd5e1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#fff",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: 20,
  },
};

export default Home;