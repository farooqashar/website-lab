export interface ProfileLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  tags: readonly string[];
}

export interface RecentProject extends Project {
  id: string;
  glyph: string;
  color: string;
  repoUrl?: string;
}

export interface EarlierProject extends Project {
  imageUrl: string;
  fullImageUrl: string;
  imageAlt: string;
}

export const profile = {
  "name": "Ashar Farooq",
  "siteUrl": "https://asharfarooq.xyz/",
  "headline": "Software Engineer | MIT EECS (BS '23, MEng '25)",
  "subtitle": "Software Engineer at an AI startup · MIT EECS (BS '23, MEng '25)",
  "heroRoles": [
    "a Thinker",
    "a Developer",
    "a Researcher",
    "a Traveler",
    "an MIT Grad",
    "a Software Engineer",
    "an Extreme Couponer"
  ],
  "about": "I am Ashar Farooq, from Long Island, NY and from Karachi, Pakistan. Having lived half of my life in the United States as a Muslim immigrant, I have realized the age-old idea that education is something to fall back on. As a gratitude for my life, I have worked to explore as much as I can and create as many opportunities as I can. I love all things tech and am excited to engage with the intersection of computer science and impactful products/programs as a graduate of MIT Electrical Engineering and Computer Science Department (with Bachelor of Science and Master of Engineering degrees).",
  "facts": {
    "birthday": "September 27",
    "birthDate": "2000-09-27",
    "birthplace": "Karachi, Pakistan",
    "hometown": "Huntington Station, NY",
    "location": "Long Island, NY",
    "highestDegree": "Master of Engineering",
    "countriesTraveled": 60,
    "usStatesAndTerritoriesVisited": 33
  },
  "resumeUrl": "https://asharfarooq.xyz/Ashar_Farooq_Resume_2025_11_09.pdf",
  "contactLinks": [
    {
      "label": "Email",
      "href": "mailto:asharfarooq@alum.mit.edu"
    },
    {
      "label": "GitHub",
      "href": "https://github.com/farooqashar/"
    },
    {
      "label": "LinkedIn",
      "href": "https://www.linkedin.com/in/ashar-f-415249131/"
    },
    {
      "label": "X",
      "href": "https://x.com/ashar7041"
    },
    {
      "label": "Facebook",
      "href": "https://www.facebook.com/ashar.farooq.395"
    },
    {
      "label": "Instagram",
      "href": "https://www.instagram.com/ashar115/"
    },
    {
      "label": "Book a Meeting",
      "href": "https://calendly.com/asharfarooq/"
    }
  ],
  "otherLinks": [
    {
      "label": "AI Portfolio",
      "href": "https://ai.asharfarooq.xyz/"
    },
    {
      "label": "Reading Shelf",
      "href": "https://reading.asharfarooq.xyz/"
    },
    {
      "label": "AI Tools I've Tried",
      "href": "https://tools.asharfarooq.xyz/"
    },
    {
      "label": "/now",
      "href": "https://asharfarooq.xyz/now"
    },
    {
      "label": "Buy Me a Coffee",
      "href": "https://buymeacoffee.com/asharfarooq"
    }
  ],
  "nowUpdate": {
    "lastUpdated": "December 2026",
    "date": "2026-12",
    "title": "Now",
    "kicker": "A personal update",
    "intro": "What I’m building, trying, and reading lately.",
    "items": [
      {
        "text": "Building AI agents and infrastructure at SantAI in New York.",
        "link": {
          "label": "SantAI",
          "href": "https://sant.ai/"
        }
      },
      {
        "text": "Shipping small side projects on my AI portfolio.",
        "link": {
          "label": "AI portfolio",
          "href": "https://ai.asharfarooq.xyz/"
        }
      },
      {
        "text": "Reading and saving articles to my Reading Shelf.",
        "link": {
          "label": "Reading Shelf",
          "href": "https://reading.asharfarooq.xyz/"
        }
      },
      {
        "text": "Traveling when I can. See the travel map.",
        "link": {
          "label": "travel map",
          "href": "https://ashar-travel.vercel.app/"
        }
      }
    ],
    "contactPrompt": "Building a small tool you use every day, or have a good read to share? I’d love to hear about it.",
    "href": "https://asharfarooq.xyz/now"
  },
  "photos": {
    "avatar": import.meta.env.BASE_URL + "img/asharb.jpg",
    "portrait": import.meta.env.BASE_URL + "img/ashar.webp",
    "hero": import.meta.env.BASE_URL + "img/asharflag.webp"
  }
} as const;

