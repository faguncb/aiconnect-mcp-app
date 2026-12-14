import Link from "next/link";
import { AskDock } from "./AskDock";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="wordmark">
        Bright Desk
      </Link>
      <div className="header-actions">
        <nav aria-label="Topics">
          <Link href="/topics/work-force-energy">Physics</Link>
          <Link href="/topics/number-system-powers">Algebra</Link>
        </nav>
        <AskDock />
      </div>
    </header>
  );
}
