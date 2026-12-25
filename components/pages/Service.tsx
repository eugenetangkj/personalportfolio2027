/**
 * Section on service, highlighting academic service and volunteering service
 */

import Link from "next/link";
import { commonStyles } from "../../lib/styles"
import { researchProjectsContent, academicServicesContent, communityServicesContent } from "../../lib/content";
import { ServiceTable } from "../helper/ServiceTable";


export function Service() {
    return (
        <div className='flex flex-col gap-y-8 py-1 px-3'>
            <p className='text-zinc-600'>I contribute back to the community in different capacities.</p>

            <ServiceTable titleOfTable="Academic Service" serviceExperiences={ academicServicesContent }/>
            <ServiceTable titleOfTable="Community Service" serviceExperiences={ communityServicesContent }/>

            
        </div>
    )
}