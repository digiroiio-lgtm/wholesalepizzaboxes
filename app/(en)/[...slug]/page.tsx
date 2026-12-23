import { notFound } from "next/navigation";
import { ContentPage } from "@/components/ContentPage";
import { allPages, getPage } from "@/lib/content";
import { meta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => allPages().map((p) => ({ slug: p.path.slice(1).split("/") }));
const find = async (params: Props["params"]) => getPage("/" + (await params).slug.join("/"));

export async function generateMetadata({ params }: Props) {
  const page = await find(params);
  return page ? meta(page, page.type === "guide" ? "article" : "website") : {};
}
export default async function Page({ params }: Props) {
  const page = await find(params);
  if (!page) notFound();
  return <ContentPage page={page} />;
}
