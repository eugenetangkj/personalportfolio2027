/**
 * Section on design projects for the main content.
 */

import Link from "next/link";
import Image from "next/image";
import { commonStyles } from "../../lib/styles"
import { digitalArtProjectsContent, uxDesignProjectsContent } from "../../lib/content";
import { DigitalArtDialog } from "../helper/DigitalArtDialog";


export function Design() {
    return (
        <div className='flex flex-col gap-y-8 py-1 px-3'>
            <p className='text-zinc-600'>I explore digital art and UX design in my free time, allowing me to bring both creative and user-centered perspectives into my digital products and research projects. Beyond creating visually engaging designs, I apply my illustration skills and UX knowledge to develop solutions that are grounded in users' needs.</p>

            <h6 className={`${commonStyles.contentText} font-semibold`}>My UX Design Projects</h6>
            <div className='flex flex-col gap-y-4'>
                {
                    uxDesignProjectsContent.map((project) => {
                        return (
                            <div className="flex flex-col gap-y-4" key={ project.title }>
                                
                                {/* Content */}
                                <div className='flex flex-col-reverse gap-y-6 md:flex-row gap-x-4'>
                                    {/* Image */}
                                    <Image src={ project.imagePath } alt={ project.title } width={200} height={200} className='self-start w-50 md:w-40 lg:w-50 xl:w-54 rounded-lg'/>

                                    {/* Content */}
                                    <div className='flex flex-col gap-y-4 justify-between'>
                                        <div className='flex flex-col gap-y-1'>
                                            <p className={`${commonStyles.contentTitle}`}>{ project.title }</p>
                                            <p className={`${commonStyles.contentText}`}>{ project.description }</p>
                                        </div>
                                        <div className='flex flex-col gap-y-1'>
                                            
                                            <div className={`${commonStyles.hyperlinkContainer}`}>
                                                { project.resourceLinks?.map((resourceLink) => {
                                                        return (
                                                            <Link href={ resourceLink.url} className={`${ commonStyles.hyperlink } w-fit text-sm`} target="_blank" key={ resourceLink.label }>{resourceLink.label} <span>↗</span></Link>
                                                        )
                                                    })}
                                            </div>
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

            <h6 className={`${commonStyles.contentText} font-semibold`}>My Digital Art</h6>

            {/* Digital Art Images */}
            <div className='grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-4'>
                {
                    (digitalArtProjectsContent.map((project) => {
                        return (
                            <DigitalArtDialog key={ project.title } title={ project.title } coverImagePath={ project.coverImagePath } description={ project.description } imagePaths={ project.imagePaths }/>
                            
                        )
                    }))
                }

            </div>


           

            
        </div>
    )
}