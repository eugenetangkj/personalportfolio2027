/**
 * Sidebar component that is used across all pages in the site.
 * On mobile/tablet, only the sticky navigation bar is displayed.
 * On desktop, the full sidebar is displayed.
 */

"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { navbarStyles, commonStyles } from "../../lib/styles";

export default function Sidebar() {
    //Constants used for navbar
    const navItems = [
        { name: "Home", href: "#home" },
        { name: "Code", href: "#code" },
        { name: "Research", href: "#research" },
        { name: "Design", href: "#design" },
        { name: "Service", href: "#service" },
    ];

    //Track the current page
    const [activePage, setActivePage] = useState("home");

    //Add event listener to update state when tab changes
    useEffect(() => {
        const updatePage = () => {
            setActivePage(
                window.location.hash.slice(1) || "home"
            );
        };

        updatePage();

        window.addEventListener("hashchange", updatePage);

        return () => {
            window.removeEventListener("hashchange", updatePage);
        };
    }, []);

    //Render the component
    return (
        <aside className=" flex flex-col gap-y-8 text-sm w-full md:w-1/3 2xl:w-1/4 md:sticky md:top-12 md:self-start md:h-fit tracking-tight">

            {/* Navigation buttons, shown across all screen sizes */}
            <nav className="flex flex-row flex-wrap justify-start gap-x-2 gap-y-2 fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-white/20
                px-[5vw] py-4 md:static md:bg-transparent md:backdrop-blur-none md:border-none md:px-0 md:py-0"
            >
                {navItems.map((item) => {
                    return (
                        <a
                            key={item.href}
                            href={item.href}
                            className={`
                                px-3 py-1 rounded-full
                                ${
                                    activePage === item.href.slice(1)
                                        ? navbarStyles.navbarItemSelected
                                        : navbarStyles.navbarItemNotSelected
                                }
                            `}
                        >
                            {item.name}
                        </a>
                    );
                })}
            </nav>

            {/* Main text content, shown only on md onwards */}
            <div className="hidden md:flex pl-3 flex-col gap-y-1 text-zinc-600">
                <p className="font-semibold">Eugene Tang KangJie</p>

                <p>Research assistant at{" "}
                    <Link href="https://www.renwenzhang.com/sweet-lab" className={commonStyles.hyperlink} target="_blank">SWEET Lab</Link>
                </p>
            </div>

            <p className={`hidden md:block pl-3 ${commonStyles.contentText}`}>
                Previously at{" "}
                <Link href="https://shopee.sg/" className={commonStyles.hyperlink}>Shopee</Link>, building client infrastructure modules for the native iOS app used by 250M+ users.
            </p>

            {/* Social links, shown only on md onwards */}
            <div className={`hidden md:flex pl-3 ${commonStyles.hyperlinkContainer}`}>
                <Link
                    href="https://www.linkedin.com/in/eugenetangkj/"
                    className={commonStyles.hyperlink}
                    target="_blank"
                >
                    LinkedIn <span>↗︎</span>
                </Link>

                <Link
                    href="mailto:eugenetangkangjie@gmail.com"
                    className={commonStyles.hyperlink}
                    target="_blank"
                >
                    Get in touch <span>↗︎</span>
                </Link>
            </div>
        </aside>
    );
}
