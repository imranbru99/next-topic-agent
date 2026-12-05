import { can } from "@/lib/permissions";
import type { SessionUser } from "@/lib/types";

export function canReadSyllabus(user: SessionUser, ownerId: string) {
  if (can(user, "syllabi.read.all")) return true;
  return user.id === ownerId && can(user, "syllabi.read.own");
}

export function canWriteSyllabus(user: SessionUser, ownerId: string) {
  if (can(user, "syllabi.write.all")) return true;
  return user.id === ownerId && can(user, "syllabi.write.own");
}
