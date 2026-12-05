import { formatStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { markAllNotifications, markNotification } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export default async function NotificationsPage() {
  const user = await requireUser();
  const notes = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
  return (
    <>
      <div className="row-actions">
        <h1>Notices</h1>
        {notes.some((note) => !note.read) ? (
          <form action={markAllNotifications}>
            <button className="btn btn-ghost" type="submit">
              Mark all read
            </button>
          </form>
        ) : null}
      </div>
      {notes.length === 0 ? <p className="muted">No notices yet. A filed topic can leave one here.</p> : null}
      {notes.map((note) => (
        <article key={note.id} className="card">
          <h2>{note.title}</h2>
          <p>{note.body}</p>
          <p className="muted">
            {formatStamp(note.createdAt)} · {note.read ? "Read" : "Unread"}
          </p>
          {note.read ? null : (
            <form action={markNotification}>
              <input type="hidden" name="id" value={note.id} />
              <button className="btn btn-ghost" type="submit">
                Mark read
              </button>
            </form>
          )}
        </article>
      ))}
    </>
  );
}
