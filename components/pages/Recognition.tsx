/**
 * Recognition section in the homepage, used to display recognitions
 */

import { recognitionsContent } from "../../constants/content";
import { commonStyles } from "../../lib/styles";

export function Recognition() {
    return (
            <div className='flex flex-col gap-y-4'>
                    <h5 className=' text-zinc-600 text-sm font-semibold'>Recognitions</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4">
                        {recognitionsContent.map((recognition, index) => (
                            <ul key={index}>
                                <li className={`${commonStyles.contentText}`}>{recognition}</li>
                            </ul>
                        ))}
                </div>
            </div>   
    );
}