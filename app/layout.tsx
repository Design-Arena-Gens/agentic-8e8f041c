export const metadata = {
  title: "SAP Fiori: Create Tile for TCode | Step-by-Step",
  description:
    "Guided tutorial to create a Fiori tile and map it to a SAP GUI transaction code (TCode), assign to catalog/group/role, and test in Launchpad.",
  metadataBase: new URL("https://agentic-8e8f041c.vercel.app")
};

import "./globals.css";
import Link from "next/link";
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <div className="navbar-inner container">
            <div className="brand">
              <div className="brand-badge" />
              <Link href="/">SAP Fiori Tile ? TCode</Link>
            </div>
            <div className="nav-links">
              <Link className="nav-link" href="/steps/overview">
                Overview
              </Link>
              <Link className="nav-link" href="/steps/catalog">
                Create Catalog
              </Link>
              <Link className="nav-link" href="/steps/target-mapping">
                Target Mapping
              </Link>
              <Link className="nav-link" href="/steps/group">
                Create Group
              </Link>
              <Link className="nav-link" href="/steps/role">
                Assign Role
              </Link>
              <Link className="nav-link" href="/steps/test">
                Test Tile
              </Link>
            </div>
          </div>
        </nav>
        <main className="container">{children}</main>
        <footer className="container footer">
          Built for education. Screens are illustrative vector mockups, not SAP
          copyrighted images.
        </footer>
      </body>
    </html>
  );
}

