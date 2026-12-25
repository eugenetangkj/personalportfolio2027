/**
 * Section on service, highlighting academic service and volunteering service
 */

import { academicServicesContent, communityServicesContent } from "../../lib/content";
import { ServiceTable } from "../helper/ServiceTable";

export function Service() {
    return (
        <div className='flex flex-col gap-y-8 py-1 px-3'>
            <h3 className='text-zinc-600'>My passion in tech and design have always been rooted in the desire to make my community a better place. Thus, I contribute my time and skills to my community in different capacities.</h3>
            <ServiceTable titleOfTable="Academic Service" serviceExperiences={ academicServicesContent }/>
            <ServiceTable titleOfTable="Community Service" serviceExperiences={ communityServicesContent }/>  
        </div>
    )
}