/**
 * Returns a table that is used to showcase the service experiences in the Service tab.
 */

import { ServiceExperience } from "../../lib/types";
import { commonStyles } from "../../lib/styles";
import Link from "next/link";


interface ServiceTableProps {
    titleOfTable: string;
    serviceExperiences: ServiceExperience[];
}

export function ServiceTable({
    titleOfTable,
    serviceExperiences
}: ServiceTableProps) {
    return (
            <div className='flex flex-col gap-y-4'>
                    <h5 className={`${commonStyles.contentText} font-semibold`}>{ titleOfTable }</h5>
                    <div className='flex flex-col gap-y-4'>
                        {
                            serviceExperiences.map((experience) => {
                                return (
                                    <div className="flex flex-col gap-y-4" key={ experience.role }>
                                        {/* Role, organisation, date */}
                                        <div className={`${commonStyles.contentTitle} flex justify-between items-center gap-x-6`}>
                                            <p className='text-left'>{ experience.role }</p>
                                            <p className='text-right'>{ experience.date }</p>
                                        </div>

                                        {/* Description */}
                                        <p className={`${commonStyles.contentText}`}>{ experience.description }</p>
                                      

                                        {/* Resource links */}
                                        { experience.resourceLinks &&
                                            <div className={`${commonStyles.hyperlinkContainer}`}>
                                                { experience.resourceLinks?.map((resourceLink) => {
                                                    return (
                                                        <Link href={ resourceLink.url} className={`${ commonStyles.hyperlink } w-fit text-sm`} target="_blank" key={ resourceLink.label }>{resourceLink.label} <span>↗︎</span></Link>
                                                    )
                                                })}
                                            </div>
                                        }

                                        {/* Horizontal line */}
                                        <hr className={`${commonStyles.horizontalLine}`} />
                                    </div>
                                );
                            })
                        }
                    </div>
            </div>   
    );
} 