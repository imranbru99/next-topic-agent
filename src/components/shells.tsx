import Link from "next/link";
import { Logo } from "@/components/bits";
import { ThemeToggle } from "@/components/theme-toggle";
import { BOUNDARY } from "@/lib/next-due";
import type { SessionUser } from "@/lib/types";
import { logout } from "@/server/auth-actions";

const PUBLIC = [
  ["/about", "About"],
  ["/the-grid", "The grid"],
  ["/how-next-due-works", "NEXT_DUE"],
  ["/dates-before-today", "Past dates"],
  ["/features", "Features"],
  ["/pricing", "Pricing"],
  ["/blog", "Journal"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
] as const;

export function SiteHeader({ user }: { user: SessionUser | null }) {
  return (
    <header className="topbar">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="topbar-inner">
        <Logo />
        <nav className="public-nav" aria-label="Public">
          {PUBLIC.map(([href, label]) => (
            <Link key={href} className="public-link" href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="bar-actions">
          <ThemeToggle />
          {user ? (
            <Link className="btn btn-quiet" href="/desk">
              Open the desk
            </Link>
          ) : (
            <>
              <Link className="btn btn-ghost" href="/login">
                Sign in
              </Link>
              <Link className="btn btn-quiet" href="/register">
                Open a desk
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ supportEmail }: { supportEmail: string }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p style={{ maxWidth: "40rem", margin: 0 }}>
          Next Topic keeps a syllabus of topics and due dates. NEXT_DUE files the topic whose due date is the soonest
          day that is today or later. Dates before today are skipped. {BOUNDARY} Desk mail: {supportEmail}. Software
          contact: Imran Ahmed, <a href="mailto:me@imrandev.bd">me@imrandev.bd</a>.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-3">
          <Link href="/plain-language">Plain language</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/accessibility">Access</Link>
          <Link href="/server-error">Server note</Link>
          <a href="https://github.com/imranbru99">GitHub</a>
        </nav>
      </div>
    </footer>
  );
}

const DESK = [
  ["/desk", "Today"],
  ["/syllabi", "Syllabi"],
  ["/syllabi/new", "New syllabus"],
  ["/topics", "Topics"],
  ["/filed", "Filed row"],
  ["/skipped", "Skipped"],
  ["/grid", "Month grid"],
  ["/export", "CSV"],
  ["/guide", "Guide"],
  ["/notifications", "Notices"],
  ["/profile", "Profile"],
  ["/settings", "Password"],
] as const;

const OFFICE = [
  ["/admin", "Office"],
  ["/admin/syllabi", "Syllabi"],
  ["/admin/topics", "Topics"],
  ["/admin/users", "People"],
  ["/admin/roles", "Roles"],
  ["/admin/permissions", "Permissions"],
  ["/admin/jobs", "Jobs"],
  ["/admin/settings", "Settings"],
  ["/admin/audit", "Audit"],
  ["/admin/blog", "Journal"],
  ["/admin/contacts", "Messages"],
  ["/admin/notifications", "Notices"],
  ["/admin/pricing", "Pricing"],
  ["/admin/testimonials", "Quotes"],
  ["/admin/media", "Media"],
  ["/admin/export", "CSV"],
] as const;

function activeHref(path: string, links: readonly (readonly [string, string])[]) {
  return links
    .filter(([href]) => path === href || (href !== "/admin" && href !== "/desk" && path.startsWith(`${href}/`)))
    .sort((a, b) => b[0].length - a[0].length)[0]?.[0];
}

export function DeskShell({
  user,
  path,
  deskName,
  children,
}: {
  user: SessionUser;
  path: string;
  deskName: string;
  children: React.ReactNode;
}) {
  const current = activeHref(path, DESK);
  return (
    <div className="desk">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <aside className="spine">
        <Logo href="/desk" />
        <p className="muted" style={{ color: "#d5e2f4", marginBottom: 0 }}>
          {user.name}
          <br />
          {user.role}
        </p>
        <nav aria-label="Desk">
          {DESK.map(([href, label]) => (
            <Link key={href} className="nav-link" href={href} aria-current={current === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
          {user.role !== "USER" ? (
            <Link className="nav-link" href="/admin">
              Office
            </Link>
          ) : null}
        </nav>
        <form action={logout} style={{ marginTop: "1rem" }}>
          <button className="btn btn-ghost" type="submit">
            Sign out
          </button>
        </form>
      </aside>
      <div>
        <div className="band">
          <strong>{deskName}</strong>
          <ThemeToggle />
        </div>
        <main id="main" className="sheet stack">
          {children}
          <p className="muted">{BOUNDARY}</p>
        </main>
      </div>
    </div>
  );
}

export function AdminShell({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  const current = activeHref(path, OFFICE);
  return (
    <div className="desk">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <aside className="rail">
        <Logo href="/admin" />
        <p className="muted" style={{ color: "#d5e2f4", marginBottom: 0 }}>
          {user.name}
          <br />
          {user.role}
        </p>
        <nav aria-label="Office">
          {OFFICE.map(([href, label]) => (
            <Link key={href} className="nav-link" href={href} aria-current={current === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
          <Link className="nav-link" href="/desk">
            Desk
          </Link>
        </nav>
        <form action={logout} style={{ marginTop: "1rem" }}>
          <button className="btn btn-ghost" type="submit">
            Sign out
          </button>
        </form>
      </aside>
      <div>
        <div className="band">
          <strong>Office</strong>
          <ThemeToggle />
        </div>
        <main id="main" className="sheet stack">
          {children}
        </main>
      </div>
    </div>
  );
}
