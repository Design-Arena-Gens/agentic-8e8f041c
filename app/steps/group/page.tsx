import Image from "next/image";

export default function Group() {
  return (
    <div className="hero">
      <h1>Create a Group and Add the Tile</h1>
      <p className="subtitle">
        Groups control which tiles are shown on the Launchpad home. Create a
        custom Group and add your new Tile.
      </p>
      <section className="card">
        <Image
          src="/images/group-add-tile.svg"
          alt="Create a group and add the tile"
          width={1200}
          height={700}
          className="img"
        />
      </section>
      <section className="card">
        <div className="step">
          <div className="step-index">1</div>
          <div className="step-content">
            <h3>Create Group</h3>
            <p>
              In Content Manager ? Groups ? Create. Name it (e.g., ?Sales ?
              GUI Transactions?).
            </p>
          </div>
        </div>
        <div className="step" style={{ marginTop: 12 }}>
          <div className="step-index">2</div>
          <div className="step-content">
            <h3>Add Tile to Group</h3>
            <p>
              Click Add ? From Catalogs ? select your Catalog ? choose the Tile
              ?Create Sales Order (VA01)? ? Add.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

