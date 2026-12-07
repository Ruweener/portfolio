// Single source of truth for all site content. Edit this file to update the portfolio.

export const profile = {
  name: 'Ruween Mudiyanselage',
  handle: 'ruween',
  role: 'Software developer',
  tagline: 'CS student at Brock. Aiming to build software products with real impact.',
  location: 'St. Catharines, Ontario, Canada',
  email: 'ruween2120@gmail.com',
  github: 'https://github.com/Ruweener',
  linkedin: 'https://www.linkedin.com/in/ruween-mudiyanselage',
  photo: { src: '/me.webp', fallback: '/me.jpg', alt: 'Ruween Mudiyanselage' },
  about: [
    'I study Computer Science at Brock University, after two years of Software Engineering at Guelph. Most of my projects are React on the front, Node and Express on the back, and MongoDB holding the data.',
    "I like projects that take someone else's API and do something new with it: TMDB for movie reviews, YouTube and Google Maps for finding videos by place. At DeltaHacks my team built a Chrome extension in 24 hours that notices when you've stopped working. I also completed Google Cloud's generative AI certification, which is where I learned to deploy models on Vertex AI and Cloud Run.",
  ],
};

export const projects = [
  {
    name: 'Internship Posting Aggregator',
    subtitle: 'Backend service · REST API',
    date: 'Nov 2026',
    description:
      "A service that pulls internship postings from 22 companies' public job-board APIs every day, stores them in PostgreSQL and serves them through a FastAPI REST API.",
    highlights: [
      'PostgreSQL schema built with SQLAlchemy and Alembic, using upserts so repeat runs never duplicate a posting',
      '109 pytest tests against a throwaway Postgres database, run by GitHub Actions on every push',
      'Deployed on AWS with Docker on EC2, a private RDS database and a daily ingest on a systemd timer',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'pytest', 'Docker', 'GitHub Actions', 'AWS'],
    repo: 'https://github.com/Ruweener/Job_Posting_Aggregator',
  },
  {
    name: 'FilmNotes',
    subtitle: 'Movie Reviewer · Web application',
    date: 'Aug 2025 to now',
    description:
      "A movie review site. It pulls what's popular from TMDB, lets you search as you type, and saves your reviews to your account.",
    highlights: [
      'Sign-up and login with JWT tokens',
      'Write and revisit your own reviews, stored in MongoDB',
      "Filter by rating and get recommendations based on what you've reviewed",
    ],
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT', 'TMDB API'],
    repo: 'https://github.com/Ruweener/FilmNotes',
    live: 'https://filmnotes.onrender.com/',
  },
  {
    name: 'YouTube GeoFinder',
    subtitle: 'Web application',
    date: 'Jul 2025',
    description: 'Pick a spot on a map and see YouTube videos from around there.',
    highlights: [
      'Uses the YouTube Data and Google Maps APIs together',
      'Material-UI frontend that plays videos without leaving the map',
      'Express backend that makes the API calls, with CORS set up for the frontend',
    ],
    tech: ['React', 'Node.js', 'Express', 'Material-UI', 'Google Maps API', 'YouTube API'],
    repo: 'https://github.com/Ruweener/YouTube-GeoFinder',
    live: 'https://youtube-geofinder.onrender.com/',
  },
  {
    name: 'Anchor',
    subtitle: 'DeltaHacks · Chrome extension',
    date: 'Jan 2025',
    description: "A Chrome extension that watches your screen and webcam and tells you when you've drifted off task.",
    highlights: [
      "Sends screen captures to an LLM (via OpenRouter) to judge whether you're on task",
      "Tracks where you're looking with WebGazer.js and counts focus streaks",
      'Four of us built it in 24 hours: site blocking, break timers, picture-in-picture',
    ],
    tech: ['Next.js', 'TypeScript', 'Manifest V3', 'OpenRouter', 'WebGazer.js'],
    repo: 'https://github.com/Ruweener/Anchor',
  },
];

export const moreRepos = [
  {
    name: 'Brock CSC Website',
    description: 'I contribute to the Brock CS Club site and its admin portal.',
    lang: 'TypeScript',
    url: 'https://github.com/Ruweener/website',
  },
  {
    name: 'Utrahacks_CC',
    description: 'My programs for the UTRA Hacks 2025 Capture The Flag challenge.',
    lang: 'C++',
    url: 'https://github.com/Ruweener/Utrahacks_CC',
  },
  {
    name: 'Unpivoted-Table-Generator',
    description: 'Turns wide CSV tables into long ones (unpivoting).',
    lang: 'Python',
    url: 'https://github.com/Ruweener/Unpivoted-Table-Generator',
  },
  {
    name: 'Productivity-Manager',
    description: 'A simple to-do list that remembers your tasks.',
    lang: 'JavaScript',
    url: 'https://github.com/Ruweener/Productivity-Manager',
  },
];

export const experience = [
  {
    title: 'Web Developer',
    org: 'Brock Computer Science Club · St. Catharines, Ontario',
    date: 'Sep 2026 to now',
    points: [
      "Built and launched an AI chatbot on the club site in Next.js and TypeScript that answers students' degree questions.",
      'Wrote the server-side Claude API route with input validation, per-IP rate limits and prompt caching.',
      "Tied answers to the club's CS guide with source links, with a keyword fallback when no API key is set.",
    ],
  },
  {
    title: 'Software Consultant',
    org: 'Argo · Brampton, Ontario',
    date: 'May 2026 to Aug 2026',
    points: [
      "Wrote unit and UI tests in Java with JUnit and Espresso for a transit startup's Android app.",
      'Ran regression suites on real devices and OS versions before releases, covering everything from arrivals to payments.',
      "Traced high-priority bugs to the root cause with Logcat and verified fixes with the client's developers.",
    ],
  },
  {
    title: 'DeltaHacks: Anchor',
    org: 'Hackathon · Chrome extension',
    date: 'Jan 2025',
    points: [
      "Built a Chrome extension that sends what's on your screen to an LLM (through OpenRouter) and nudges you when it doesn't match the goal you set.",
      'Added webcam gaze tracking with WebGazer.js so it can tell when you look away, and kept counts of focus streaks and distractions per session.',
      'Four of us built it in 24 hours with Next.js, TypeScript and Manifest V3, including site blocking, break timers and a picture-in-picture monitor.',
    ],
  },
  {
    title: 'Google Cloud Generative AI',
    org: 'Certification',
    date: 'Oct 2024 to Feb 2025',
    points: [
      'Deployed and customised Gemini models on Google Cloud Vertex AI.',
      'Practised prompt engineering and model tuning for specific use cases.',
      'Packaged apps in containers and deployed them on Cloud Run, where they call an LLM to answer requests in real time.',
    ],
  },
];

export const education = [
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'Brock University',
    location: 'St. Catharines, Ontario',
    date: 'Sep 2026 to now',
  },
  {
    degree: 'Bachelor of Computing in Software Engineering',
    school: 'University of Guelph',
    location: 'Guelph, Ontario',
    date: 'Sep 2024 to Aug 2026',
  },
];

export const skills = [
  { group: 'languages', items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'HTML/CSS', 'C'] },
  { group: 'frameworks', items: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'SQL', 'REST APIs', 'Linux'] },
  { group: 'devTools', items: ['Git', 'GitHub', 'Docker', 'Android Studio', 'JUnit', 'Espresso', 'Logcat', 'Cloud Run', 'Claude Code'] },
  { group: 'projectTools', items: ['Notion', 'Jira'] },
  { group: 'practices', items: ['Agile', 'Debugging', 'API Integration', 'Technical Documentation'] },
];
