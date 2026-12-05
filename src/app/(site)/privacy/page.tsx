import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Next Topic stores accounts, syllabi, and contact messages on this install.",
};

export default function PrivacyPage() {
  return (
    <article className="prose">
      <p className="kicker">Privacy</p>
      <h1>What stays on this install</h1>
      <p>
        Next Topic stores accounts, syllabi, topics, notices, audit rows, journal posts, and contact messages in a
        SQLite file on the machine that runs the app. Passwords are stored as bcrypt hashes. The session is an HS256
        JWT in an httpOnly cookie. The cookie is not readable by page scripts.
      </p>
      <p>
        The desk does not sell data, does not send email, and does not pass syllabus text to a model. A contact message
        is saved for the office to read. If a message contains a phrase asking for urgent help with self-harm, it is
        not stored and the writer is shown a short support note.
      </p>
      <p>
        You can ask an admin to correct your name, phone, and address, or you can edit them on your profile. Deleting
        an account removes that person’s syllabi. Only an admin can delete an account, and the last active admin cannot
        be removed.
      </p>
      <p>Support mail for this product is listed in the footer. The publisher is Imran Ahmed, me@imrandev.bd.</p>
    </article>
  );
}
