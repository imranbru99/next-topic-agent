import Link from "next/link";
import { StandingPill } from "@/components/bits";
import { dayOffset, formatIsoDate, offsetLabel } from "@/lib/dates";
import { topicStanding } from "@/lib/next-due";

export function TopicTable({
  syllabus,
  linkTopics = false,
}: {
  syllabus: {
    id: string;
    filedTopic: string;
    filedDueOn: Date | null;
    topics: { id: string; title: string; dueOn: Date; detail: string }[];
  };
  linkTopics?: boolean;
}) {
  if (!syllabus.topics.length) {
    return <p className="muted">No topics yet. Add a name and a due date.</p>;
  }
  return (
    <div className="table-wrap">
      <table className="grid-table">
        <thead>
          <tr>
            <th>Topic</th>
            <th>Due</th>
            <th>Standing</th>
            <th>Detail</th>
          </tr>
        </thead>
        <tbody>
          {syllabus.topics.map((topic) => {
            const standing = topicStanding(topic, syllabus);
            return (
              <tr key={topic.id} className={standing === "filed" ? "row-next" : undefined}>
                <td>
                  {linkTopics ? (
                    <Link href={`/syllabi/${syllabus.id}/topics/${topic.id}/edit`}>{topic.title}</Link>
                  ) : (
                    topic.title
                  )}
                </td>
                <td>
                  {formatIsoDate(topic.dueOn)}{" "}
                  <span className={standing === "filed" ? undefined : "muted"}>({offsetLabel(dayOffset(topic.dueOn))})</span>
                </td>
                <td>
                  <StandingPill standing={standing} />
                </td>
                <td>{topic.detail}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
