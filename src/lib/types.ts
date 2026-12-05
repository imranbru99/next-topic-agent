export type AppRole = "ADMIN" | "STAFF" | "USER";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  address: string;
  notifyOnFile: boolean;
  role: AppRole;
  permissions: string[];
};

export type FormState = { error: string };

export type PersonOption = { id: string; name: string; email: string };

export function one(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] || "" : value || "";
}
