/**
 * Section on coding projects for the main content.
 */

import Image from "next/image";
import Link from "next/link";
import { commonStyles } from "../../lib/styles"
import { codingProjectsContent } from "../../constants/content";


export function Code() {
    return (
        <div className='flex flex-col gap-y-8 py-1 pl-3'>
            <p className='text-zinc-600'>I explore projects across web, mobile, and game development. I am particularly passionate about building systems that address real-world problems faced by the people around me and the wider community.</p>

            <h6 className={`${commonStyles.contentText} font-semibold`}>My Coding Projects</h6>

            <div className='flex flex-col gap-y-4'>
                {
                    codingProjectsContent.map((project) => {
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
        </div>
    )
}