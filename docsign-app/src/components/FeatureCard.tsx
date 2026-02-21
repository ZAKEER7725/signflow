import React from "react";

interface Props {
  title: string;
  description: string;
}

const FeatureCard: React.FC<Props> = ({ title, description }) => {
  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      <p style={{ marginTop: 10, color: "#555" }}>{description}</p>
    </div>
  );
};

const styles = {
  card: {
    background: "#fff",
    padding: 24,
    borderRadius: 12,
    border: "1px solid #e5e7eb",
  } as React.CSSProperties,
};

export default FeatureCard;