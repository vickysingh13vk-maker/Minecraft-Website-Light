import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shop-intro shop-not-found" data-tone="sky">
      <div className="shop-wrap">
        <h1 className="shop-title">Page not found</h1>
        <p>This page may have moved. You can head back home or explore both flavours.</p>
        <div className="shop-actions">
          <Link className="btn" href="/">Back to home</Link>
          <Link className="btn secondary" href="/products">Explore flavours</Link>
        </div>
      </div>
    </div>
  );
}
