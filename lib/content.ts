/**
 * Typescript file that contains the text content to be displayed in the site
 */

import { Experience, ProjectWithImage, ResearchProject, DigitalArtProject, ServiceExperience } from "./types";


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
    "Special Recognition for Outstanding Review: DIS 2026",
    "3rd prize: NUS LifeHack 2025",
    "Dean's list: NUS Computing AY21/22 Sem 2, AY22/23 Sem 2, AY23/24 Sem 1, AY23/24 Sem 2, AY24/25 Sem 2",
    "Innovative Open-Source Excellence Award, Video and Marketing Excellence Award, and Best Project Award for CS3203 Software Engineering Project (Platinum): NUS Computing 26th STePS",
    "Top Students: NUS Computing CS4218 Software Testing, CS2109S Introduction to AI and Machine Learning, CS3240 Interaction Design",
    "Software Engineering Focus Area (Distinction): NUS Computing",
    "Orbital Best Adviser: NUS Computing CP2106 Independent Software Development Project",
    "Judge's Choice: NUS Computing CP2106 Independent Software Development Project",
    "National Youth Achievement Award (Gold): NYAA"
];

export const codingProjectsContent : ProjectWithImage[] = [
    {
        title: "Just Yap!",
        description: "Singaporeans often complain on online social media platforms. However, these platforms are often oversaturated with irrelevant content. Just Yap! is a web app that uses real-time social media data, AI, and interactive visuals to surface citizen complaints, uncover trends, and help government agencies make citizen-driven decisions.",
        imagePath: "/codingprojects/justyap.webp",
        resourceLinks: [
            {
                label: "GitHub",
                url: "https://github.com/eugenetangkj/CS3203_3_Frontend"
            },
            {
                label: "Website",
                url: "https://justyapp.vercel.app/"
            },
            {
                label: "Poster",
                url: "https://imgur.com/lt2rh9O"
            },
            {
                label: "Video",
                url: "https://www.youtube.com/watch?v=fme-Ay3UhlQ"
            }
        ]
    },
    {
        title: "Good Goods",
        description: "Singaporeans recognise the importance of social enterprises and are willing to support them, but finding these businesses remains a significant challenge. Good Goods is a RAG-powered discovery platform that makes it easier for consumers to discover social enterprises based on their product needs.",
        imagePath: "/codingprojects/goodgoods.webp",
        resourceLinks: [
            {
                label: "GitHub",
                url: "https://github.com/eugenetangkj/good-goods"
            },
            {
                label: "Website",
                url: "https://goodgoods.vercel.app/"
            }
        ]
    },
    {
        title: "Computer, Easy Lah!",
        description: "Older adults in foundational computer classes lack a guided, structured, and safe environment to practice outside of class. Computer, Easy Lah! is an initiative that provides an interactive learning platform for older adults to recap and practice the content taught in classes.",
        imagePath: "/codingprojects/cel.webp",
        resourceLinks: [
            {
                label: "GitHub",
                url: "https://github.com/eugenetangkj/computereasylah"
            },
            {
                label: "Website",
                url: "https://computereasylah.vercel.app/home"
            },
            {
                label: "Report",
                url: "https://drive.google.com/file/d/1FGqIKk6Bs9N6xLL4YPxFLb2dhNYuqj_D/view?usp=sharing"
            },

        ]
    },
    {
        title: "Playbits",
        description: "Traditional educational content formats, such as lengthy, text-heavy notes, are often less effective for learning among students with ADHD. Playbits is an AI-powered educational platform that transforms traditional, text-based educational content into interactive, bite-sized revision flows.",
        imagePath: "/codingprojects/playbits.webp",
        resourceLinks: [
            {
                label: "GitHub",
                url: "https://github.com/eugenetangkj/playbits-frontend"
            },
            {
                label: "Website",
                url: "https://playbitss-frontend.vercel.app/"
            },
            {
                label: "Devpost",
                url: "https://devpost.com/software/playbits-3nldkb"
            },
            {
                label: "Slides",
                url: "https://drive.google.com/file/d/1u69gkvjbrBVmPn_E4lC2KH3JK4KpkCLl/view?usp=sharing"
            },

        ]
    },
    {
        title: "ITS Automated Testing Engine",
        description: "The Intelligent Tutoring System (ITS), developed at the Programming Languages and Software Engineering lab at NUS Computing, lacks an automated robust tool to validate its correctness. We developed an automated tool that uses metamorphic testing, modifying base programs into semantically equivalent ones for bug detection.",
        imagePath: "/codingprojects/automated-testing-engine.webp",
        resourceLinks: [
            {
                label: "GitHub",
                url: "https://github.com/eugenetangkj/automated-testing-engine"
            },
            {
                label: "Report",
                url: "https://drive.google.com/file/d/1joECPLurtMKJaCMSh3EGzQ-k1OD-6axp/view?usp=sharing"
            },
            {
                label: "Slides",
                url: "https://drive.google.com/file/d/1cQyXycC204YvFOlOkbM2NV0cHbpeQs4T/view?usp=sharing"
            },

        ]
    },
    {
        title: "Work Live Digital Website",
        description: "A brand new website for Work Live Digital, a social impact initiative that provides free basic computer workshops to older adults.",
        imagePath: "/codingprojects/wld-website.webp",
        resourceLinks: [
            {
                label: "Website",
                url: "https://worklivedigital.vercel.app/"
            }
        ]
    },
    {
        title: "Shooting Portals",
        description: "Shooting Portals is a PC 2D puzzle-based platformer. The game revolves around Pulse, an inventor residing in the Portal Galaxy. His dog, Orbit, accidentally entered into an unknown galaxy. Hence, it is up to you to rescue Orbit.",
        imagePath: "/codingprojects/shooting-portals.webp",
        resourceLinks: [
            {
                label: "GitHub",
                url: "https://github.com/eugenetangkj/shooting-portals"
            },
            {
                label: "Game",
                url: "https://play.unity.com/en/games/b8323807-d21e-41ea-be07-df6772997bdd/shooting-portals"
            },
            {
                label: "Report",
                url: "https://drive.google.com/file/d/11h6WRXqXDVpQG3aI2ndPNVduVhvQHkQb/view?usp=sharing"
            },
            {
                label: "Video",
                url: "https://drive.google.com/file/d/1MleumkdFqX2PaIDkdod2K9Xsbv8X6CP_/view?usp=sharing"
            },
        ], 
    },
    {
        title: "Roar of the Dinosaur",
        description: "Help Rex, the leader of the dinosaurs, save the Dinosaur Galaxy from an incoming meteor, using his platform-spawning mechanics.",
        imagePath: "/codingprojects/roar-of-the-dinosaur.webp",
        resourceLinks: [
            {
                label: "Game",
                url: "https://gx.games/games/rryabp/roar-of-the-dinosaur/tracks/7ad14fa6-402a-4c27-9233-2eacb1d1305a/"
            },
            {
                label: "Report",
                url: "https://drive.google.com/file/d/1wYb7FbXSC6W-Wh4Q7zeqfiAHVOrmdi1y/view?usp=sharing"
            },
            {
                label: "Video",
                url: "https://youtu.be/CWsUNjrUly8"
            },
        ], 
    },
    {
        title: "Finterest",
        description: "Financial articles can be lengthy and difficult to understand. Finterest allows you to chat with AI to gain deeper insights about financial articles, and generate summaries of articles.",
        imagePath: "/codingprojects/finterest.webp",
        resourceLinks: [
            {
                label: "GitHub",
                url: "https://github.com/eugenetangkj/finterest-cs3216"
            },
            {
                label: "Website",
                url: "https://finterest3216.vercel.app/"
            },
        ], 
    },
    {
        title: "NeatNotes",
        description: "A notes-taking Android mobile application that provide features such as user authentication, notes-taking, and PDF generation.",
        imagePath: "/codingprojects/neatnotes.webp",
        resourceLinks: [
            {
                label: "GitHub",
                url: "https://github.com/eugenetangkj/neatnotes"
            },
            {
                label: "Figma",
                url: "https://www.figma.com/file/PPykJwYKVNBqVYFTJwzMPw/NeatNotes?type=design&node-id=0%3A1&t=9VcbUMcaPIIuP8sx-1"
            },
            {
                label: "Video",
                url: "https://www.youtube.com/watch?v=PKrr3AFPh2I"
            },
        ]
    },
    {
        title: "InternBuddy",
        description: "Computing undergraduates have to manage multiple internship applications at once. InternBuddy is a desktop application to help them systematically track and manage internship applications.",
        imagePath: "/codingprojects/internbuddy.webp",
        resourceLinks: [
            {
                label: "GitHub",
                url: "https://github.com/eugenetangkj/internbuddy"
            },
            {
                label: "Website",
                url: "https://ay2223s2-cs2103t-t14-3.github.io/tp/"
            },
        ]
    },
    {
        title: "BooBot",
        description: "A text-based GUI task manager application that helps you to keep track of your tasks, saving time and ensuring that you are on track.",
        imagePath: "/codingprojects/boobot.webp",
        resourceLinks: [
            {
                label: "GitHub",
                url: "https://github.com/eugenetangkj/boobot"
            },
            {
                label: "Website",
                url: "https://eugenetangkj.github.io/boobot/"
            },
        ]
    },
    {
        title: "MdNotes",
        description: "A desktop web application that allows you to create and preview notes in Markdown.",
        imagePath: "/codingprojects/mdnotes.webp",
        resourceLinks: [
            {
                label: "GitHub",
                url: "https://github.com/eugenetangkj/mdnotes"
            },
            {
                label: "Website",
                url: "https://mdnotes-docs.netlify.app/"
            },
            {
                label: "Figma",
                url: "https://www.figma.com/file/V9vrHPMETXE0PbabuL5yrH/MdNotes"
            }
        ]
    },
    {
        title: "mood",
        description: "A personal journal web application that allows you to create and edit journal entries, upload images, meditate and view profile information.",
        imagePath: "/codingprojects/mood.webp",
        resourceLinks: [
            {
                label: "GitHub",
                url: "https://github.com/eugenetangkj/mood"
            },
            {
                label: "Video",
                url: "https://www.youtube.com/watch?v=1PuJjJNb6qI&feature=youtu.be"
            }
        ]
    }
]

