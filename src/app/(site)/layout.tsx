import { SiteFooter, SiteHeader } from "@/components/shells";
import { publicBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  let supportEmail = "hello@nexttopic.test";
  try {
    supportEmail = (await publicBrand()).supportEmail;
  } catch {
    supportEmail = "hello@nexttopic.test";
  }
  return (
    <>
      <SiteHeader user={user} />
      <main id="main" className="wrap page">
        {children}
      </main>
      <SiteFooter supportEmail={supportEmail} />
    </>
  );
}
