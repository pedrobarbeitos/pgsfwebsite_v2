import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { Toaster } from "sonner";
import "@/styles/styles.sass";
import Navbar from "./components/Navbar/navbar";
import "./layout.scss";
import { siteUrl } from "./lib/site";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: {
    siteName: "PGSF Architects",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/B05.jpg", width: 2254, height: 1765 }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <body className={roboto.className}>
        <div className="layoutContainer">
          <Navbar />
        </div>
        {children}
        <Toaster position="bottom-center" duration={8000} />
      </body>
    </html>
  );
}
