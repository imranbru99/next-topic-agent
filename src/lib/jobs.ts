import { applyNextDue, parseNextPayload } from "@/lib/file-due";
import { prisma } from "@/lib/db";
import { JOB_TYPE } from "@/lib/next-due";

async function runJob(type: string, payload: string, actorId: string | null) {
  if (type !== JOB_TYPE) {
    throw new Error(`No handler is registered for job type ${type}.`);
  }
  const parsed = parseNextPayload(payload);
  return applyNextDue(parsed.syllabusId, actorId);
}

export async function enqueueNextDue(syllabusId: string, createdById: string) {
  const pending = await prisma.job.findMany({
    where: { type: JOB_TYPE, status: "pending" },
    select: { id: true, payload: true },
  });
  const duplicate = pending.find((job) => {
    try {
      return parseNextPayload(job.payload).syllabusId === syllabusId;
    } catch {
      return false;
    }
  });
  if (duplicate) return null;

  return prisma.job.create({
    data: {
      type: JOB_TYPE,
      payload: JSON.stringify({ syllabusId }),
      status: "pending",
      runAt: new Date(),
      createdById,
    },
  });
}

export async function processDueJobs(now = new Date(), onlyId?: string) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now }, ...(onlyId ? { id: onlyId } : {}) },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      const result = await runJob(job.type, job.payload, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