export const skills = [
  {
    "group": "Languages",
    "tags": [
      "Python",
      "TypeScript",
      "JavaScript",
      "HTML/CSS",
      "SQL",
      "Bash"
    ]
  },
  {
    "group": "Frontend",
    "tags": [
      "React",
      "Next.js",
      "Vue.js",
      "SvelteKit",
      "Vite"
    ]
  },
  {
    "group": "Backend",
    "tags": [
      "Node.js",
      "Express",
      "Socket.io / WebSockets",
      "Flask",
      "Django",
      "REST APIs"
    ]
  },
  {
    "group": "AI",
    "tags": [
      "AI agents (building and deploying)",
      "RAG",
      "Knowledge bases",
      "MCP servers",
      "Prompt engineering",
      "Agent workflow design",
      "AI coding agents (Claude Code, Codex)",
      "NLP and deep learning (LSTM, CNN)"
    ]
  },
  {
    "group": "AI frameworks and models",
    "tags": [
      "Claude API",
      "Claude Agent SDK",
      "OpenAI Agents SDK",
      "Google ADK",
      "FastMCP",
      "Hugging Face",
      "Ollama",
      "OpenRouter",
      "LiteLLM",
      "Multi-provider LLM integration"
    ]
  },
  {
    "group": "Cloud",
    "tags": [
      "AWS",
      "Cloudflare (DNS, CDN, Workers, D1)",
      "Vercel",
      "Netlify",
      "Render",
      "Heroku"
    ]
  },
  {
    "group": "DevOps and infra",
    "tags": [
      "Docker / containerized development",
      "Domains and DNS management",
      "Serverless functions",
      "Linux servers (SSH, VPS)"
    ]
  },
  {
    "group": "Software engineering",
    "tags": [
      "Git",
      "GitHub Actions / CI/CD",
      "Python packaging (uv, PyPI)",
      "Regression testing and QA",
      "Algorithms and data structures",
      "Computer systems",
      "Machine learning",
      "Software design and testing"
    ]
  },
  {
    "group": "Working style",
    "tags": [
      "Leadership",
      "Communication",
      "Teaching",
      "Mentoring",
      "Research",
      "Event and program management"
    ]
  }
] as const;

export const experience = [
  {
    "title": "Member of Technical Staff",
    "company": "SantAI",
    "location": "New York City",
    "dates": "September 2025 - Present",
    "highlights": [
      "Developed and optimized advanced Retrieval-Augmented Generation (RAG) pipelines for custom LLM agents, achieving a 2× improvement in response speed and retrieval accuracy",
      "Designed and built a scalable MCP Directory platform hosting hundreds of MCP servers, integrating external and internal environments with support for forums, automated deployments, and live scripting",
      "Built and operate the company's cloud infrastructure on AWS and Cloudflare, including Docker-based containerized services, DNS and domain management, server performance improvements, and a LiteLLM gateway that routes agent traffic across multiple model providers",
      "Built platform features for knowledge bases, agentic workflows, codebases, and agents"
    ]
  },
  {
    "title": "Associate Full-Stack/Infrastructure Software Engineer",
    "company": "Dispel",
    "location": "New York Metropolitan Area/Remote",
    "dates": "February 2024 - December 2024",
    "highlights": [
      "Pioneered features related to the core Dispel remote access platform and backend cloud infrastructure, including logic updates for job queue requests to handle tens of thousands of updates in a divide-and-conquer approach",
      "Closed more than 95 tickets to fix existing and new bugs in the product architecture of Dispel, helping Web & API, Quality Assurance (QA), Infrastructure, and DevOps teams with regression testing and integrations"
    ]
  },
  {
    "title": "Software Engineering Intern",
    "company": "Uliza",
    "location": "Cape Town, South Africa",
    "dates": "June 2023 - August 2023",
    "highlights": [
      "Using Python and Natural Language Processing techniques, designed and implemented 10 LSTM models, 14 CNN models, and other model combinations in order to detect local African languages from local audio files, resulting in a best testing accuracy of 99.7%",
      "Collaborated with company leadership to produce efficient programs to turn hundreds of hours of human interviews in local vulnerable African languages, such as N|uu, into readable PDF, CSV, and XML formats along with implementing automated translated interview video subtitles for the preservation of near-extinct languages"
    ]
  },
  {
    "title": "Software Engineering Intern",
    "company": "Flowcode",
    "location": "New York City/Hybrid",
    "dates": "June 2022 - August 2022",
    "highlights": [
      "Worked as part of the Activation Engineering Team on a new variant of a feature product designed specifically for improving the conversion rate of college students claiming a Flowcode QR code",
      "Using Next.js, React.js, and Front-End Web Development Libraries, developed a new feature for showcasing the nearest print stores for a customer in the checkout phase of a Flowcode QR code"
    ]
  },
  {
    "title": "Software Engineering Intern",
    "company": "Memorang",
    "location": "Remote",
    "dates": "February 2021 - August 2021",
    "highlights": [
      "Designed, prototyped, and implemented a Content Management System (CMS) for Memorang's administrative users on their web application",
      "Using Next.js, React.js, and principles of Material Design, developed a new feature for displaying plans and bundles of different Memorang services while engaging 1:1 with company engineers"
    ]
  },
  {
    "title": "Undergraduate Researcher",
    "company": "MIT Digital Humanities Lab",
    "location": "Remote",
    "dates": "June 2021 - August 2021",
    "highlights": [
      "Collaborated with lab mentors and members in order to synthesize methods for conducting textual gender analysis on historical corpora",
      "Implemented a frontend and backend pipeline for a web application for conducting gender analysis using a toolkit",
      "Implemented a Django/React-based full stack web application for the sonification of text",
      "Coordinated regularly with team members on the development and testing stages of the web application"
    ]
  }
] as const;

