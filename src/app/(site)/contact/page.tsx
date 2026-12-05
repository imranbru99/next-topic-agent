import type { Metadata } from "next";
import { ActionForm } from "@/components/forms";
import { Flash } from "@/components/bits";
import { one } from "@/lib/types";
import { sendMessage } from "@/server/contact-actions";
import { getSessionUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to the Next Topic desk. Messages are stored for the office. No email is sent.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const query = await searchParams;
  const user = await getSessionUser();
  return (
    <article className="stack prose">
      <p className="kicker">Contact</p>
      <h1>Write to the desk</h1>
      <p>
        The form stores a message in this install. It does not send email. The office reads messages under Admin,
        Messages. For the publisher, write to Imran Ahmed at me@imrandev.bd.
      </p>
      <Flash saved={one(query.saved)} extra={query.saved ? "The desk has the message." : ""} />
      <ActionForm action={sendMessage}>
        <label>
          Name
          <input name="name" required defaultValue={user?.name || ""} />
        </label>
        <label>
          Email
          <input name="email" type="email" required defaultValue={user?.email || ""} />
        </label>
        <label>
          Subject
          <input name="subject" required />
        </label>
        <label>
          Message
          <textarea name="message" required />
        </label>
        <button className="btn btn-ink" type="submit">
          Send the message
        </button>
      </ActionForm>
    </article>
  );
}
