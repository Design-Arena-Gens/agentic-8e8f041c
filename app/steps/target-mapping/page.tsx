import Image from "next/image";

export default function TargetMapping() {
  return (
    <div className="hero">
      <h1>Add Tile and Target Mapping (SAP GUI Transaction)</h1>
      <p className="subtitle">
        Add a Static App Launcher tile, then create a Target Mapping that opens
        a SAP GUI transaction (e.g., VA01) using SAP GUI for HTML.
      </p>
      <section className="card">
        <Image
          src="/images/tile-static.svg"
          alt="Create Static App Launcher tile in the catalog"
          width={1200}
          height={560}
          className="img"
        />
      </section>
      <section className="card">
        <div className="step">
          <div className="step-index">1</div>
          <div className="step-content">
            <h3>Add a Static Tile</h3>
            <p>
              In your Catalog, choose Add ? App Launcher Tile ? Static. Enter
              Title ?Create Sales Order (VA01)?, Subtitle optional, and an Icon
              such as <code>sap-icon://document-text</code>.
            </p>
          </div>
        </div>
      </section>
      <section className="card">
        <Image
          src="/images/target-mapping-gui.svg"
          alt="Target Mapping for SAP GUI Transaction"
          width={1200}
          height={760}
          className="img"
        />
      </section>
      <section className="card">
        <div className="step">
          <div className="step-index">2</div>
          <div className="step-content">
            <h3>Create Target Mapping</h3>
            <p>
              In the same Catalog, go to Target Mappings ? Create. Use the
              following example values:
            </p>
            <ul>
              <li>
                <b>Semantic Object</b>: <code>Z_GUI_TRAN</code> (custom)
              </li>
              <li>
                <b>Action</b>: <code>display</code>
              </li>
              <li>
                <b>Title</b>: <code>Create Sales Order (VA01)</code>
              </li>
              <li>
                <b>Application Type</b>: <code>SAP GUI</code>
              </li>
              <li>
                <b>Transaction</b>: <code>VA01</code>
              </li>
              <li>
                <b>System Alias</b>: choose the backend alias (e.g., <code>S4H</code>)
              </li>
              <li>
                <b>GUI Type</b>: <code>GUI for HTML</code> (WebGUI)
              </li>
            </ul>
            <p>
              Save. Link the Tile to this Target Mapping by assigning the same
              Semantic Object and Action in the Tile&apos;s navigation settings,
              if required by your tool version.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

