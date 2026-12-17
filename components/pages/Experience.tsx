/**
 * Experience section in the homepage, used to display work experience
 */

import Image from "next/image"
import Link from "next/link";
import { experiencesContent } from "../../constants/content";
import { commonStyles } from "../../lib/styles";


export function Experience() {






    return (
            <div className='flex flex-col gap-y-4'>
                    <h5 className=' text-zinc-600 text-sm font-semibold'>Experience</h5>
                    <div className='flex flex-col text-zinc-600 gap-y-4'>
                        {
                            experiencesContent.map((experience) => {
                                return (
                                    <div className="flex flex-col gap-y-4" key={ experience.role }>
                                        {/* Role, organisation, date */}
                                        <div className="flex justify-between items-center text-base text-zinc-700 gap-x-6">
                                            <p className='text-left'>{ experience.role }</p>
                                            <p className='text-right'>{ experience.date }</p>
                                        </div>

                                        {/* Description */}
                                        <ul className='list-disc pl-4.5 space-y-1 text-sm'>
                                            { experience.descriptions.map((description, index) => {
                                                return (
                                                    <li key={ index }>{ description }</li>
                                                )
                                            })
                                            
                                            }
                                        </ul>
                                        {/* Resource links */}
                                        { experience.resourceLinks &&
                                        <div className={`${commonStyles.hyperlinkContainer}`}>
                                            { experience.resourceLinks?.map((resourceLink) => {
                                                return (
                                                    <Link href={ resourceLink.url} className={`${ commonStyles.hyperlink } w-fit text-sm text-zinc-500`} target="_blank" key={ resourceLink.label }>{resourceLink.label} <span>↗</span></Link>
                                                )
                                            })}
                                        </div>
                                        }

                                        {/* Horizontal line */}
                                        <hr className='border-zinc-300' />
                                        

                                    </div>

                                );
                            })
                        }
                    </div>
            </div>   
    );
}