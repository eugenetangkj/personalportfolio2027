/**
 * Returns a table that is used to showcase content consisting of image on the left and text on the right.
 * Used in pages such as Code and Design.
 */

import Link from "next/link";
import Image from "next/image";
import { ProjectWithImage } from "../../lib/types";
import { commonStyles } from "../../lib/styles";


interface TableWithImageProps {
    projects: ProjectWithImage[];
}

export function TableWithImage({
    projects
} : TableWithImageProps) {
    return (
        <div className='flex flex-col gap-y-4'>
                {
                    projects.map((project) => {
                        return (
                            <div className="flex flex-col gap-y-4" key={ project.title }>

                                {/* Content */}
                                <div className='flex flex-col-reverse gap-y-6 md:flex-row gap-x-4'>
                                    {/* Image */}
                                    <Image src={ project.imagePath } alt={ project.title } width={200} height={200} className='self-start w-50 md:w-40 lg:w-50 xl:w-54 rounded-lg' />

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
                                                            <Link href={ resourceLink.url} className={`${ commonStyles.hyperlink } w-fit text-sm`} target="_blank" key={ resourceLink.label }>{resourceLink.label} <span>↗︎</span></Link>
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
    );
}