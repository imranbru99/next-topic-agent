import Link from "next/link";
import { notFound } from "next/navigation";
import { TopicTable } from "@/components/topic-table";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AdminSyllabusPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("syllabi.read.all");
  const { id } = await params;
  const syllabus = await prisma.syllabus.findUnique({
    where: { id },
    include: { owner: true, topics: { orderBy: [{ dueOn: "asc" }, { title: "asc" }] } },
  });
  if (!syllabus) notFound();
  return (
    <>
      <div className="row-actions">
        <h1>{syllabus.title}</h1>
        <Link className="btn btn-ghost" href={`/admin/syllabi/${syllabus.id}/edit`}>
          Edit
        </Link>
        <Link className="btn btn-ghost" href={`/syllabi/${syllabus.id}`}>
          Open on the desk
        </Link>
      </div>
      <p>
        {syllabus.course} · {syllabus.owner.name} · {syllabus.owner.email}
      </p>
      {syllabus.filedTopic ? (
        <p>
          Filed topic <span className="filed-name">{syllabus.filedTopic}</span>
        </p>
      ) : (
        <p>No topic is filed.</p>
      )}
      <TopicTable syllabus={syllabus} />
    </>
  );
}
