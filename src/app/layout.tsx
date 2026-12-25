import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import Sidebar from "../../components/helper/Sidebar";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL("https://www.eugenetangkj.com"),

    title: "Eugene Tang KangJie",
    description: "Hi! I am Eugene, a software engineer and human-computer interaction (HCI) researcher, whose work lies in the intersection of technology, design, and social science. I am interested in how technology can be thoughtfully designed to address real-world needs and challenges.",

    alternates: {
        canonical: "/",
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
	<html
		lang="en"
		className={cn("h-full", "font-sans", geist.variable)}
	>
		<head>
			<meta name="viewport" content="width=device-width, initial-scale=1.0" />
		</head>
	
		<body className={`min-h-full flex flex-col ${inter.className}`}>
			<div className='flex flex-col md:flex-row gap-y-16 md:gap-x-16 min-h-screen mx-[5vw] py-4 sm:py-8 md:py-12 lg:py-12'>
				{/* Persistent sidebar */}
				<Sidebar />

				{/* Main page content that changes based on tab */}
				<main className='flex-1 md:w-2/3 2xl:w-3/4 tracking-tighter'>
					{ children }
				</main>
			</div> 
		</body>
	</html>
);
}
