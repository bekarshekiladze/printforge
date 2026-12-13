import type { Metadata } from "next";
import "@/app/styles/globals.css";
import { geistMono, geistSans } from "@/app/styles/fonts";
import { Navbar } from "@/widgets/navbar";

export const metadata: Metadata = {
  title: "Print Forge",
  description: "Service shop for printing 3d figures",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex flex-col min-h-full">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
