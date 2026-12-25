/**
 * Section on coding projects for the main content.
 */

import { commonStyles } from "../../lib/styles"
import { codingProjectsContent } from "../../lib/content";
import { TableWithImage } from "../helper/TableWithImage";

export function Code() {
    return (
        <div className='flex flex-col gap-y-8 py-1 px-3'>
            <h3 className='text-zinc-600'>I explore projects across web, mobile, and game development. I am particularly passionate about building systems that address real-world problems faced by the people around me and the wider community.</h3>

            <h6 className={`${commonStyles.contentText} font-semibold`}>My Coding Projects</h6>

            <TableWithImage projects={ codingProjectsContent } />
        </div>
    )
}