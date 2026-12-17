import Link from "next/link";
import { getProjects, Project } from "@/lib/projects";
import ProjectCard from "@/components/project-card";
import BackdropSpace from "@/components/backdrop-space";
import PageTransition from "@/components/page-transition";



const projects: Project[] = [
  {
    title: "Portfolio Website",
    description: "This site: a personal portfolio with flip-card projects, a photo gallery and an animated mascot.",
    link: "https://github.com/rresnik2/rresnik2.github.io",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Canvas", "GitHub Pages"],
    buildStatus: "success",
    bulletPoints: [
      "Built the site on Next.js and Tailwind CSS, exported as static pages for GitHub Pages.",
      "Made flip cards that show a project overview on the front and full details on the back.",
      "Animated Richie, a canvas sprite mascot with its own engine, that perches on the page.",
      "Added page transitions and a photo gallery with a custom image loader.",
    ],
    kind: "Website",
    image: "/PortfolioCapture.png",
    lighthouse: 96,
    linkType: "code",
    artifact: 1,
  },
  {
    title: "Overload",
    description: "Strength training log on the web, iPhone, Apple Watch, Android and Wear OS, with next-session targets, progress forecasts and evidence-based coaching.",
    link: "https://overload67.com",
    technologies: ["Next.js", "TypeScript", "Swift", "SwiftUI", "Kotlin", "Jetpack Compose", "PostgreSQL", "Prisma", "Better Auth", "Claude API", "Playwright"],
    buildStatus: "success",
    bulletPoints: [
      "Built an offline-first logger: sets save on the device first and sync to PostgreSQL through an outbox.",
      "Rebuilt the app natively in SwiftUI and Kotlin, with logging on Apple Watch and Wear OS, widgets, shortcuts, Apple Health and Health Connect.",
      "Kept the web, iOS and Android apps in step with shared conformance fixtures generated from the TypeScript logic.",
      "Designed a weight-plate dial for phone navigation with rest timers on its rim.",
      "Opened each working set at a next-session target from a double-progression rule, with a “why?” that explains it.",
      "Imported exercises from social posts and filmed sets, matched with the Claude API and TypeSafe’s Jev.",
      "Showed exercises as 3D figures whose motion is traced from video.",
      "Wrote 13 evidence-based insight rules and a weekly review from the Claude API.",
      "Scoped all data to the signed-in user with Better Auth, passkeys, invite-only sign-up and isolation tests.",
      "Tested with 10,000+ automated tests across web, iOS and Android, plus Playwright end-to-end and visual tests.",
    ],
    kind: "Web, iOS and Android apps",
    image: "/OverloadCapture.png",
    lighthouse: 99,
    linkType: "live",
    artifact: 2,
  },
  {
    title: "Leasing CRM",
    description: "CRM for leasing agents with a follow-up dashboard, lead timelines and tour scheduling.",
    link: "https://leasing-crm.vercel.app/",
    technologies: ["React", "Vite", "Tailwind CSS", "Firestore", "Claude API", "Python", "FastAPI", "Vitest", "Vercel", "Render"],
    buildStatus: "success",
    bulletPoints: [
      "Built a Today dashboard that ranks follow-ups by lead score and due time.",
      "Built lead workspaces with an activity timeline, tasks and a score breakdown.",
      "Added a week calendar for tours that only offers open time slots.",
      "Scored leads in FastAPI on Render, with a Claude Haiku 5.5 assistant for questions.",
      "Built a design system on Tailwind tokens and tested the app with 669 Vitest tests.",
    ],
    kind: "Web app",
    image: "/LeasingCRMCapture.png",
    lighthouse: 94,
    linkType: "live",
    artifact: 3,
  },
  {
    title: "Fuel Port",
    description: "Native Apple silicon port of the 2009 open-world off-road racer FUEL, reverse engineered from its executable and rebuilt on a new Metal engine.",
    link: "https://github.com/rresnik2/fuel-macos/tree/main",
    technologies: ["C++", "Objective-C++", "Metal", "MetalFX", "Jolt Physics", "CMake", "Core Audio", "GameController", "Ghidra"],
    buildStatus: "in progress",
    bulletPoints: [
      "Reverse engineered FUEL.exe in Ghidra and tracked all 11,208 in-scope functions in a ledger, about 68% decoded.",
      "Decoded the game's archives, textures, meshes and 140 km world heightfield from its data files.",
      "Wrote a Metal renderer for vehicles, terrain, sky and streamed world objects, with temporal upscaling groundwork for MetalFX.",
      "Tuned Jolt Physics driving for 72 vehicles from the game's own mass, engine and gearbox data.",
      "Rebuilt FUEL's race logic and AI opponents, with ghost lines decoded from the executable.",
      "Checked each system against FUEL's own behavior with test vectors from running its code under an emulator, including physics, render, HUD and a 262-event check.",
      "Completed 32 faithful feature packages, including race rules, map and navigator, weather and vehicle effects, animation and save import, and fixed play-testing bugs the way FUEL does it, such as the AI difficulty never being set.",
      "Added controller support with Xbox and PlayStation prompts, FUEL's remap page and DualSense haptics.",
      "Added features beyond the original: nitrous, a traction governor, a vehicle upgrade system with career economy, custom vehicles and a reworked player character.",
      "Packaged a double-clickable macOS launcher that ships no game files, coordinating the work with Claude Code and many parallel AI agents.",
    ],
    reflection:
      "This taught me a lot about the current limitations of Claude Opus. Porting over a whole game is a lot of context for the model to track, so the process requires many small steps. Every function had to be found, decoded, then covered (ported, absorbed, or replaced). About 51.5% (57.3% by code size) of functions are covered. I learned when to draw the line between porting and replacing the original code. It was most important to directly port all the world terrain, objects, rendering, UI, AI, physics, and career path. While that may sound like the whole game, it made more sense to later add additional haptics, adaptive triggers for the controller, as well as a nitrous system and vehicle upgrades.",
    kind: "Native macOS game port",
    image: "/FuelPortCapture.jpg",
    linkType: "code",
    artifact: 4,
  },
  {
    title: "GameTime",
    description: "Vertical, swipe-to-discover feed of live gaming streams for iOS, Android and web from one Expo codebase.",
    link: "https://gametime-gold.vercel.app",
    technologies: ["Expo", "React Native", "TypeScript", "Expo Router", "Supabase", "PostgreSQL", "EAS", "Vercel", "GitHub Actions", "Jest", "pgTAP"],
    buildStatus: "in progress",
    bulletPoints: [
      "Set up one Expo SDK 58 codebase that ships to iOS, Android and the web, with a five-tab layout that becomes a sidebar on wide screens.",
      "Designed the Postgres schema in Supabase with row-level security, covered by 16 pgTAP tests for policies such as blocked users.",
      "Locked stream status, playback info and viewer counts to the server with column-level privileges, so only the video webhook can set them.",
      "Built a dark theme from design tokens and base components: the LIVE pill, game chips, avatars and buttons.",
      "Ran CI on every pull request (lint, typecheck, Jest, web export, migrations and RLS tests) with a protected main branch.",
      "Deployed web previews per pull request on Vercel and native builds through EAS profiles, with decision records for each product choice.",
    ],
    reflection:
      "I learned more about the organization structure of users and services for a multi-user platform. This app requires communication across four different services to function. On top of that there are multiple user types to set up in AWS and invite collaborators too.",
    kind: "Cross-platform app",
    image: "/GameTimeCapture.jpg",
    video: "/GameTimeDemo.mp4",
    linkType: "live",
    artifact: 5,
  },
  {
    title: "Agent Skills Manager",
    description: "Web application for posting and managing agent skills.",
    link: "https://agent-skills-manager-theta.vercel.app/",
    technologies: ["React", "Next.js", "Tailwind CSS", "Prisma", "PostgreSQL", "Vercel", "TypeScript", "DaisyUI", "Zod"],
    buildStatus: "success",
    bulletPoints: [
      "Implemented a web application for managing agent skills, allowing users to add, edit, and delete skills.",
      "Designed and implemented a RESTful API using NextJS, Prisma and PostgreSQL.",
      "Created a responsive and user-friendly frontend using React, Tailwind CSS, and DaisyUI.",
      "Implemented form validation using Zod to ensure data integrity.",
      "Cookie-based authentication and password change functionality.",
      "Deployed the application on Vercel, ensuring high availability and performance.",
    ],
    kind: "Web app",
    image: "/AgentSkillsManagerCapture.png",
    lighthouse: 99,
    linkType: "live",
  },
  {
    title: "Trivia Maze Game",
    description: "Single-player Java desktop game created as a course project built with three developers.",
    link: "https://github.com/Jessewa-uw/TCSS360MazeProject",
    technologies: ["Java", "JSwing", "SQLite"],
    buildStatus: "success",
    bulletPoints: [
      "Wrote the repository for reading the database and implemented the user interface using Java Swing.",
      "Wrote the save manager to handle game state persistence by using Java serialization.",
      "Implemented a custom algorithm to generate a maze with a unique solution and random trivia questions.",
      "Wrote JUnit tests to ensure the correctness of the game logic.",
    ],
    kind: "Java desktop game",
    image: "/TriviaMazeCapture.png",
    linkType: "code",
  },
];

export default async function ProjectsPage() {
  // const projects = await getProjects();     
  return (
    <PageTransition>
    <div className="rounded-4xl mx-4 py-8 mt-24 md:mt-40">
      <section className="bg-paper text-ink px-4 py-12 md:px-12 md:py-16">
        <h1 data-richie-perch="heading" className="text-3xl text-center mb-12 underline decoration-vermilion underline-offset-10">01/Projects</h1>
        {/* min() so a phone narrower than one 300px card doesn't overflow */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-8">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </section>
    </div>
    <BackdropSpace />
    </PageTransition>
  );
}   