import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Forbidden",
  description: "This Next Topic account cannot open that page.",
};

export default function ForbiddenPage() {
  return (
    <article className="prose">
      <p className="kicker">Forbidden</p>
      <h1>This account cannot open that page</h1>
      <p>
        You are signed in, and the role does not include that action. A member cannot open the office. A staff account
        cannot edit roles and cannot delete users. Those checks run in the server actions, not only in the menu.
      </p>
      <p>
        <Link href="/desk">Return to the desk</Link>
      </p>
    </article>
  );
}
