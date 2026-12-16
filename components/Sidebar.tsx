/**
 * Sidebar component that is used across all pages in the site.
 * It is always present, where the content beside it is changed instead.
 */

"use client";

import Link from "next/link"
import { usePathname } from "next/navigation";
import { navbarStyles, commonStyles } from "../lib/styles";


export default function Sidebar() {
    //Determine the current path
    const pathName = usePathname();

    //Constants used for navbar
    const navItems =  [
        { name: "Home", href: "/"},
        { name: 'Code', href: "/code"},
        { name: 'Research', href: "/research"},
        { name: 'Design', href: "/design"},
        { name: 'Service', href: "/service"},
    ];




    //Render the component
    return (
        <aside className='flex flex-col gap-y-8 text-sm md:w-2/5'>
            {/* Navigation buttons */}
            <nav className='flex flex-row flex-wrap justify-start gap-x-2 gap-y-2'>
                { navItems.map((item) => {
                    const isActive = pathName === item.href;

                    return (
                        <Link key={item.href} href={item.href}
                         className={`px-3 py-1 rounded-full
                            ${isActive
                            ? navbarStyles.navbarItemSelected
                            : navbarStyles.navbarItemNotSelected
                         }`}
                        >
                        {item.name}
                        </Link>
                    )
                })
                }
            </nav>



            {/* Main text content */}
            <div className='pl-3 flex flex-col gap-y-1 text-zinc-700'>
                <p className='font-semibold'>Eugene Tang KangJie</p>
                <p className=''>Research assistant at <Link href='https://www.renwenzhang.com/sweet-lab' className={ commonStyles.hyperlink } target="_blank">SWEET Lab</Link></p>
            </div>

            {/* Other text content */}
            <p className='pl-3 text-zinc-700'>Currently understanding the risks of AI to parent-child relationships, and designing AI to alleviate loneliness among older adults.</p>
            
            <p className='pl-3 text-zinc-700'>Previously at <Link href='https://shopee.sg/' className={ commonStyles.hyperlink }>Shopee</Link>, building client infrastructure modules for the iOS app used by 250M+ users.</p>


            {/* Links */}
            <div className='flex flex-row justify-start pl-3 text-zinc-500 gap-x-4'>
                <Link href='https://www.linkedin.com/in/eugenetangkj/' className={ commonStyles.hyperlink } target="_blank">LinkedIn <span>↗</span></Link>
                <Link href='mailto:eugenetangkangjie@gmail.com' className={ commonStyles.hyperlink } target="_blank">Get in touch <span>↗</span></Link>
            </div>

        </aside>

    );
}