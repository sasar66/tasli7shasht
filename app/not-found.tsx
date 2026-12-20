import Link from "next/link";
import { PageContainer, Panel, WhatsAppButton, buttonStyles } from "@/components/ui";
import SiteChrome from "@/components/SiteChrome";

export default function NotFound() {
  return (
    <SiteChrome>
    <PageContainer narrow>
      <Panel className="space-y-5 text-center">
        <p className="text-6xl font-extrabold text-sky-400">404</p>
        <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
          الصفحة غير موجودة
        </h1>
        <p className="text-slate-300">
          الرابط الذي فتحته غير صحيح أو تم نقله. يمكنك العودة للرئيسية أو التواصل معنا مباشرة.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href="/" title="العودة للرئيسية" className={buttonStyles.primary}>
            العودة للرئيسية
          </Link>
          <WhatsAppButton />
        </div>
      </Panel>
    </PageContainer>
    </SiteChrome>
  );
}
