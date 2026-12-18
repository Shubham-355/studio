import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Not found · Odysseys" };

// An address that leads nowhere: the night sea from the end of the page, with a way back to the start.
export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        padding: "32px 16px",
        background: "linear-gradient(180deg, #141B33 0%, #1B2444 58%, #0E1014 100%)",
        color: "var(--cream)",
        textAlign: "center",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        <span style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: ".16em", textTransform: "uppercase", opacity: 0.72 }}>404</span>
        <h1 style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 400, fontSize: "clamp(40px, 7vw, 80px)", lineHeight: 1.02, letterSpacing: "-0.01em", textWrap: "balance" }}>
          This page is not <em>on the map.</em>
        </h1>
        <p style={{ margin: 0, fontFamily: "var(--sans)", fontSize: 17, lineHeight: 1.5, maxWidth: "28em", opacity: 0.86 }}>
          The address may have changed, or the page never set sail.
        </p>
        <Link
          href="/"
          style={{ marginTop: 10, padding: "14px 26px", borderRadius: 999, background: "var(--red)", color: "var(--cream)", fontFamily: "var(--sans)", fontSize: 15, fontWeight: 500, textDecoration: "none" }}
        >
          Back to the start
        </Link>
      </div>
    </main>
  );
}
