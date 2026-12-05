import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/dates";
import { requirePermission } from "@/server/session";

export default async function AdminNotificationsPage() {
  await requirePermission("notifications.read");
  const notes = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: true },
    take: 80,
  });
  return (
    <>
      <h1>Notices</h1>
      {notes.length === 0 ? <p>No notices yet.</p> : null}
      {notes.map((note) => (
        <article key={note.id} className="card">
          <h2>{note.title}</h2>
          <p>{note.body}</p>
          <p className="muted">
            {note.user.email} · {formatStamp(note.createdAt)} · {note.read ? "Read" : "Unread"}
          </p>
        </article>
      ))}
    </>
  );
}
