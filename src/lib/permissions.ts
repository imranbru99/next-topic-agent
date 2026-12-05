export const PERMISSIONS = [
  {
    key: "syllabi.read.own",
    name: "Read own syllabi",
    description: "View the signed-in person's syllabi, topic due dates, and the filed next topic.",
  },
  {
    key: "syllabi.write.own",
    name: "Edit own syllabi",
    description: "Open a syllabus, add topics with due dates, and run NEXT_DUE on that syllabus.",
  },
  {
    key: "syllabi.read.all",
    name: "Read every syllabus",
    description: "View syllabi and filed topics for every person on this install.",
  },
  {
    key: "syllabi.write.all",
    name: "Edit every syllabus",
    description: "Add, update, and remove syllabi and topics for any person.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names, contact details, and role assignment.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account and its syllabi. Admins only.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the NEXT_DUE queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due NEXT_DUE jobs and enqueue a syllabus.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change install settings, including the dueEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing cards, quotes, and the media register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.syllabi",
    name: "Export every syllabus",
    description: "Download a CSV of every person's topics, due dates, and filed topics.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["syllabi.read.own", "syllabi.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isDeskRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}

export function isAdmin(user: { role: string }) {
  return user.role === "ADMIN";
}
