/**
 * Main content to be displayed in the page, beside the sidebar.
 */

"use client"

import { useState, useEffect } from "react";
import { Home } from "../../components/pages/Home";
import { Code } from "../../components/pages/Code";
import { Research } from "../../components/pages/Research";
import { Design } from "../../components/pages/Design";
import { Service } from "../../components/pages/Service";

export default function Page() {
	//Constant to represent the hashes used
	const pages: Record<string, React.ReactNode> = {
		home: <Home />,
		code: <Code />,
		research: <Research />,
		design: <Design />,
		service: <Service />
	};


	//Track which is the current page the user is on
	const [currentPage, setCurrentPage] = useState("home");

	//Detect changes in current page
	useEffect(() => {
		const updatePage = () => {
			const hash = window.location.hash.slice(1);
			setCurrentPage(hash || "home");
		}

		//Runs once when the component mounts
		updatePage();

		//Detect changes in hash, when user clicks on an anchor link
		window.addEventListener("hashchange", updatePage);

		//Clean-up function that runs when component unmounts
		return () => {
			window.removeEventListener("hashchange", updatePage);
		}
	}, []);


	//Effect to scroll up to the page when change tabs
	useEffect(() => {
		window.scrollTo({
			top: 0,
			left: 0,
			behavior: "instant"
		});
	}, [currentPage]);

	
	//Return the component
	return (
		<main>
			{pages[currentPage] ?? <Home />}
		</main>

	);



}

