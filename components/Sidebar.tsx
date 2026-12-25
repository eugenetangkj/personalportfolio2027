/**
 * Sidebar component that is used across all pages in the site.
 * It is always present, where the content beside it is changed instead.
 */

"use client";

import Link from "next/link"
import { useState, useEffect } from "react";
import { navbarStyles, commonStyles } from "../lib/styles";
import Image from "next/image";


export default function Sidebar() {
    //Constants used for navbar
    const navItems =  [
        { name: "Home", href: "#home"},
        { name: 'Code', href: "#code"},
        { name: 'Research', href: "#research"},
        { name: 'Design', href: "#design"},
        { name: 'Service', href: "#service"},
    ];

    //Track the current page
    const [activePage, setActivePage] = useState("home");

    //Add event listener to update state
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
        <aside className='flex flex-col gap-y-8 text-sm
    w-full md:w-1/3 2xl:w-1/4
    md:sticky md:top-12 md:self-start md:h-fit
    tracking-tight'>
            {/* Navigation buttons */}
            <nav className='flex flex-row flex-wrap justify-start gap-x-2 gap-y-2'>
                { navItems.map((item) => {
                    return (
                        <a key={item.href} href={item.href}
                         className={`px-3 py-1 rounded-full
                            ${activePage == item.href.slice(1)
                            ? navbarStyles.navbarItemSelected
                            : navbarStyles.navbarItemNotSelected
                         }`}
                        >
                        {item.name}
                        </a>
                    )
                })
                }
            </nav>



            {/* Main text content */}
            <div className='pl-3 flex flex-col gap-y-1 text-zinc-600'>
                <p className='font-semibold'>Eugene Tang KangJie</p>
                <p className=''>Research assistant at <Link href='https://www.renwenzhang.com/sweet-lab' className={ commonStyles.hyperlink } target="_blank">SWEET Lab</Link></p>
            </div>

            {/* Other text content */}
            <p className={`pl-3 ${commonStyles.contentText}`}>Currently understanding the risks of AI to parent-child relationships, and designing AI to alleviate loneliness among older adults.</p>
            
            <p className={`pl-3 ${commonStyles.contentText}`}>Previously at <Link href='https://shopee.sg/' className={ commonStyles.hyperlink }>Shopee</Link>, building client infrastructure modules for the native iOS app used by 250M+ users.</p>


            {/* Links */}
            <div className={`pl-3 ${commonStyles.hyperlinkContainer}`}>
                <Link href='https://www.linkedin.com/in/eugenetangkj/' className={ commonStyles.hyperlink } target="_blank">LinkedIn <span>↗</span></Link>
                <Link href='mailto:eugenetangkangjie@gmail.com' className={ commonStyles.hyperlink } target="_blank">Get in touch <span>↗</span></Link>
            </div>

            {/* <Image src='/smiley-tech-design.webp' alt='Smiley face' width={200} height={200} loading="eager"/> */}

        </aside>

    );
}