export const researchProjectsContent: ResearchProject[] = [
    {
        title: "Learn AI with AI: Designing Conversational Agents to Support Older Adults in Learning about AI",
        firstAuthor: "Eugene Tang KangJie",
        authors: "Tianqi Song, Mengqi Shi, Yi-Chieh Lee",
        publication: "IJHCS 2026 - Full Paper",
        resourceLinks: [
            {
                label: "Paper",
                url: "https://www.sciencedirect.com/science/article/pii/S1071581926002284"
            },
            {
                label: "Manuscript",
                url: "https://drive.google.com/file/d/1emG7aQOfiCs0ZClPCCjRd__MtXJIloGJ/view?usp=sharing"
            },
            { 
                label: "Graphic",
                url: "https://drive.google.com/file/d/1MEYOhWFwN2rrGitn3Eo1itHlrnDgmZub/view?usp=sharing"
            }
        ]
    },
    {
        title: "AI Literacy Education for Older Adults: Motivations, Challenges and Preferences",
        firstAuthor: "Eugene Tang KangJie",
        authors: "Tianqi Song, Zicheng Zhu, Jingshu Li, Yi-Chieh Lee",
        publication: "CHI 2025 - Extended Abstract",
        resourceLinks: [
            {
                label: "Paper",
                url: "https://doi.org/10.1145/3706599.3720033"
            },
            {
                label: "Graphic",
                url: "https://drive.google.com/file/d/1-T1SC_2cHnepiQgVTcV4m05tCWgR-p8G/view?usp=sharing"
            }
        ]
    }

];

