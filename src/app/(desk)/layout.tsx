import { headers } from "next/headers";
import { DeskShell } from "@/components/shells";
import { publicBrand } from "@/lib/settings";
import { requireUser } from "@/server/session";

export default async function DeskLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const path = (await headers()).get("x-pathname") || "/desk";
  const brand = await publicBrand();
  return (
    <DeskShell user={user} path={path} deskName={brand.deskName}>
      {children}
    </DeskShell>
  );
}
