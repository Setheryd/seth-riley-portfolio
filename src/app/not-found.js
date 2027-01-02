import Link from "next/link";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="section status-page">
      <p className="kicker">404</p>
      <h1>This route never made it to production</h1>
      <p className="lede">The page is missing, moved, or was never deployed. The rest of the site is still up.</p>
      <p><Link className="btn btn-primary" href="/">Back to Seth Riley</Link></p>
    </main>
  );
}
