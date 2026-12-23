import { notFound } from "next/navigation";
import { ContentPage } from "@/components/ContentPage";
import { allPages, getPage } from "@/lib/content";
import { meta } from "@/lib/seo";

type Props = { params: Promise<{ slug?: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => allPages("es").map((p) => ({ slug: p.path.split("/").slice(2) }));
const find = async (params: Props["params"]) => getPage(["/es", ...((await params).slug ?? [])].join("/"));

export async function generateMetadata({ params }: Props) {
  const page = await find(params);
  return page ? meta(page, page.type === "guide" ? "article" : "website") : {};
}
export default async function Page({ params }: Props) {
  const page = await find(params);
  if (!page) notFound();
  return <ContentPage page={page} />;
}
