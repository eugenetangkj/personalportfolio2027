/**
 * Represents an image that when clicked on, will open a dialog.
 * Used in the design page to showcase digital art.
 */

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogTrigger,
} from "@/components/ui/dialog";
import { DigitalArtProject } from "../../lib/types";
import { commonStyles } from "../../lib/styles";


export function DigitalArtDialog({
    title,
    coverImagePath,
    description,
    imagePaths
}: DigitalArtProject) {
    return (
        <Dialog>
            {/* Clickable image that acts the trigger to open the dialog*/}
            <DialogTrigger className='transition-transform duration-300 ease-in-out hover:-translate-y-1'>
                <Image
                    src={coverImagePath}
                    alt={title}
                    width={400}
                    height={400}
                    loading="eager"
                    unoptimized= {true}
                    className="rounded-lg cursor-pointer"
                />
            </DialogTrigger>

            {/* Content inside the dialog */}
            <DialogContent className="flex flex-col-reverse pt-8 pb-8 max-w-[80vw]! md:max-w-[60vw]! lg:max-w-[50vw]! 2xl:max-w-[40vw]! px-16">

                {/* Text description */}
                <DialogHeader className=''>
                    <DialogTitle className={`${commonStyles.contentTitle}`}>{ title }</DialogTitle>
                    <DialogDescription>{ description }</DialogDescription>
                </DialogHeader>

                {/* Image carousel */}
                <Carousel className='self-center min-w-0'>
                    <CarouselContent>
                        {
                            imagePaths.map((imagePath) => {
                                return (
                                    <CarouselItem key={ imagePath } className="h-[40vw] lg:h-[30vw] 2xl:h-[25vw] flex items-center justify-center">
                                        <Image
                                            src={ imagePath }
                                            alt={ imagePath }
                                            width={800}
                                            height={800}
                                            className="h-auto rounded-lg"
                                            unoptimized= {true}
                                        />
                                    </CarouselItem>
                                )
                            })
                        }
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
 
            </DialogContent>
        </Dialog>

    );
}
