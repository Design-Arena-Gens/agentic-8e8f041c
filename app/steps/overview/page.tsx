import Image from "next/image";
import Link from "next/link";

export default function Overview() {
  return (
    <div className="hero">
      <h1>Overview: From Tile to TCode</h1>
      <p className="subtitle">
        You will use the Fiori Launchpad Content tools to create a Catalog and
        Group, add a Tile that launches a SAP GUI Transaction (TCode), create a
        Target Mapping to bind the TCode, then authorize users via a Role.
      </p>
      <section className="card">
        <Image
          src="/images/flp-overview.svg"
          alt="Fiori Launchpad overview of catalogs, groups, roles, and users"
          width={1200}
          height={640}
          className="img"
          priority
        />
      </section>
      <div className="grid">
        <section className="card" style={{ gridColumn: "span 12" }}>
          <div className="step">
            <div className="step-index">1</div>
            <div className="step-content">
              <h3>Create/Select a Catalog</h3>
              <p>
                Catalogs hold Tiles and Target Mappings. Users receive Tiles
                through Roles that include the Catalog.
              </p>
              <Link href="/steps/catalog" className="nav-link">
                Go to Create Catalog
              </Link>
            </div>
          </div>
        </section>
        <section className="card" style={{ gridColumn: "span 12" }}>
          <div className="step">
            <div className="step-index">2</div>
            <div className="step-content">
              <h3>Add Tile + Target Mapping</h3>
              <p>
                Create a Static Tile and a Target Mapping of type SAP GUI
                Transaction pointing to your TCode (e.g., VA01).
              </p>
              <Link href="/steps/target-mapping" className="nav-link">
                Configure Target Mapping
              </Link>
            </div>
          </div>
        </section>
        <section className="card" style={{ gridColumn: "span 12" }}>
          <div className="step">
            <div className="step-index">3</div>
            <div className="step-content">
              <h3>Place Tile in a Group</h3>
              <p>
                Groups control what Tiles appear on the user&apos;s Launchpad
                home.
              </p>
              <Link href="/steps/group" className="nav-link">
                Create Group and Add Tile
              </Link>
            </div>
          </div>
        </section>
        <section className="card" style={{ gridColumn: "span 12" }}>
          <div className="step">
            <div className="step-index">4</div>
            <div className="step-content">
              <h3>Authorize with a Role</h3>
              <p>
                Assign the Catalog and Group to a PFCG Role and assign it to
                users.
              </p>
              <Link href="/steps/role" className="nav-link">
                Assign Role to Users
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