export const digitalArtProjectsContent: DigitalArtProject[] = [
    {
        title: "The Little Woodland",
        coverImagePath: "/designprojects/the-little-woodland/the-little-woodland-image-cover.svg",
        description:"A cute, playful illustrated character concept following four forest friends - Froggy, Foxy, Beary, Rabbity. I drew them with sticker craft in mind and conceptualize my art around different themes.",
        imagePaths: [
            "/designprojects/the-little-woodland/the-little-woodland-image-cover.svg",
            "/designprojects/the-little-woodland/the-little-woodland-image-1.svg",
            "/designprojects/the-little-woodland/the-little-woodland-image-2.svg",
            "/designprojects/the-little-woodland/the-little-woodland-image-3.svg",
            "/designprojects/the-little-woodland/the-little-woodland-image-4.svg",
            "/designprojects/the-little-woodland/the-little-woodland-image-5.svg"
        ]
    },
    {
        title: "Mocha Dandan",
        coverImagePath: "/designprojects/mocha-dandan/mocha-dandan-image-cover.svg",
        description:"I love the Mocha Dandan sticker pack that is popular on Telegram and Wechat! Hence, I drew more illustrations of Mocha Dandan using my own inspirations. Oh, and don't forget about Mocha Dandan's best friend, the bear!",
        imagePaths: [
            "/designprojects/mocha-dandan/mocha-dandan-image-cover.svg",
            "/designprojects/mocha-dandan/mocha-dandan-image-1.svg",
            "/designprojects/mocha-dandan/mocha-dandan-image-2.svg",
            "/designprojects/mocha-dandan/mocha-dandan-image-3.svg",
            "/designprojects/mocha-dandan/mocha-dandan-image-4.svg",
        ]
    },
    {
        title: "Brawl Stars Fanart Concepts",
        coverImagePath: "/designprojects/brawl-stars/brawl-stars-image-cover.svg",
        description:"Brawl Stars is one of my favorite mobile games! These are some of my illustrations and concept art for the game.",
        imagePaths: [
            "/designprojects/brawl-stars/brawl-stars-image-cover.svg",
            "/designprojects/brawl-stars/brawl-stars-image-1.svg",
            "/designprojects/brawl-stars/brawl-stars-image-2.svg",
            "/designprojects/brawl-stars/brawl-stars-image-3.svg",
            "/designprojects/brawl-stars/brawl-stars-image-5.svg",
            "/designprojects/brawl-stars/brawl-stars-image-6.svg",
            "/designprojects/brawl-stars/brawl-stars-image-7.svg",
            "/designprojects/brawl-stars/brawl-stars-image-8.svg",
        ]
    },
    {
        title: "Disney Fanart Concepts",
        coverImagePath: "/designprojects/disney/disney-image-cover.svg",
        description:"I am a huge fan of Disney since young. I love their illustrations, animations, and storytelling. These are some my fanart from a few of my favorite Disney movies.",
        imagePaths: [
            "/designprojects/disney/disney-image-cover.svg",
            "/designprojects/disney/disney-image-1.svg",
            "/designprojects/disney/disney-image-2.svg",
            "/designprojects/disney/disney-image-3.svg",
            "/designprojects/disney/disney-image-4.svg",
        ]
    },
    {
        title: "The Little Fruits",
        coverImagePath: "/designprojects/the-little-fruits/the-little-fruits-image-cover.svg",
        description:"Fruits with personalities! I drew this family of cute fruits where each brings something special to the family.",
        imagePaths: [
            "/designprojects/the-little-fruits/the-little-fruits-image-cover.svg",
            "/designprojects/the-little-fruits/the-little-fruits-image-1.svg",
            "/designprojects/the-little-fruits/the-little-fruits-image-2.svg"
        ]
    },
 
   
]

