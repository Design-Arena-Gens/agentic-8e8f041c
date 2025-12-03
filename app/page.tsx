import Link from "next/link";

export default function Home() {
  return (
    <div className="hero">
      <h1>SAP Fiori: Create a Tile and Assign It to a TCode</h1>
      <p className="subtitle">
        A clear, screenshot-like walkthrough showing how to create a tile in the
        Fiori Launchpad and map it to a SAP GUI Transaction Code, then publish
        to end users.
      </p>
      <div className="grid">
        <section className="card" style={{ gridColumn: "span 12" }}>
          <div className="step">
            <div className="step-index">1</div>
            <div className="step-content">
              <h3>Understand the Flow</h3>
              <p>
                You will create a Catalog, add a Tile and Target Mapping (SAP
                GUI for Transaction), place the Tile in a Group, assign Catalog
                and Group to a Role (PFCG), then assign the Role to user(s).
              </p>
              <p>
                Start with the{" "}
                <Link href="/steps/overview" className="nav-link">
                  Overview
                </Link>{" "}
                or jump directly to{" "}
                <Link href="/steps/catalog" className="nav-link">
                  Create Catalog
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

