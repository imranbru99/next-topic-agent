import type { Metadata } from "next";
import { ActionForm } from "@/components/forms";
import { register } from "@/server/auth-actions";

export const metadata: Metadata = {
  title: "Open a desk",
  description: "Create a Next Topic account and start a syllabus.",
};

export default function RegisterPage() {
  return (
    <article className="stack prose">
      <p className="kicker">Register</p>
      <h1>Open a desk</h1>
      <p>A new account is a USER. You can keep your own syllabi. An admin can later change a role.</p>
      <ActionForm action={register}>
        <label>
          Name
          <input name="name" required minLength={2} />
        </label>
        <label>
          Email
          <input name="email" type="email" required />
        </label>
        <label>
          Password
          <input name="password" type="password" required minLength={8} maxLength={72} />
        </label>
        <button className="btn btn-ink" type="submit">
          Create the account
        </button>
      </ActionForm>
    </article>
  );
}