export const education = [
  {
    "degree": "Master of Engineering in Electrical Engineering and Computer Science",
    "dates": "2024 - 2025",
    "school": "Massachusetts Institute of Technology, Cambridge, MA"
  },
  {
    "degree": "Bachelor of Science in Computer Science and Engineering",
    "dates": "2019 - 2023",
    "school": "Massachusetts Institute of Technology, Cambridge, MA"
  },
  {
    "degree": "High School Advanced Diploma",
    "dates": "2015 - 2019",
    "school": "Walt Whitman High School, South Huntington, NY"
  }
] as const;

export const coursework = [
  "Introduction to Algorithms",
  "Design and Analysis of Algorithms",
  "Mathematics for Computer Science",
  "Introduction to Machine Learning",
  "Fundamentals of Programming",
  "Computer Systems Engineering",
  "Elements of Software Construction",
  "Computation Structures",
  "Software Studio"
] as const;

export const activities = [
  {
    "title": "Research Assistant",
    "description": "Worked with MIT Sloan School to synthesize analysis on societal impact of AI and Big Data"
  },
  {
    "title": "Teaching Assistant (TA)",
    "description": "Guided students and conducted office hours in MIT’s introductory Python classes 6.100A, 6.100B, and 6.100L."
  },
  {
    "title": "Physics Mentor",
    "description": "Guided students on problem sets in MIT’s introductory electricity and magnetism class 8.02"
  },
  {
    "title": "Product Assistant",
    "description": "Created an augmented reality application to recognize soda cans using Vuforia and Unity for Danfoss"
  },
  {
    "title": "Technology and Data Director",
    "description": "Managed all the technical platforms for the 2020 MIT Virtual Fall Career Fair Series"
  },
  {
    "title": "Mentor",
    "description": "Tutored mathematics and science to children affected by the COVID-19 pandemic via the CovEd organization"
  },
  {
    "title": "Tour Guide",
    "description": "Gave campus tours to prospective MIT families for MIT Admissions"
  },
  {
    "title": "Advisor",
    "description": "Helped first-year MIT students and upperclassmen in the Computer Science, Economics, and Data Science course on all things academic and beyond"
  },
  {
    "title": "Traveler",
    "description": "Have taught Computer Science and Machine Learning in Spain and interned in South Africa as part of MIT study abroad program."
  }
] as const;

