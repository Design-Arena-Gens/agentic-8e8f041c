import Image from "next/image";

export default function Role() {
  return (
    <div className="hero">
      <h1>Assign Catalog and Group to a Role (PFCG)</h1>
      <p className="subtitle">
        Create or edit a PFCG role that includes your Catalog and Group, then
        assign it to the target users so they receive the tile.
      </p>
      <section className="card">
        <Image
          src="/images/role-pfcg.svg"
          alt="Assign catalog and group to a PFCG role"
          width={1200}
          height={740}
          className="img"
        />
      </section>
      <section className="card">
        <div className="step">
          <div className="step-index">1</div>
          <div className="step-content">
            <h3>Open PFCG</h3>
            <p>
              In SAP GUI, run transaction <code>PFCG</code>. Create a Single
              Role (e.g., Z_FIORI_SD_GUI_TXN) or open an existing role.
            </p>
          </div>
        </div>
        <div className="step" style={{ marginTop: 12 }}>
          <div className="step-index">2</div>
          <div className="step-content">
            <h3>Menu / Authorization</h3>
            <p>
              In the Role menu, add your Catalog and Group (depending on your
              S/4HANA release this is via &quot;Menu&quot; or &quot;SAP Fiori
              Launchpad&quot; tabs). Generate authorizations as needed.
            </p>
          </div>
        </div>
        <div className="step" style={{ marginTop: 12 }}>
          <div className="step-index">3</div>
          <div className="step-content">
            <h3>User Assignment</h3>
            <p>
              On the User tab, assign your target user IDs. Save. Users may need
              to log off/on for changes to apply.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

