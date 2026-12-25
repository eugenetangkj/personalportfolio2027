/**
 * Common types used
 */

export type Experience = {
    role: string;
    date: string;
    descriptions: string[];
    resourceLinks?: ResourceLink[];
};

export type ResourceLink = {
    label: string;
    url: string;
};

export type ProjectWithImage = {
    title: string;
    description: string;
    imagePath: string;
    resourceLinks: ResourceLink[];
}

export type ResearchProject = {
    title: string;
    firstAuthor: string;
    authors: string;
    publication: string;
    resourceLinks: ResourceLink[];
}

export type DigitalArtProject = {
    title: string;
    coverImagePath: string;
    description: string;
    imagePaths: string[];
}

export type UXDesignProject = {
    title: string;
    description: string;
    imagePath: string;
    resourceLinks: ResourceLink[];
}

export type ServiceExperience = {
    role: string;
    date: string;
    description: string;
    resourceLinks?: ResourceLink[]
}
