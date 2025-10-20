import "@/styles/globals.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Audit CMS",
  description: "Audit CMS",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <html lang="en"><body>{children}</body>
    
    </html>;
}
