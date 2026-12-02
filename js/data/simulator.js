window.StackMatch = window.StackMatch || {};

window.StackMatch.sampleRoles = [
  {
    id: "frontend",
    label: "Frontend",
    roleTitle: "Frontend Developer (Junior)",
    skills: [
      {
        name: "CSS",
        required: true,
        minLevel: 2,
        defaultUserLevel: 3,
        roadmapHint: "Pelajari layout Flexbox, Grid, dan responsive design.",
      },
      {
        name: "React",
        required: true,
        minLevel: 3,
        defaultUserLevel: 1,
        roadmapHint: "Kuasai React (State, Hooks & Component Pattern).",
      },
      {
        name: "TypeScript",
        required: false,
        minLevel: 2,
        defaultUserLevel: 2,
        roadmapHint: "Pahami tipe dasar, interface, dan generics.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    roleTitle: "Backend Engineer (Entry)",
    skills: [
      {
        name: "Node.js",
        required: true,
        minLevel: 2,
        defaultUserLevel: 2,
        roadmapHint: "Bangun REST API modular dan async error handling.",
      },
      {
        name: "PostgreSQL",
        required: true,
        minLevel: 2,
        defaultUserLevel: 1,
        roadmapHint: "Pelajari query relasional, index, dan optimasi SQL.",
      },
      {
        name: "Docker",
        required: false,
        minLevel: 1,
        defaultUserLevel: 0,
        roadmapHint: "Kenali container, Dockerfile, dan docker-compose.",
      },
    ],
  },
  {
    id: "fullstack",
    label: "Fullstack",
    roleTitle: "Fullstack Web Developer",
    skills: [
      {
        name: "Next.js",
        required: true,
        minLevel: 2,
        defaultUserLevel: 2,
        roadmapHint: "Pertajam App Router, Server Actions, dan caching.",
      },
      {
        name: "TypeScript",
        required: true,
        minLevel: 2,
        defaultUserLevel: 2,
        roadmapHint: "Terapkan type-safety end-to-end dari API ke UI.",
      },
      {
        name: "Tailwind CSS",
        required: false,
        minLevel: 2,
        defaultUserLevel: 3,
        roadmapHint: "Rapikan design token dan responsive utility classes.",
      },
    ],
  },
];
