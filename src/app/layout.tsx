import type { Metadata } from "next";
import Script from "next/script";
import { BOUNDARY, PRODUCT } from "@/lib/next-due";
import { publicBrand } from "@/lib/settings";
import "./globals.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  let company = PRODUCT;
  const description = `Next Topic keeps topics and due dates on a syllabus. NEXT_DUE files the soonest date that is today or later and skips dates before today. ${BOUNDARY}`;
  try {
    const brand = await publicBrand();
    company = brand.companyName;
  } catch {
    company = PRODUCT;
  }
  return {
    metadataBase: new URL(process.env.APP_URL || "http://localhost:3000"),
    title: { default: `${company} · The next due topic`, template: `%s · ${company}` },
    description,
    applicationName: company,
    openGraph: { type: "website", siteName: company, title: company, description },
    twitter: { card: "summary", title: company, description },
    keywords: ["syllabus", "due date", "next topic", "NEXT_DUE", "Next Topic", BOUNDARY],
  };
}

const themeBoot = `(function(){try{var k="nexttopic-theme";var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t="light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
        {children}
      </body>
    </html>
  );
}
