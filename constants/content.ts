/**
 * Typescript file that contains the text content to be displayed in the site
 */


type Experience = {
    role: string;
    date: string;
    descriptions: string[];
    resourceLinks?: ResourceLink[];
};

type ResourceLink = {
    label: string;
    url: string;
};



export const experiencesContent: Experience[] = [
    {
        role: "Research Assistant, Nanyang Technological University of Singapore",
        date: "Current",
        descriptions: [
            "Research in progress... more to come soon!"
        ]
    },
    {
        role: "iOS Engineer, Shopee",
        date: "Jul 25 - Nov 26",
        descriptions: [
            "Collaborated on maintaining Shopee's iOS app as part of the Mobile App & Frontend, Native Infra team.",
            "Developed and maintained native infrastructure modules (e.g., Navigation and image SDKs) using Objective-C, Swift, and UIKit.",
            "Drove the migration of multiple critical modules as part of the app's architectural redesign.",
        ],
        resourceLinks: [
            {
                label: "Testimonial",
                url: "https://drive.google.com/file/d/1BkmwxrZagQ3ZVQfDAEyIu9DMOMl2TYFT/view?usp=sharing"
            }
        ]
    },
    {
        role: "Data and Tech Intern, Ministry of Social and Family Development",
        date: "Sep 24 - Nov 24",
        descriptions: [
            "Contributed to ops-tech solutions at Child Protective Service, Rehabilitation Protection Group.",
            "Led the prompt engineering process for Gen AI bots designed to reduce the administrative load of child protection officers in organising and summarising case notes.",
            "Performed feature engineering for a binary classification predictive analytics model using Python to assess the risk of re-reporting for screened-out child abuse cases.",
            "Translated ops officers' requirements and developed a Python-based case flow simulation model, enabling stakeholders to assess the impact of various parameters on CPS's case pipeline."
        ],
        resourceLinks: [
            {
                label: "Testimonial",
                url: "https://drive.google.com/file/d/1tMPGxFwSK8lV63CvYSF3Mp8Wp2MaWcDJ/view?usp=sharing"
            }
        ]
    },
    {
        role: "IT Developer Intern, CPF Board",
        date: "May 24 - Aug 24",
        descriptions: [
            "Contributed to the Special Account closure build at Retirement Decumulation Systems Department.",
            "Amended 6 Java services for 55 Withdrawal using PayNow to accommodate changes in logic and computation.",
            "Developed 3 APIs for a new system aimed at facilitating the withdrawal of new Retirement Account inflows for eligible members.",
            "Updated the backend logic for a UI screen used in CPF Board's internal business portal.",
            "Created 3 batch jobs to verify the validity of account numbers for CPF accounts and the eligibility of members for a valid Retirement Account."
        ],
        resourceLinks: [
            {
                label: "Testimonial",
                url: "https://drive.google.com/file/d/1Ig-5dhbEmFXJIj97JXCICiSPIsbkazNz/view?usp=sharing"
            }
        ]
    },
    {
        role: "IT Intern, CBM Pte Ltd",
        date: "May 23 - Aug 23",
        descriptions: [
            "Co-built a full-stack project management system for automation of report generation, reducing the number of platforms needed from 3 to 1.",
            "Designed hi-fidelity prototype for the mobile application with Figma and implemented it with Flutter.",
            "Created a web admin dashboard and built backend APIs using JavaScript, MySQL and PHP Laravel.",
        ],
        resourceLinks: [
            {
                label: "Testimonial",
                url: "https://drive.google.com/file/d/1JErUjBbBnqrAHjo04Hc_KzrbOioeU0GU/view?usp=sharing"
            },
            {
                label: "Report",
                url: "https://drive.google.com/file/d/1OVaX2yEKCLlXgbeOe2o8GBRRkmyf6O1T/view?usp=sharing"
            },

        ]
    },
];

export const recognitionsContent : string[] = [
    "3rd prize: NUS LifeHack 2025",
    "Dean's list: NUS Computing AY21/22 Sem 2, AY22/23 Sem 2, AY23/24 Sem 1, AY23/24 Sem 2, AY24/25 Sem 2",
    "Innovative Open-Source Excellence Award, Video and Marketing Excellence Award, and Best Project Award for CS3203 Software Engineering Project (Platinum): NUS Computing 26th STePS",
    "Top Students: NUS Computing CS4218 Software Testing, CS2109S Introduction to AI and Machine Learning, CS3240 Interaction Design",
    "Software Engineering Focus Area (Distinction): NUS Computing",
    "Orbital Best Adviser: NUS Computing CP2106 Independent Software Development Project",
    "Judge's Choice: NUS Computing CP2106 Independent Software Development Project",
    "National Youth Achievement Award (Gold): NYAA"
];
