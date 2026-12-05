import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/dates";
import { requirePermission } from "@/server/session";

export default async function ContactPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("messages.read");
  const { id } = await params;
  const row = await prisma.contactMessage.findUnique({ where: { id } });
  if (!row) notFound();
  return (
    <>
      <p className="kicker">{formatStamp(row.createdAt)}</p>
      <h1>{row.subject}</h1>
      <p>
        {row.name} · {row.email}
      </p>
      <p>{row.message}</p>
    </>
  );
}
