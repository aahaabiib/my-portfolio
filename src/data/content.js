export const site = {
  name: "Ahsan Habib",
  title: "Frontend Developer · React / Next.js",
  designation: "Frontend Developer",
  headline: "I build frontend products that stay clear as they grow.",
  about:
    "I'm Ahsan Habib, a frontend developer based in Bangladesh. I focus on clean, responsive interfaces with React and Next.js. Currently working as a Junior Developer & Web Design Trainer and building real-world projects through the Programming Hero AI-Driven Full Stack program.",
  location: "Bangladesh · Open to opportunities",
  email: "aahaabiib@gmail.com",
  emailLink:
    "https://mail.google.com/mail/?view=cm&fs=1&to=aahaabiib@gmail.com",
  phone: "01303514238",
  whatsapp: "https://wa.me/8801303514238",
  github: "https://github.com/aahaabiib",
  linkedin: "https://www.linkedin.com/in/aahaabiib/",
  facebook: "https://www.facebook.com/NoNameHabib/",
  twitter: "https://twitter.com/",
  avatar: "https://github.com/aahaabiib.png",
  resumeUrl: "/resume.pdf",
};

export const aboutMe = {
  intro:
    "I'm Ahsan Habib — a frontend-focused developer from Bangladesh who loves turning ideas into clean, usable interfaces.",
  journey:
    "My programming journey started with curiosity about how websites work. I began with HTML and CSS, then moved into JavaScript, React, and Next.js. Along the way I joined City Computer Proshikhon Institute as a Junior Developer & Web Design Trainer, where I both build and teach. I'm also enrolled in Programming Hero's AI-Driven Full Stack Web Engineering program to strengthen backend skills, authentication, and real product workflows.",
  enjoy:
    "I enjoy building responsive UIs, solving layout and interaction problems, and shipping small but complete products — from market-price dashboards to workout trackers. Clean structure, readable code, and thoughtful UX matter more to me than flashy effects.",
  hobbies:
    "Outside of coding I like exploring new tools, teaching beginners, and staying active with simple outdoor activities. I'm always curious about how design and technology can make everyday life a little easier for people in Bangladesh.",
};

export const highlights = [
  {
    label: "Current",
    text: "Junior Developer & Trainer at City Computer Proshikhon Institute",
  },
  {
    label: "Learning",
    text: "AI-Driven Full Stack Web Engineering — Programming Hero",
  },
  {
    label: "Focus",
    text: "React, Next.js, Tailwind CSS & clean UI",
  },
];

export const experience = [
  {
    company: "City Computer Proshikhon Institute",
    role: "Junior Developer & Web Design Trainer",
    period: "Present",
    points: [
      "Teaching web design fundamentals and modern frontend practices to students.",
      "Building and maintaining responsive interfaces using HTML, CSS, Tailwind and JavaScript.",
      "Guiding learners through real project workflows and clean code habits.",
    ],
  },
  {
    company: "Programming Hero",
    role: "AI-Driven Full Stack Web Engineering",
    period: "Ongoing",
    points: [
      "Frontend: HTML, CSS, Tailwind CSS, JavaScript, React, Next.js",
      "Backend: Node.js, Express.js, MongoDB, REST APIs & authentication",
      "AI-assisted development with strong focus on fundamentals and clean code",
      "Product thinking, prototyping and deployment best practices",
    ],
  },
];

export const education = [
  {
    name: "Varendra University (VU), Rajshahi",
    degree: "",
    
    detail:
      "B.Sc. in Computer Science and Engineering",   
      period: "Completed",
  },
  {
    name: "Web Design Level 3",
    degree: "Professional course",
    
    detail:
      "Completed structured web design training covering modern layout, responsive design, and frontend fundamentals.",
    period: "Completed",
  },
];

export const skillCategories = [
  {
    name: "Frontend",
    skills: [
      { name: "React", level: 85 },
      { name: "Next.js", level: 80 },
      { name: "JavaScript", level: 85 },
      { name: "TypeScript", level: 65 },
      { name: "HTML / CSS", level: 90 },
      { name: "Tailwind CSS", level: 88 },
    ],
  },
  {
    name: "Backend & Data",
    skills: [
      { name: "Node.js", level: 70 },
      { name: "Express.js", level: 68 },
      { name: "MongoDB", level: 65 },
      { name: "REST APIs", level: 75 },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git & GitHub", level: 80 },
      { name: "Vite", level: 75 },
      { name: "Figma", level: 60 },
      { name: "Vercel", level: 78 },
    ],
  },
];

