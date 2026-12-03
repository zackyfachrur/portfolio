import type { Project } from "../types/project";

const image = (name: string) => `/assets/images/project/${name}`;

const ExalnaImages = [
    image("exalna-project.jpg"),
    image("exalna-project-1.jpg"),
    image("exalna-project-2.jpg"),
    image("exalna-project-3.jpg"),
];

const WarnetImages = [
    image("warnet-project.jpg"),
    image("warnet-project-1.jpg"),
    image("warnet-project-2.jpg"),
    image("warnet-project-3.jpg"),
];

const StickchainImages = [
    image("stickchain-project.jpg"),
    image("stickchain-project-1.jpg"),
    image("stickchain-project-2.jpg"),
    image("stickchain-project-3.jpg"),
    image("stickchain-project-4.jpg"),
    image("stickchain-project-5.jpg"),
];

const PringastulaImages = [
    image("pringastula-project.jpg"),
    image("pringastula-project-1.jpg"),
    image("pringastula-project-2.jpg"),
    image("pringastula-project-3.jpg"),
];

// const RestaurantImages = [
//     image("restaurant-project.jpg"),
//     image("restaurant-project-1.jpg"),
//     image("restaurant-project-2.jpg"),
//     image("restaurant-project-3.jpg"),
//     image("restaurant-project-4.jpg"),
//     image("restaurant-project-5.jpg"),
//     image("restaurant-project-6.jpg"),
// ];

const SampahCerdasImages = [
    image("sampahcerdas-project.jpg"),
    image("sampahcerdas-project-1.jpg"),
    image("sampahcerdas-project-2.jpg"),
    image("sampahcerdas-project-3.jpg"),
    image("sampahcerdas-project-4.jpg"),
];

const IzzistayImages = [
    image("izzistay-project.jpg"),
    image("izzistay-project-1.jpg"),
    image("izzistay-project-2.jpg"),
    image("izzistay-project-3.jpg"),
    image("izzistay-project-4.jpg"),
];

export const projects: Project[] = [
    {
        id: 1,
        slug: "exalna-platform",
        name: "Exalna Platform",
        description:
            "Built an AI-powered platform to streamline supplier discovery and simplify cross-border trade processes.",
        challenge:
            "Suppliers were hard to discover and cross-border trade processes were slow, manual, and error-prone, making it difficult for businesses to scale sourcing efficiently.",
        solution:
            "Built an AI-powered platform that automates supplier matching and streamlines document handling, cutting process time significantly and giving businesses a clearer view of trusted suppliers.",
        role: "Full-stack Developer",
        duration: "3 Months",
        year: "2025",
        client: "Exalna",
        category: ["AI Wrapper"],
        techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "OpenAI API", "Tailwind CSS"],
        images: ExalnaImages,
    },
    {
        id: 2,
        slug: "warnet-management-system",
        name: "Warnet Management System",
        description:
            "Developed a comprehensive management system for warnet operations, including user authentication, game management, and billing.",
        challenge:
            "Warnet owners relied on manual bookkeeping to track billing, session time, and customer usage, causing frequent calculation errors and difficulty monitoring multiple PC units at once.",
        solution:
            "Built a management system with real-time session tracking, automated billing, and a monitoring dashboard so owners can oversee every unit and transaction from a single interface.",
        role: "Frontend Developer",
        duration: "2 Months",
        year: "2025",
        client: "Local Warnet Business",
        category: ["Front-End", "Bill Management", "Monitoring", "Maps"],
        techStack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MySQL", "Google Maps API"],
        images: WarnetImages,
    },
    {
        id: 3,
        slug: "stickchain-game-platform",
        name: "Stickchain Game Platform",
        description:
            "Built a blockchain-based game platform with secure authentication and integrated crypto payment system.",
        challenge:
            "Players needed a trustworthy way to own and trade in-game assets, while the platform required secure authentication and a payment flow that could handle crypto transactions reliably.",
        solution:
            "Developed a game platform integrated with blockchain-based asset ownership, secure wallet authentication, and a streamlined crypto payment system for smooth in-game transactions.",
        role: "Full-stack Developer",
        duration: "4 Months",
        year: "2025",
        client: "Stickchain",
        category: ["Authentication", "Blockchain", "Payment"],
        techStack: ["React", "TypeScript", "Solidity", "Ethers.js", "Node.js", "MongoDB"],
        images: StickchainImages,
    },
    {
        id: 4,
        slug: "pringastula-company-profile",
        name: "Pringastula Company Profile",
        description:
            "A modern company profile website for Pringastula, showcasing their services and achievements.",
        challenge:
            "Pringastula needed a professional online presence that clearly communicated their services and credibility to potential clients, replacing an outdated static site.",
        solution:
            "Designed and built a modern, responsive company profile website with clear service sections, achievement highlights, and fast load times to leave a strong first impression.",
        role: "Frontend Developer",
        duration: "3 Weeks",
        year: "2025",
        client: "Pringastula",
        category: ["Company Profile"],
        techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
        images: PringastulaImages,
    },
    // {
    //     id: 5,
    //     slug: "restaurant-management-system",
    //     name: "Restaurant Management System",
    //     description:
    //         "A modern restaurant management system for efficient operations and customer service.",
    //     challenge:
    //         "The restaurant struggled with manual order tracking, an unorganized menu, and slow checkout process, leading to longer wait times and occasional order mistakes.",
    //     solution:
    //         "Built a management system covering digital menu handling, secure staff authentication, order processing with an integrated cart, and payment handling to speed up service and reduce errors.",
    //     role: "Full-stack Developer",
    //     duration: "2.5 Months",
    //     year: "2025",
    //     client: "Local Restaurant Business",
    //     category: ["Management Food Menu", "Authentication", "Payment Order", "Cart"],
    //     techStack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    //     images: RestaurantImages,
    // },
    {
        id: 5,
        slug: "sampah-cerdas-system",
        name: "Sampah Cerdas System",
        description:
            "Smart waste tracking system for efficient trash collection management. Drivers manage routes & pickups while users monitor bin status in real-time.",
        challenge:
            "Waste collection routes were planned manually without real-time visibility into bin status, causing inefficient pickups and residents unaware of when collection would occur.",
        solution:
            "Developed a smart tracking system with live maps for drivers to manage routes and pickups efficiently, while residents can monitor bin status and collection schedules in real-time.",
        role: "Full-stack Developer",
        duration: "3 Months",
        year: "2026",
        client: "Sampah Cerdas",
        category: ["Maps", "Management System", "Tracking"],
        techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Google Maps API", "Leaflet.js"],
        images: SampahCerdasImages,
    },
    {
        id: 6,
        slug: "izzistay-booking-system",
        name: "Izzistay Booking System",
        description:
            "Smart accommodation booking system for efficient room management. Guests can browse available rooms, make reservations, and receive updates on their stay.",
        challenge:
            "Accommodation availability and booking processes were manual, leading to inefficiencies and guests lacking real-time information about room status.",
        solution:
            "Developed a comprehensive booking system with real-time availability updates, streamlined reservation processes, and automated communication for guests.",
        role: "Full-stack Developer",
        duration: "3 Months",
        year: "2026",
        client: "Izzistay",
        category: ["Booking", "Management System", "AI Recommendation"],
        techStack: ["React", "TypeScript", "Laravel", "MySQL"],
        images: IzzistayImages,
    },
];