export const recentProjects = [
  {
    "id": "lirr-live",
    "title": "LIRR Live",
    "description": "Live Long Island Rail Road departures with track numbers, including the expected track before it's posted and track changes. Built for checking the next train from Huntington, Penn or Grand Central.",
    "href": "https://lirr-live.vercel.app",
    "linkLabel": "Live",
    "tags": [
      "Claude",
      "Vercel",
      "MTA TrainTime"
    ],
    "glyph": "L",
    "color": "#0039A6",
    "repoUrl": "https://github.com/farooqashar/LIRR-Status"
  },
  {
    "id": "reading-shelf",
    "title": "Reading Shelf",
    "description": "Everything I've been reading, as a bookshelf with one spine per article, plus a searchable reading log and an RSS feed. It updates itself whenever I clip something new.",
    "href": "https://reading.asharfarooq.xyz",
    "linkLabel": "Live",
    "tags": [
      "Claude",
      "Netlify",
      "Obsidian",
      "GitHub Actions"
    ],
    "glyph": "R",
    "color": "#8C5E3C",
    "repoUrl": "https://github.com/farooqashar/Reading-Shelf"
  },
  {
    "id": "tried-stack-tools",
    "title": "What's on my radar",
    "description": "Every AI tool, model and platform I've tried, plus the ones on my list to try, drawn as a radar: tried tools on the inner ring, the rest on the outer ring. Below it is a searchable list with my notes.",
    "href": "https://tools.asharfarooq.xyz",
    "linkLabel": "Live",
    "tags": [
      "Claude",
      "Astro",
      "Render",
      "Google Docs"
    ],
    "glyph": "◎",
    "color": "#2A52D6",
    "repoUrl": "https://github.com/farooqashar/tried-stack-tools"
  },
  {
    "id": "ashar-mcp",
    "title": "My personal MCP server",
    "description": "An MCP server that lets Claude, or any AI assistant, answer questions about my trips, travel trackers and Things Done timeline.",
    "href": "https://github.com/farooqashar/ashar-mcp",
    "linkLabel": "Code",
    "tags": [
      "Python",
      "FastMCP",
      "Vercel"
    ],
    "glyph": "M",
    "color": "#1D3557",
    "repoUrl": "https://github.com/farooqashar/ashar-mcp"
  },
  {
    "id": "ashistant",
    "title": "Ashistant Discord bot",
    "description": "An AI bot for my Discord server with a dozen slash commands: /ask, /tldr, /research, /event, /remind, /food, /summarize, /vibe-check, /trivia and more.",
    "href": "https://github.com/farooqashar/Discord-AI-General-Bot",
    "linkLabel": "Code",
    "tags": [
      "Claude",
      "Cloudflare Workers",
      "Cloudflare D1",
      "Discord"
    ],
    "glyph": "/",
    "color": "#5865F2",
    "repoUrl": "https://github.com/farooqashar/Discord-AI-General-Bot"
  },
  {
    "id": "ashar-cli",
    "title": "ashar CLI",
    "description": "My personal command-line tool: ashar commute for transit directions on my saved route, and ashar trip for instant trip-planning links.",
    "href": "https://github.com/farooqashar/ashar-cli",
    "linkLabel": "Code",
    "tags": [
      "Python",
      "uv",
      "GitHub Actions"
    ],
    "glyph": ">",
    "color": "#2B2D42",
    "repoUrl": "https://github.com/farooqashar/ashar-cli"
  },
  {
    "id": "ashar-things",
    "title": "Ashar Things",
    "description": "A timeline of things I've done: accomplishments, experiences and life events.",
    "href": "https://done.asharfarooq.xyz",
    "linkLabel": "Live",
    "tags": [
      "AI-generated",
      "React",
      "Vite",
      "Vercel"
    ],
    "glyph": "D",
    "color": "#7B5EA7"
  },
  {
    "id": "birthday-haul",
    "title": "The Birthday Haul",
    "description": "Sixty birthday freebies and discounts from restaurants, coffee shops and stores, searchable and sortable by how long each reward lasts.",
    "href": "https://birthday-haul-steel.vercel.app",
    "linkLabel": "Live",
    "tags": [
      "Claude",
      "Vercel"
    ],
    "glyph": "H",
    "color": "#E2366F"
  },
  {
    "id": "ashar-travel",
    "title": "Ashar Travel",
    "description": "My travel site, with a running map and list of every country I've visited. Updated after each trip.",
    "href": "https://ashar-travel.vercel.app",
    "linkLabel": "Live",
    "tags": [
      "Claude",
      "Vercel"
    ],
    "glyph": "T",
    "color": "#1B998B",
    "repoUrl": "https://github.com/farooqashar/ashar-travel"
  }
] as const satisfies readonly RecentProject[];

