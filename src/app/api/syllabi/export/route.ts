import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { formatIsoDate } from "@/lib/dates";
import { standingLabel, topicStanding } from "@/lib/next-due";
import { listSyllabi } from "@/lib/records";
import { getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  const rows = await listSyllabi(user);
  const table: Array<Array<string>> = [
    ["Syllabus", "Course", "Room", "Owner", "Email", "Topic", "Due", "Standing", "Filed topic", "Detail"],
  ];
  for (const syllabus of rows) {
    for (const topic of syllabus.topics) {
      table.push([
        syllabus.title,
        syllabus.course,
        syllabus.room,
        syllabus.owner.name,
        syllabus.owner.email,
        topic.title,
        formatIsoDate(topic.dueOn),
        standingLabel(topicStanding(topic, syllabus)),
        syllabus.filedTopic,
        topic.detail,
      ]);
    }
  }
  return new NextResponse(toCsv(table), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=\"next-topic.csv\"",
    },
  });
}
