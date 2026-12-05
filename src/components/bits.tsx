import Link from "next/link";
import { errorNote } from "@/lib/errors";
import { standingLabel, type Standing } from "@/lib/next-due";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="brand">
      <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
        <rect className="cell" x="2" y="2" width="8" height="8" />
        <rect className="cell" x="12" y="2" width="8" height="8" />
        <rect className="cell" x="22" y="2" width="8" height="8" />
        <rect className="cell-hot" x="2" y="12" width="28" height="8" />
        <rect className="cell" x="2" y="22" width="8" height="8" />
        <rect className="cell" x="12" y="22" width="8" height="8" />
        <rect className="cell" x="22" y="22" width="8" height="8" />
      </svg>
      <span>Next Topic</span>
    </Link>
  );
}

export function Flash({
  saved,
  error,
  extra,
}: {
  saved?: string;
  error?: string;
  extra?: string;
}) {
  const note = errorNote(error);
  if (!saved && !note && !extra) return null;
  const text = note || extra || "Saved.";
  return <p className={note ? "flash flash-bad" : "flash"}>{text}</p>;
}

export function StandingPill({ standing }: { standing: Standing }) {
  return <span className={standing === "filed" ? "pill pill-filed" : "pill"}>{standingLabel(standing)}</span>;
}
