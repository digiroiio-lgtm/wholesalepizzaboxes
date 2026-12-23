import { baseMetadata, baseViewport, Document } from "@/components/Document";
export const metadata = baseMetadata;
export const viewport = baseViewport;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Document lang="es">{children}</Document>;
}
