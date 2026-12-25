/**
 * Section on design projects for the main content.
 */
import { commonStyles } from "../../lib/styles"
import { digitalArtProjectsContent, uxDesignProjectsContent } from "../../lib/content";
import { DigitalArtDialog } from "../helper/DigitalArtDialog";
import { TableWithImage } from "../helper/TableWithImage";


export function Design() {
    return (
        <div className='flex flex-col gap-y-8 py-1 px-3'>
            <h3 className='text-zinc-600'>I dabble with UX design and digital art in my free time, allowing me to bring both creative and user-centered perspectives into my digital products and research projects. Beyond creating visually engaging designs, I apply my illustration skills and UX knowledge to develop solutions that are grounded in users' needs.</h3>

            <h6 className={`${commonStyles.contentText} font-semibold`}>My UX Design Projects</h6>
            <TableWithImage projects={ uxDesignProjectsContent } />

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