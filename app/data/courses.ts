export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface Instructor {
  name: string;
  bio: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  instructor: Instructor;
  duration: string;
  level: CourseLevel;
  price: string;
  image: string;
  syllabus: string[];
}

export const courses: Course[] = [
  {
    id: "c1",
    slug: "intro-to-react",
    title: "Intro to React",
    description:
      "Learn the fundamentals of React including components, state, props, hooks, and building modern interactive UIs from scratch.",
    instructor: {
      name: "Sarah Chen",
      bio: "Senior frontend engineer with 8 years of experience building React applications at scale. Former staff engineer at Vercel.",
    },
    duration: "8 hours",
    level: "Beginner",
    price: "$49",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB25V91nXdXQd8rfdDOB3dGm2DqZjM9VcdZVMeTVvC6sE5AHlCGNTGLT-3&s=10",

    syllabus: [
      "What is React and why use it?",
      "JSX and rendering elements",
      "Components and props",
      "State and event handling",
      "React Hooks: useState and useEffect",
      "Lists, keys, and conditional rendering",
      "Building a complete project",
    ],
  },
  {
    id: "c2",
    slug: "tailwind-from-zero",
    title: "Tailwind from Zero",
    description:
      "Master utility-first CSS with Tailwind CSS. Learn to rapidly design responsive, modern interfaces without writing custom CSS.",
    instructor: {
      name: "Maya Rodriguez",
      bio: "Design systems lead who has helped build Tailwind-powered UI libraries used by millions of developers worldwide.",
    },
    duration: "6 hours",
    level: "Beginner",
    price: "$39",
    image: "https://via.placeholder.com/800x450?text=React+for+Beginners",

    syllabus: [
      "Tailwind fundamentals and setup",
      "Utility-first CSS philosophy",
      "Layout with Flexbox and Grid",
      "Typography and spacing",
      "Responsive design patterns",
      "Dark mode and custom themes",
      "Extracting reusable components",
    ],
  },
  {
    id: "c3",
    slug: "typescript-deep-dive",
    title: "TypeScript Deep Dive",
    description:
      "Go beyond the basics with advanced TypeScript concepts: generics, conditional types, decorators, and building type-safe libraries.",
    instructor: {
      name: "David Park",
      bio: "TypeScript core team contributor and author of several popular open-source type utility libraries.",
    },
    duration: "10 hours",
    level: "Advanced",
    price: "$59",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzSUMH0_PWs6N-aD61xkr-56CFs5zePWBVrwmLrbyrkg&s=10",

    syllabus: [
      "Advanced type inference and narrowing",
      "Generics in depth",
      "Mapped and conditional types",
      "Template literal types",
      "Type guards and custom type predicates",
      "Building a type-safe library",
      "TypeScript compiler internals",
    ],
  },
  {
    id: "c4",
    slug: "building-apis-with-node",
    title: "Building APIs with Node",
    description:
      "Build production-ready REST and GraphQL APIs with Node.js, Express, Prisma, and PostgreSQL. Includes deployment and testing.",
    instructor: {
      name: "James O'Brien",
      bio: "Backend architect who has designed APIs serving hundreds of millions of requests per day at major tech companies.",
    },
    duration: "12 hours",
    level: "Intermediate",
    price: "$69",
    image: "https://via.placeholder.com/800x450?text=React+for+Beginners",

    syllabus: [
      "Node.js runtime and event loop",
      "Express fundamentals and middleware",
      "Database design with PostgreSQL",
      "Prisma ORM and data modeling",
      "Authentication and authorization",
      "REST API design patterns",
      "Testing, error handling, and deployment",
    ],
  },
  {
    id: "c5",
    slug: "html-css-foundations",
    title: "HTML & CSS Foundations",
    description:
      "Get started with web development by learning HTML structure and CSS styling. Build your first static web pages from scratch with hands-on exercises.",
    instructor: {
      name: "Alex Thompson",
      bio: "Front-end educator and curriculum designer who has taught HTML and CSS to over 50,000 students through online courses and workshops.",
    },
    duration: "5 hours",
    level: "Beginner",
    price: "Free",
    image: "https://via.placeholder.com/800x450?text=React+for+Beginners",

    syllabus: [
      "Anatomy of an HTML document",
      "Semantic HTML and accessibility basics",
      "CSS selectors, specificity, and the cascade",
      "The box model and layout fundamentals",
      "Responsive design with media queries",
      "Typography, color, and spacing",
      "Building and deploying a static portfolio page",
    ],
  },
  {
    id: "c6",
    slug: "javascript-essentials",
    title: "JavaScript Essentials",
    description:
      "Master the fundamentals of JavaScript: variables, functions, arrays, objects, and the DOM. The perfect prerequisite for any front-end framework.",
    instructor: {
      name: "Priya Sharma",
      bio: "Software engineer and educator focused on making JavaScript accessible to beginners. Former instructor at a leading coding bootcamp.",
    },
    duration: "7 hours",
    level: "Beginner",
    price: "Free",
    image: "https://via.placeholder.com/800x450?text=React+for+Beginners",
    syllabus: [
      "Values, variables, and data types",
      "Operators, expressions, and control flow",
      "Functions, scope, and closures",
      "Arrays and objects in depth",
      "The DOM and event handling",
      "Asynchronous JavaScript with promises",
      "Building a small interactive browser app",
    ],
  },
];
