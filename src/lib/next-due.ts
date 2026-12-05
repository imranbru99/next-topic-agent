import { isBeforeToday, startOfUtcDay } from "@/lib/dates";


export const PRODUCT = "Next Topic";
export const JOB_TYPE = "NEXT_DUE";
export const FILED_EXAMPLE = "Essays";
export const BOUNDARY =
  "Next Topic files the next due name on a syllabus. It does not grade work, set homework, or write to families.";

export type DueTopic = { title: string; dueOn: Date };

export function selectNextDue<T extends DueTopic>(topics: T[], today = new Date()): T | null {
  const floor = startOfUtcDay(today).getTime();
  const open = topics.filter((topic) => startOfUtcDay(topic.dueOn).getTime() >= floor);
  open.sort((a, b) => {
    const delta = startOfUtcDay(a.dueOn).getTime() - startOfUtcDay(b.dueOn).getTime();
    if (delta !== 0) return delta;
    return a.title.localeCompare(b.title);
  });
  return open[0] ?? null;
}

export function splitTopics<T extends DueTopic>(topics: T[], today = new Date()) {
  const skipped = topics
    .filter((topic) => isBeforeToday(topic.dueOn, today))
    .sort((a, b) => startOfUtcDay(a.dueOn).getTime() - startOfUtcDay(b.dueOn).getTime());
  const filed = selectNextDue(topics, today);
  const later = topics.filter((topic) => {
    if (isBeforeToday(topic.dueOn, today) || !filed) return false;
    return !(
      topic.title === filed.title && startOfUtcDay(topic.dueOn).getTime() === startOfUtcDay(filed.dueOn).getTime()
    );
  });
  later.sort((a, b) => startOfUtcDay(a.dueOn).getTime() - startOfUtcDay(b.dueOn).getTime() || a.title.localeCompare(b.title));
  return { skipped, filed, later };
}

export type Standing = "skipped" | "filed" | "later";

export function topicStanding(
  topic: DueTopic,
  syllabus: { filedTopic: string; filedDueOn: Date | null },
  today = new Date(),
): Standing {
  if (isBeforeToday(topic.dueOn, today)) return "skipped";
  if (
    syllabus.filedTopic === topic.title &&
    syllabus.filedDueOn &&
    startOfUtcDay(syllabus.filedDueOn).getTime() === startOfUtcDay(topic.dueOn).getTime()
  ) {
    return "filed";
  }
  return "later";
}

export function standingLabel(standing: Standing) {
  if (standing === "skipped") return "Skipped";
  if (standing === "filed") return "Filed";
  return "Later";
}

export function describeFiling(input: {
  email: string;
  title: string;
  skipped: string[];
  filed: string | null;
  later: string[];
  enabled: boolean;
}) {
  if (!input.enabled) {
    return `Skipped NEXT_DUE for ${input.email} on “${input.title}” because dueEnabled is off. The filed topic was not written.`;
  }
  const skipped = input.skipped.length ? `${input.skipped.join(", ")} (before today)` : "none";
  const later = input.later.length ? input.later.join(", ") : "none";
  const filed = input.filed ?? "none";
  return `NEXT_DUE for ${input.email} on “${input.title}”: skipped ${skipped}. Filed topic: ${filed}. Later: ${later}.`;
}
