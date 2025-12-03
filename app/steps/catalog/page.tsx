import Image from "next/image";

export default function Catalog() {
  return (
    <div className="hero">
      <h1>Create a Business Catalog</h1>
      <p className="subtitle">
        In the Fiori Launchpad Content Manager (or Launchpad Designer in older
        systems), create a new custom Catalog to hold your Tile and Target
        Mapping.
      </p>
      <section className="card">
        <Image
          src="/images/catalog-create.svg"
          alt="Create a new catalog in Fiori Content Manager"
          width={1200}
          height={720}
          className="img"
        />
      </section>
      <section className="card">
        <div className="step">
          <div className="step-index">1</div>
          <div className="step-content">
            <h3>Open Content Manager</h3>
            <p>
              Open Fiori Launchpad, go to Content Administration ? Content
              Manager. Click Create ? Catalog. Provide ID (e.g.,
              Z_SD_TXN_LAUNCH) and Title (e.g., ?SD: Transaction Launchers?).
            </p>
          </div>
        </div>
        <div className="step" style={{ marginTop: 12 }}>
          <div className="step-index">2</div>
          <div className="step-content">
            <h3>Save</h3>
            <p>
              Save your new Catalog. You will add a Tile and a Target Mapping to
              this Catalog in the next step.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

