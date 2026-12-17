import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "../../components/Sidebar";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});


export const metadata: Metadata = {
  title: "eugene | a builder",
  description: "Eugene's portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      
      <body className={`min-h-full flex flex-col ${inter.className}`}>
        <div className='flex flex-col md:flex-row gap-y-16 md:gap-x-16 min-h-screen px-6 py-4 sm:px-8 sm:py-8 md:px-12 md:py-12 lg:px-16 lg:py-12'>
          {/* Persistent sidebar */}
          <Sidebar />

          {/* Main page content that changes based on tab */}
          <main className='flex-1 md:w-2/3 2xl:w-3/4 tracking-tighter md:px-2 lg:px-8 xl:px-16'>
            { children }
          </main>
        </div> 
      </body>
    </html>
  );
}
