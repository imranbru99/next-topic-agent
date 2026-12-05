import Link from "next/link";
import { StandingPill } from "@/components/bits";
import { formatIsoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { topicStanding } from "@/lib/next-due";
import { requirePermission } from "@/server/session";

export default async function AdminTopicsPage() {
  await requirePermission("syllabi.read.all");
  const topics = await prisma.topic.findMany({
    include: { syllabus: true },
    orderBy: [{ dueOn: "asc" }, { title: "asc" }],
  });
  return (
    <>
      <h1>Topics</h1>
      <div className="table-wrap">
        <table className="grid-table">
          <thead>
            <tr>
              <th>Topic</th>
              <th>Syllabus</th>
              <th>Due</th>
              <th>Standing</th>
            </tr>
          </thead>
          <tbody>
            {topics.map((topic) => {
              const standing = topicStanding(topic, topic.syllabus);
              return (
                <tr key={topic.id} className={standing === "filed" ? "row-next" : undefined}>
                  <td>{topic.title}</td>
                  <td>
                    <Link href={`/admin/syllabi/${topic.syllabusId}`}>{topic.syllabus.title}</Link>
                  </td>
                  <td>{formatIsoDate(topic.dueOn)}</td>
                  <td>
                    <StandingPill standing={standing} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
