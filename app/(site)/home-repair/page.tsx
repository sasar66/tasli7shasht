import ArticlePage from "@/components/ArticlePage";
import { articleMetadata } from "@/lib/articles";
import homeRepair from "@/lib/articles/home-repair";

export const metadata = articleMetadata(homeRepair);

export default function HomeRepairPage() {
  return <ArticlePage article={homeRepair} />;
}
