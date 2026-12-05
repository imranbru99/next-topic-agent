import type { Metadata } from "next";
import { ActionForm } from "@/components/forms";
import { one } from "@/lib/types";
import { login } from "@/server/auth-actions";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to the Next Topic desk.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const query = await searchParams;
  const next = one(query.next) || "/desk";
  return (
    <article className="stack" style={{ maxWidth: "32rem" }}>
      <p className="kicker">Sign in</p>
      <h1>Open your grid</h1>
      <ActionForm action={login}>
        <input type="hidden" name="next" value={next.startsWith("/") ? next : "/desk"} />
        <label>
          Email
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          Password
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        <button className="btn btn-ink" type="submit">
          Sign in
        </button>
      </ActionForm>
      <div className="note">
        <p style={{ marginTop: 0 }}>Sample accounts on this install</p>
        <p>admin@nexttopic.test / Admin12345!</p>
        <p>staff@nexttopic.test / Staff12345!</p>
        <p style={{ marginBottom: 0 }}>user@nexttopic.test / User12345!</p>
      </div>
    </article>
  );
}
