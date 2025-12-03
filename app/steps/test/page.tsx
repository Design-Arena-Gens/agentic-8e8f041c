import Image from "next/image";

export default function Test() {
  return (
    <div className="hero">
      <h1>Test the Tile in Fiori Launchpad</h1>
      <p className="subtitle">
        After role assignment, the user logs in to the Fiori Launchpad. The Tile
        appears in the assigned Group and launches the TCode via SAP GUI for
        HTML.
      </p>
      <section className="card">
        <Image
          src="/images/flp-test.svg"
          alt="Tile visible on Fiori Launchpad group and launching WebGUI"
          width={1200}
          height={760}
          className="img"
        />
      </section>
      <section className="card">
        <div className="step">
          <div className="step-index">1</div>
          <div className="step-content">
            <h3>Refresh and Check Group</h3>
            <p>
              Log into Fiori Launchpad. Ensure the Group is visible; use the
              &quot;User Menu / App Finder&quot; if needed to add it.
            </p>
          </div>
        </div>
        <div className="step" style={{ marginTop: 12 }}>
          <div className="step-index">2</div>
          <div className="step-content">
            <h3>Launch the Tile</h3>
            <p>
              Click the Tile. WebGUI opens and navigates to the configured
              Transaction (e.g., VA01). If it does not, verify Target Mapping,
              System Alias, and role authorizations.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