export const uxDesignProjectsContent : ProjectWithImage[] = [
    {
        title: "CampusCollab",
        description: "Students in NUS are often engaged in academic work and projects that require us to understand the perspectives of others. However, the process of recruiting external participation is difficult. Thus, we designed CampusCollab, a gamified mobile application that connects NUS students for recruitment of participants for surveys and studies.",
        imagePath: "/designprojects/ux/campuscollab.webp",
        resourceLinks: [
            {
                label: "Figma",
                url: "https://www.figma.com/proto/XM2FUlYNmmueSCpvl3NBco/Hi-Fidelity-Prototype-Draft-4?page-id=0%3A1&type=design&node-id=317-8392&viewport=10321%2C1420%2C0.96&t=DpBBt0jDZ9ae7zzp-1&scaling=scale-down&starting-point-node-id=317%3A8392&show-proto-sidebar=1&mode=design"
            },
            {
                label: "Report",
                url: "https://drive.google.com/file/d/1sZXfgF9J-gjk8yYb53cxMJgppY1Nz8_-/view?usp=sharing"
            }
        ]
    },
    {
        title: "Closetlogue",
        description: "Youths find it difficult to always be able to make good outfit choices where the process of choosing what to wear is more complex than what many of us think. Thus, we set out to create a digital interface to simplify the process of outfit selection, so that dressing well can be hassle and stress-free.",
        imagePath: "/designprojects/ux/closetlogue.webp",
        resourceLinks: [
            {
                label: "Figma",
                url: "https://www.figma.com/proto/WP2tj31qhJKM5NbFqecc9I/CS3240-Group-11-G3-High-Fidelity-Prototype?page-id=0%3A1&type=design&node-id=1-3007&viewport=652%2C400%2C0.04&t=1FpJpuswkiqnPkMS-1&scaling=scale-down&starting-point-node-id=1%3A3007&show-proto-sidebar=1&mode=design"
            },
            {
                label: "Website",
                url: "https://project0902.wixsite.com/closetlogue"
            }
        ]
    },
    {
        title: "ShareCar",
        description: "For the design of a mobile car sharing system, there are 2 important concerns for car owners. Firstly, they want to rent their cars to earn money when they are not using them. Secondly, they want to ensure that the customer takes good care of their cars. I designed ShareCar to navigate around these two concerns.",
        imagePath: "/designprojects/ux/sharecar.webp",
        resourceLinks: [
            {
                label: "Figma",
                url: "https://www.figma.com/proto/Z5NYAwaHV62sMLTeLvrIdv/ShareCar?page-id=0%3A1&node-id=1%3A2&starting-point-node-id=1%3A2&scaling=scale-down"
            },
            {
                label: "Report",
                url: "https://drive.google.com/file/d/1UBxyh1g8bX6E4rND1yOop-IeGyJmk6fH/view"
            }
        ]
    },
    {
        title: "Brand Guide for Dinosaur Illustrator",
        description: "How might we design a brand guide for a specific persona? In this project, I explore a brand guide created for a persona who specialises in creating dinosaur art for children's publications. Software used include Adobe Illustrator, Adobe Photoshop, and Adobe InDesign.",
        imagePath: "/designprojects/ux/dinosaur-brand-guide.webp",
        resourceLinks: [
            {
                label: "Graphic",
                url: "https://drive.google.com/file/d/13KjEDrpH8Cr0SIy8m-D9RgDj0qv4i8mP/view?usp=sharing"
            },
        ]
    },
    
]

