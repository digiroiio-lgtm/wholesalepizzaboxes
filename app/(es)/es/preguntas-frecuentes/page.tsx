import { FaqPage } from "@/components/FaqPage";
import { staticPage } from "@/lib/pages";
import { meta } from "@/lib/seo";

const page = staticPage("/es/preguntas-frecuentes");
export const metadata = meta(page);
export default function Page() {
  return <FaqPage page={page} />;
}
