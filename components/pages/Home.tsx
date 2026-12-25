/**
 * Home page for the main content.
 * Displays information about myself.
 */

import { commonStyles } from "../../lib/styles"
import { Experience } from "./Experience"
import { Recognition } from "./Recognition"

export function Home() {
    return (
        <div className='flex flex-col gap-y-8 py-1 px-3'>
            <h6 className={`${commonStyles.contentText}`}>Welcome to my site!</h6>

            <h1 className={`${commonStyles.pageTitle}`}>I make the world a better place through tech and design.</h1>

            <p className='text-zinc-600'>I&apos;m Eugene, a software engineer and human-computer interaction (HCI) researcher whose work lies in the intersection of technology, design, and social science. I see technology as a tool for improving people's lives, and I am particularly interested in how it can be thoughtfully designed to address real-world needs and challenges. I identify social problems grounded in my own experiences and observations of the world around me. These act as inspirations for me to explore design opportunities and build systems to tackle unaddressed needs in the community. 💙💛</p>

            <Experience />

            <Recognition />
        </div>
    )
}