export const academicServicesContent : ServiceExperience[] = [
    {
        role: "Reviewer, DIS 2026",
        date: "Mar 26",
        description: "Reviewed submissions on ageing for DIS 2026, and was awarded Special Recognition for Outstanding Review."
    },
    {
        role: "Teaching Assistant, National University of Singapore CS4218 Software Testing",
        date: "Jan 25 - May 25",
        description: "Assisted in grading coursework for 150 students, enhanced course materials, including tutorial questions and lecture slides, and actively supported student learning by responding to queries.",
    },
    {
        role: "Advisor, National University of Singapore CP2106 Independent Software Development Project",
        date: "Jan 25 - May 25",
        description: "Mentored 11 teams of Year 1 undergraduates over a 3-month software engineering project. I enabled all teams to successfully complete the programme with 3 teams achieving Artemis (Extreme), the highest level of distinction. In recognition of my contributions, I was honoured with the Best Advisor Award.",
    }
]

export const communityServicesContent : ServiceExperience[] = [
    {
        role: "GoldenBites",
        date: "Nov 26 - Jan 27",
        description: "Volunteered at nutrition workshops held for seniors at THK Ang Mo Kio to learn about healthy eating habits."
    },
    {
        role: " OGP Community",
        date: "Oct 26",
        description: "Taught seniors how to use Google Gemini and Google Translate, as part of the Build for Good: Tech Made Simple program held at Pek Kio Community Centre."
    },
    {
        role: "The Levelled Field",
        date: "Nov 25 - Dec 25",
        description: "Supported learners with intellectual disabilities in ChatGPT lessons."
    },
    {
        role: "Rare Disorders Society Singapore",
        date: "Jun 25",
        description: "Befriended individuals with rare disorders for arts and game sessions, as part of Project RAYS.",
    },
    {
        role: "Care Corner",
        date: "Jun 25",
        description: "Taught basic Scratch programming to primary school children.",
    },
    {
        role: "Paint-A-Home XXIV @ Hougang",
        date: "Jul 24",
        description: "Repainted a residential flat for Paint-A-Home XXIV @ Hougang.",
    },
    {
        role: "Muscular Dystrophy Association (Singapore)",
        date: "Jun 24, Jun 25",
        description: "Faciliated overnight camps organised for children.",
    },
    {
        role: "Family Central",
        date: "Dec 23 - Feb 24",
        description: "Designed and faciliated a workshop on Google Gemini for 80 older adults.",
        resourceLinks: [
            {
                label: "Affirmation Letter",
                url: "https://drive.google.com/file/d/13IGEfFVbVcrnagc7MOQgUgafsFGSEgLC/view?usp=sharing"
            },
            {
                label: "Workshop Slides",
                url: "https://www.canva.com/design/DAF4DHh6mOQ/RN-F0iLIKVB3h6P2N9cNiw/edit?utm_content=DAF4DHh6mOQ&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton"
            }
        ]
    },
    {
        role: "CampusImpact",
        date: "Oct 22 - Dec 22",
        description: "Planned and conducted academic and enrichment activities for a Primary 4 student.",
    },
    {
        role: "Work Live Digital",
        date: "Dec 21 - Aug 24",
        description: "Curated educational booklets on basic computer usage, faciliated computer classes for older adults, and developed a website for Work Live Digital.",
    },
    {
        role: "CDAC Singapore",
        date: "Feb 20 - Oct 20",
        description: "Provided academic support in Mathematics and Science to a Primary 6 student.",
    },
    {
        role: "Prison Fellowship Singapore",
        date: "Feb 20 - Oct 20",
        description: "Led a team of 5 to provide weekly tuition support and organise enrichment activities.",
        resourceLinks: [
            {
                label: "Testimonial",
                url: "https://drive.google.com/file/d/1gxwjOfSOZyAQnCoEh3Fh7czIlcuQVuUx/view?usp=sharing"
            }
        ]
    },



    

]
