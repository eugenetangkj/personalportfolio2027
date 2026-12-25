/**
 * Section on research projects for the main content.
 */

import Link from "next/link";
import { commonStyles } from "../../lib/styles"
import { researchProjectsContent } from "../../lib/content";


export function Research() {
    return (
        <div className='flex flex-col gap-y-8 py-1 px-3'>
            <h3 className='text-zinc-600'>My research explores AI in vulnerable communities, particularly older adults and children. I am interested in understanding how AI can be designed and leveraged to benefit these communities, while criticially examining the risks and challenges it may introduce. I am currently working in the <Link href="https://www.renwenzhang.com/sweet-lab" className={commonStyles.hyperlink} target="_blank">SWEET Lab</Link> at the Nanyang Technological University of Singapore. I previously worked in the <Link href="https://www.ai4sg.org/" className={commonStyles.hyperlink} target="_blank">AI4SG Lab</Link> at the National University of Singapore. </h3>

            <h6 className={`${commonStyles.contentText} font-semibold`}>My Research Projects</h6>

            <div className='flex flex-col gap-y-4'>
                {
                    researchProjectsContent.map((project) => {
                        return (
                            <div className="flex flex-col gap-y-4" key={ project.title }>

                                {/* Content */}
                                <div className='flex flex-col gap-y-4'>

                                    <div className='flex flex-col gap-y-1'>
                                        {/* Title */}
                                        <p className={`${commonStyles.contentTitle}`}>{ project.title }</p>

                                        {/* Authors */}
                                        <p className={`${commonStyles.contentSubtext}`}><span className='font-semibold'>{project.firstAuthor}</span>, { project.authors }</p>
                                    </div>

                                    {/* Publication */}
                                    <p className={`${commonStyles.contentText}`}>{ project.publication }</p>

                                    {/* Links */}
                                    <div className='flex flex-col gap-y-1'>
                                        <div className={`${commonStyles.hyperlinkContainer}`}>
                                            { project.resourceLinks?.map((resourceLink) => {
                                                    return (
                                                        <Link href={ resourceLink.url} className={`${ commonStyles.hyperlink } w-fit text-sm`} target="_blank" key={ resourceLink.label }>{resourceLink.label} <span>↗︎</span></Link>
                                                    )
                                                })}
                                        </div>
                                    </div>
                                </div>

                                 {/* Horizontal line */}
                                <hr className={`${commonStyles.horizontalLine}`} />
                                
                            </div>
                        );
                    })
                }
            </div>  
        </div>
    )
}