export const projects = [
  {
    id: "bazardor",
    number: "01",
    name: "BazarDor",
    tag: "Personal project · Market data",
    role: "Frontend Developer",
    summary:
      "A modern, responsive web app that shows daily market prices of essential commodities in Bangladesh. Users can view price changes, compare markets, and track rising or falling items.",
    contribution:
      "Built the full frontend with Next.js and Tailwind. Implemented live price ticker, rising/falling sections, category filtering, product detail pages, sorting, authentication, skeleton loaders, and Bengali numerals throughout the UI.",
    stack: ["Next.js", "React", "Tailwind CSS", "DaisyUI"],
    stackLabel: "Next.js / React / Tailwind CSS / DaisyUI",
    note: "Public frontend · Source available",
    live: "https://bazardor-mkdw.vercel.app/",
    github: "https://github.com/aahaabiib/bazardor",
    emoji: "🛒",
    blurb:
      "Daily market prices of essential commodities — rice, lentils, oil, vegetables, fish & more.",
    previewTitle: "বাজার দর",
    previewSub: "Live market prices for Bangladesh",
    previewBg: "from-emerald-50 to-green-100",
    challenges:
      "Handling live price data with smooth updates, supporting Bengali numerals and categories, and keeping the UI fast on mobile while showing many products and filters.",
    improvements:
      "Add historical price charts, market comparison maps, offline caching, and admin tools for verifying daily prices. Plan to expand categories and improve accessibility.",
  },
  {
    id: "fitlog",
    number: "02",
    name: "FitLog",
    tag: "Personal project · Fitness",
    role: "Frontend Developer",
    summary:
      "A dark, focused gym companion. Explore twelve curated workouts with equipment, difficulty, sets/reps and step-by-step instructions. Build today's plan or save lifts for later — data persists across reloads.",
    contribution:
      "Built the full interface with Next.js App Router. Implemented responsive workout grid, search & sort, Today's Plan with live metrics, Saved for Later, toast feedback, and localStorage persistence.",
    stack: ["Next.js", "React", "Tailwind CSS", "localStorage"],
    stackLabel: "Next.js / React / Tailwind CSS / localStorage",
    note: "Public frontend · Source available",
    live: "https://fitlog-umber-alpha.vercel.app/",
    github: "https://github.com/aahaabiib/fitlog",
    emoji: "💪",
    blurb:
      "Workout library with search, sorting, daily plan and local persistence.",
    previewTitle: "FitLog",
    previewSub: "Dark gym companion — browse workouts, build today's plan",
    previewBg: "from-zinc-900 to-zinc-800",
    dark: true,
    challenges:
      "Designing a clear daily plan flow with limits, persisting state reliably in localStorage, and keeping the dark UI readable across devices without clutter.",
    improvements:
      "Add user accounts, workout history graphs, custom exercise creation, and optional backend sync so plans survive across devices.",
  },
  {
    id: "fixmate",
    number: "03",
    name: "Fixmate",
    tag: "Personal project · Service booking",
    role: "Full Stack Developer",
    summary:
      "A full-stack service booking platform where users browse and book home/service providers, manage bookings, and providers handle service listings with secure authentication.",
    contribution:
      "Built client and server sides. Implemented service browsing with filters, booking flow, CRUD for listings, protected routes, email/password and Google auth with JWT, and responsive UI with toast feedback.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
    stackLabel: "React / Node.js / Express / MongoDB / JWT / Tailwind",
    note: "Client + Server · Source available",
    live: "https://fixmate-client-nine.vercel.app/",
    github: "https://github.com/aahaabiib/fixmate-client",
    githubServer: "https://github.com/aahaabiib/fixmate-server",
    emoji: "🔧",
    blurb:
      "Book home services, manage listings, and handle auth with a full-stack booking platform.",
    previewTitle: "Fixmate",
    previewSub: "Service booking platform — browse, book, manage",
    previewBg: "from-orange-50 to-amber-100",
    challenges:
      "Coordinating client and server auth with JWT, protecting routes correctly, and keeping booking and listing flows clear on both mobile and desktop.",
    improvements:
      "Add reviews and ratings, payment integration, real-time booking status, and an admin dashboard for providers and platform ops.",
  },
];

export function getProjectById(id) {
  return projects.find((p) => p.id === id);
}
