import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.wrapper}>
        <h2 style={styles.logo}>DocuSignX</h2>

        <div style={styles.links}>
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">Login</a>
          <button className="btn-primary">Get Started</button>
        </div>
      </div>
    </nav>
  );
};

const styles: Record<string, React.CSSProperties> = {
  nav: {
    borderBottom: "1px solid #e5e7eb",
    background: "#fff",
  },
  wrapper: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    height: 70,
  },
  logo: {
    fontWeight: 700,
  },
  links: {
    display: "flex",
    gap: 20,
    alignItems: "center",
  },
};

export default Navbar;