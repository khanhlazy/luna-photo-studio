import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";
import FloatingContactWidget from "@/components/contact-widget/FloatingContactWidget";
import { getContactSettings } from "@/lib/contact-settings";
import { getSettingsMap } from "@/lib/public-data";

export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const contactSettings = getContactSettings(await getSettingsMap());

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20">{children}</main>
      <Footer contactSettings={contactSettings} />
      <FloatingContactWidget contactSettings={contactSettings} />
    </>
  );
}