export const earlierProjects = [
  {
    "title": "Chat Room",
    "description": "Real-time chat room for messaging people in the same room.",
    "href": "https://github.com/farooqashar/chat",
    "linkLabel": "Code",
    "tags": [
      "Express",
      "Node.js",
      "React",
      "Socket.io"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/frontend-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/frontend.webp",
    "imageAlt": "Chat Room: group chat window with messages"
  },
  {
    "title": "Quiz App",
    "description": "Quiz on MIT-based trivia.",
    "href": "https://quiz-zeta-weld.vercel.app/",
    "linkLabel": "Live",
    "tags": [
      "React"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/quiz-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/quiz.webp",
    "imageAlt": "Quiz App: multiple-choice MIT trivia question"
  },
  {
    "title": "Weather App",
    "description": "Shows current weather for any city you choose.",
    "href": "https://weather-wine.vercel.app/",
    "linkLabel": "Live",
    "tags": [
      "React",
      "GraphQL"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/weather-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/weather.webp",
    "imageAlt": "Weather App: weather details for a searched city"
  },
  {
    "title": "Snake Game",
    "description": "Terminal Snake game: hit targets to score without hitting the walls or yourself.",
    "href": "https://github.com/farooqashar/snake_game",
    "linkLabel": "Code",
    "tags": [
      "Python"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/game-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/game.webp",
    "imageAlt": "Snake Game: snake and target in the terminal game area"
  },
  {
    "title": "Countries Explorer",
    "description": "Browse countries and query any one for details.",
    "href": "https://github.com/farooqashar/countries",
    "linkLabel": "Code",
    "tags": [
      "React",
      "GraphQL"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/all-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/all.webp",
    "imageAlt": "Countries Explorer: list of countries with their details"
  },
  {
    "title": "Login System",
    "description": "Sign up and log in with accounts stored in MySQL.",
    "href": "https://github.com/farooqashar/loginsystem",
    "linkLabel": "Code",
    "tags": [
      "PHP",
      "MySQLi"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/up-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/up.webp",
    "imageAlt": "Login System: sign up and log in forms"
  },
  {
    "title": "HR Manager",
    "description": "Manage a company's employees.",
    "href": "https://github.com/farooqashar/hr",
    "linkLabel": "Code",
    "tags": [
      "Flask",
      "SQLAlchemy"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/front-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/front.webp",
    "imageAlt": "HR Manager: employee management dashboard"
  },
  {
    "title": "Quotes Site",
    "description": "Displays a collection of quotes.",
    "href": "https://github.com/farooqashar/quotes",
    "linkLabel": "Code",
    "tags": [
      "Node.js",
      "Express"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/quotes-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/quotes.webp",
    "imageAlt": "Quotes Site: page of quotes"
  },
  {
    "title": "Library Catalog",
    "description": "Library management system with a browsable catalog.",
    "href": "https://github.com/farooqashar/library",
    "linkLabel": "Code",
    "tags": [
      "Node.js",
      "Express"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/library-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/library.webp",
    "imageAlt": "Library Catalog: library catalog listing"
  },
  {
    "title": "Meetings App",
    "description": "Create meetings and let people check in.",
    "href": "https://meetings-jade.vercel.app/#/",
    "linkLabel": "Live",
    "tags": [
      "Vue"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/meetings-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/meetings.webp",
    "imageAlt": "Meetings App: list of meetings with check-in"
  },
  {
    "title": "Shopping Cart",
    "description": "Pick items and add them to a cart to purchase.",
    "href": "https://cart-sand.vercel.app/",
    "linkLabel": "Live",
    "tags": [
      "Vue"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/cart-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/cart.webp",
    "imageAlt": "Shopping Cart: store items and a shopping cart"
  },
  {
    "title": "Contacts App",
    "description": "Browse contacts and reach out to them.",
    "href": "https://contacts-navy.vercel.app/",
    "linkLabel": "Live",
    "tags": [
      "React",
      "APIs"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/contacts-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/contacts.webp",
    "imageAlt": "Contacts App: grid of contact cards"
  },
  {
    "title": "Next.js Blog",
    "description": "Personal blog with several published articles.",
    "href": "https://next-blog-self.vercel.app/",
    "linkLabel": "Live",
    "tags": [
      "Next.js"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/next_blog-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/next_blog.webp",
    "imageAlt": "Next.js Blog: blog home page with article list"
  },
  {
    "title": "Notebook",
    "description": "Create, edit and view notes in a notebook.",
    "href": "https://notebook-iota.vercel.app/",
    "linkLabel": "Live",
    "tags": [
      "Angular"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/notebook-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/notebook.webp",
    "imageAlt": "Notebook: notebook with a list of notes"
  },
  {
    "title": "MIT Store",
    "description": "View items on sale and add them to a virtual cart.",
    "href": "https://mit-store.vercel.app/",
    "linkLabel": "Live",
    "tags": [
      "Angular"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/mit_store-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/mit_store.webp",
    "imageAlt": "MIT Store: store page with items for sale"
  },
  {
    "title": "Flask Course",
    "description": "Course teaching Flask with exercises, notes and feedback.",
    "href": "https://github.com/farooqashar/catsoop_classes",
    "linkLabel": "Code",
    "tags": [
      "Python",
      "Flask"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/flask-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/flask.webp",
    "imageAlt": "Flask Course: course page with Flask lessons"
  },
  {
    "title": "MIT Class Notes",
    "description": "Notes on MIT classes, with polls for visitors.",
    "href": "https://github.com/farooqashar/mit_classes",
    "linkLabel": "Code",
    "tags": [
      "Python",
      "Django"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/classes-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/classes.webp",
    "imageAlt": "MIT Class Notes: class notes page with a poll"
  },
  {
    "title": "Litany of APIs",
    "description": "Shows response data from many API services.",
    "href": "https://github.com/farooqashar/litanyapis",
    "linkLabel": "Code",
    "tags": [
      "Python",
      "Flask",
      "APIs"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/apis-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/apis.webp",
    "imageAlt": "Litany of APIs: responses from several APIs"
  },
  {
    "title": "FireRoad053",
    "description": "Plan your path through MIT: semester and multi-year plans with live course requirements.",
    "href": "https://github.com/mpolen/fireroading",
    "linkLabel": "Code",
    "tags": [
      "Python",
      "APIs"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/fireroad-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/fireroad.webp",
    "imageAlt": "FireRoad053: MIT course roadmap planner"
  },
  {
    "title": "Snespchat",
    "description": "Local social platform mixing Pinterest and Snapchat, with tags for your street or state.",
    "href": "https://farooqashar.github.io/Ashar6.08FinalProjectWriteup/",
    "linkLabel": "Write-up",
    "tags": [
      "Arduino"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/608-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/608.webp",
    "imageAlt": "Snespchat: device screen showing local posts"
  },
  {
    "title": "ScanCan AR",
    "description": "Augmented reality app that scans soda cans and overlays their nutrition facts.",
    "href": "https://farooqashar.github.io/ScanCanApp/",
    "linkLabel": "Project page",
    "tags": [
      "Unity",
      "Vuforia"
    ],
    "imageUrl": "https://asharfarooq.xyz/assets/img/portfolio/danfoss-900.webp",
    "fullImageUrl": "https://asharfarooq.xyz/assets/img/portfolio/danfoss.webp",
    "imageAlt": "ScanCan AR: nutrition facts overlaid on a scanned soda can"
  }
] as const satisfies readonly EarlierProject[];

export const lifeHappenings = [
  {
    "chapter": "Karachi",
    "events": [
      "Born September 27th, 2000 at Aga Khan University Hospital in Karachi, Pakistan",
      "Studied at Programmer’s School"
    ]
  },
  {
    "chapter": "Long Island",
    "events": [
      "Moved to Long Island, New York on January 15th, 2009",
      "Stayed in Cousin’s House for 6 Months",
      "Stayed in a basement with 4 other older family members in Huntington Station, NY",
      "Started 3rd grade at Birchwood Intermediate School",
      "Passed the New York State English as a Second Language Achievement Test (NYSESLAT) in 4th grade",
      "Started middle school at Stimson Middle School",
      "Started high school at Walt Whitman High School",
      "Became a United States Citizen",
      "Started first job at Modell’s Sporting Goods",
      "Voted for the first time in the 2018 Midterm Elections",
      "Passed the New York State Permit Test",
      "Accepted into 18 colleges and universities",
      "Acquired the New York State Driving License",
      "Delivered high school valedictorian speech",
      "Graduated High School"
    ]
  },
  {
    "chapter": "MIT",
    "events": [
      "Arrived at MIT",
      "Left MIT due to COVID-19",
      "Started research at MIT",
      "Got Fully Vaccinated against COVID-19",
      "Graduated MIT with B.S. in Computer Science and Engineering",
      "Traveled back to Pakistan after 8 years for sister and brother weddings"
    ]
  },
  {
    "chapter": "New York",
    "events": [
      "Started first full-time software engineering job at Dispel",
      "Graduated MIT with MEng in Electrical Engineering and Computer Science",
      "Started second full-time job as a Member of the Technical Staff at SantAI"
    ]
  }
] as const;
